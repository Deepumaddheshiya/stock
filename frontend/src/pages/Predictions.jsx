import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Predictions = () => {
  const [productId, setProductId] = useState('');
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleForecast = async () => {
    if (!productId) {
      toast.error('Please enter a product ID');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/predictions/demand-forecast', {
        productId,
        periods: 30
      });
      setForecast(response.data);
      toast.success('Forecast generated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate forecast');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Predictions</h1>
        <p className="text-gray-600 mt-1">ML-powered demand forecasting and anomaly detection</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Demand Forecasting</h2>
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Enter Product ID"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleForecast}
            disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Forecast'}
          </button>
        </div>

        {forecast && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">
              Forecast for {forecast.productName} ({forecast.productSku})
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <pre className="text-sm overflow-x-auto">
                {JSON.stringify(forecast.forecast, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predictions;

