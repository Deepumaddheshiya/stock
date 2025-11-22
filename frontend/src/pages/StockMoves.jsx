import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const StockMoves = () => {
  const [stockMoves, setStockMoves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStockMoves();
    window.addEventListener('stock-move-updated', fetchStockMoves);
    return () => window.removeEventListener('stock-move-updated', fetchStockMoves);
  }, []);

  const fetchStockMoves = async () => {
    try {
      const response = await axios.get('/stock-moves', { params: { limit: 100 } });
      setStockMoves(response.data.stockMoves || []);
    } catch (error) {
      toast.error('Failed to fetch stock moves');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading stock moves...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Stock Moves</h1>
        <p className="text-gray-600 mt-1">All inventory transactions</p>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {stockMoves.map((move) => (
              <tr key={move._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {move.productId?.name || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    move.moveType === 'receipt' ? 'bg-green-100 text-green-800' :
                    move.moveType === 'delivery' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {move.moveType}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{move.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{move.locationId?.code || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{move.userId?.username || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(new Date(move.timestamp), 'MMM dd, yyyy HH:mm')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockMoves;

