#!/usr/bin/env python3
"""
Demand Forecasting using Prophet
Takes historical stock movement data and generates demand forecasts
"""

import sys
import json
import pandas as pd
from prophet import Prophet
import warnings
warnings.filterwarnings('ignore')

def forecast_demand(data_file, periods=30):
    """
    Generate demand forecast from historical data
    
    Args:
        data_file: Path to JSON file with historical data
        periods: Number of days to forecast
    
    Returns:
        Dictionary with forecast data
    """
    # Read historical data
    with open(data_file, 'r') as f:
        data = json.load(f)
    
    # Convert to DataFrame
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    
    # Aggregate daily quantities (net demand)
    daily_demand = df.groupby('date')['quantity'].sum().reset_index()
    daily_demand.columns = ['ds', 'y']
    
    # Ensure we have enough data
    if len(daily_demand) < 10:
        return {
            "error": "Insufficient data for forecasting (minimum 10 days required)",
            "data_points": len(daily_demand)
        }
    
    # Initialize and fit Prophet model
    model = Prophet(
        yearly_seasonality=True,
        weekly_seasonality=True,
        daily_seasonality=False,
        changepoint_prior_scale=0.05
    )
    
    try:
        model.fit(daily_demand)
    except Exception as e:
        return {
            "error": f"Model fitting failed: {str(e)}"
        }
    
    # Generate future dates
    future = model.make_future_dataframe(periods=periods)
    
    # Make predictions
    forecast = model.predict(future)
    
    # Extract forecast for future periods only
    forecast_data = forecast.tail(periods)[['ds', 'yhat', 'yhat_lower', 'yhat_upper']]
    
    # Format output
    result = {
        "forecast": [
            {
                "date": row['ds'].strftime('%Y-%m-%d'),
                "predicted_demand": round(float(row['yhat']), 2),
                "lower_bound": round(float(row['yhat_lower']), 2),
                "upper_bound": round(float(row['yhat_upper']), 2)
            }
            for _, row in forecast_data.iterrows()
        ],
        "summary": {
            "average_daily_demand": round(float(forecast_data['yhat'].mean()), 2),
            "total_forecasted_demand": round(float(forecast_data['yhat'].sum()), 2),
            "forecast_periods": periods
        }
    }
    
    return result

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python demand_forecast.py <data_file> [periods]"}))
        sys.exit(1)
    
    data_file = sys.argv[1]
    periods = int(sys.argv[2]) if len(sys.argv) > 2 else 30
    
    result = forecast_demand(data_file, periods)
    print(json.dumps(result, indent=2))

