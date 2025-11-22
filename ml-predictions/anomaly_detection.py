#!/usr/bin/env python3
"""
Anomaly Detection using Isolation Forest
Detects unusual patterns in stock movements
"""

import sys
import json
import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings('ignore')

def detect_anomalies(data_file):
    """
    Detect anomalies in stock movement data
    
    Args:
        data_file: Path to JSON file with stock movement data
    
    Returns:
        Dictionary with detected anomalies
    """
    # Read data
    with open(data_file, 'r') as f:
        data = json.load(f)
    
    if len(data) < 10:
        return {
            "error": "Insufficient data for anomaly detection (minimum 10 records required)",
            "data_points": len(data)
        }
    
    # Convert to DataFrame
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    df = df.sort_values('date')
    
    # Feature engineering
    df['day_of_week'] = df['date'].dt.dayofweek
    df['day_of_month'] = df['date'].dt.day
    df['month'] = df['date'].dt.month
    
    # Prepare features for anomaly detection
    features = ['quantity', 'day_of_week', 'day_of_month', 'month']
    X = df[features].values
    
    # Standardize features
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Apply Isolation Forest
    isolation_forest = IsolationForest(
        contamination=0.1,  # Expect 10% anomalies
        random_state=42,
        n_estimators=100
    )
    
    df['anomaly'] = isolation_forest.fit_predict(X_scaled)
    df['anomaly_score'] = isolation_forest.score_samples(X_scaled)
    
    # Get anomalies (label -1)
    anomalies = df[df['anomaly'] == -1].copy()
    
    # Format output
    result = {
        "total_records": len(df),
        "anomalies_detected": len(anomalies),
        "anomaly_rate": round(len(anomalies) / len(df) * 100, 2),
        "anomalies": [
            {
                "date": row['date'].strftime('%Y-%m-%d %H:%M:%S'),
                "quantity": float(row['quantity']),
                "moveType": row.get('moveType', 'unknown'),
                "productSku": row.get('productSku', 'unknown'),
                "anomaly_score": round(float(row['anomaly_score']), 4)
            }
            for _, row in anomalies.iterrows()
        ]
    }
    
    return result

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python anomaly_detection.py <data_file>"}))
        sys.exit(1)
    
    data_file = sys.argv[1]
    result = detect_anomalies(data_file)
    print(json.dumps(result, indent=2))

