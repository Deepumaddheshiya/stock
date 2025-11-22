import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, TrendingDown, ArrowLeftRight, MapPin, DollarSign, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [kpis, setKpis] = useState(null);
  const [recentMoves, setRecentMoves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    
    const handleUpdate = () => fetchDashboardData();
    window.addEventListener('dashboard-update', handleUpdate);
    
    return () => window.removeEventListener('dashboard-update', handleUpdate);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/dashboard/kpis');
      setKpis(response.data.kpis);
      setRecentMoves(response.data.recentMoves || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>;
  }

  const kpiCards = [
    { label: 'Total Products', value: kpis?.totalProducts || 0, icon: Package, color: 'blue' },
    { label: 'Stock Value', value: `$${kpis?.totalStockValue?.toLocaleString() || 0}`, icon: DollarSign, color: 'green' },
    { label: 'Low Stock Items', value: kpis?.lowStockItems || 0, icon: AlertTriangle, color: 'red' },
    { label: 'Total Moves', value: kpis?.totalStockMoves || 0, icon: ArrowLeftRight, color: 'purple' },
    { label: 'Receipts', value: kpis?.receiptsCount || 0, icon: TrendingDown, color: 'indigo' },
    { label: 'Locations', value: kpis?.totalLocations || 0, icon: MapPin, color: 'yellow' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your inventory management</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{kpi.value}</p>
                </div>
                <div className={`p-3 bg-${kpi.color}-100 rounded-lg`}>
                  <Icon className={`h-6 w-6 text-${kpi.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Stock Moves */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Recent Stock Moves</h2>
        </div>
        <div className="p-6">
          {recentMoves.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No recent stock moves</p>
          ) : (
            <div className="overflow-x-auto">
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
                  {recentMoves.map((move) => (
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
                        {new Date(move.timestamp).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

