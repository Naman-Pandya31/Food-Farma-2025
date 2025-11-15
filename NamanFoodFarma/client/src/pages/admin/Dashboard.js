import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';
import { formatCurrency, formatDateTime } from '../../utils/helpers';
import { Loading } from '../../components/common/Loading';
import { FiCheck, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingProducts, setPendingProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const statsResponse = await adminAPI.getDashboardStats();
      setStats(statsResponse.data.stats);

      const productsResponse = await adminAPI.getPendingProducts({ limit: 100 });
      setPendingProducts(productsResponse.data.products);

      const usersResponse = await adminAPI.getAllUsers({ limit: 100 });
      setUsers(usersResponse.data.users);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveProduct = async (productId) => {
    try {
      await adminAPI.approveProduct(productId);
      toast.success('Product approved!');
      fetchAdminData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve product');
    }
  };

  const handleRejectProduct = async (productId) => {
    try {
      await adminAPI.rejectProduct(productId, { reason: 'Admin rejected' });
      toast.success('Product rejected!');
      fetchAdminData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject product');
    }
  };

  const handleDeactivateUser = async (userId) => {
    if (window.confirm('Are you sure you want to deactivate this user?')) {
      try {
        await adminAPI.deactivateUser(userId);
        toast.success('User deactivated!');
        fetchAdminData();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to deactivate user');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">⚙️ Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('stats')}
          className={`py-2 px-4 font-bold ${
            activeTab === 'stats'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600'
          }`}
        >
          Statistics
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`py-2 px-4 font-bold ${
            activeTab === 'products'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600'
          }`}
        >
          Pending Products ({pendingProducts.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`py-2 px-4 font-bold ${
            activeTab === 'users'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600'
          }`}
        >
          Users ({users.length})
        </button>
      </div>

      {/* Statistics Tab */}
      {activeTab === 'stats' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Users Card */}
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm font-bold mb-3">👥 Users</h3>
            <p className="text-3xl font-bold mb-2">{stats.users.total}</p>
            <p className="text-sm text-gray-600">
              Consumers: {stats.users.consumers} | Farmers: {stats.users.farmers}
            </p>
          </div>

          {/* Products Card */}
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm font-bold mb-3">📦 Products</h3>
            <p className="text-3xl font-bold mb-2">{stats.products.total}</p>
            <p className="text-sm text-gray-600">
              Approved: {stats.products.approved} | Pending: {stats.products.pending}
            </p>
          </div>

          {/* Orders Card */}
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm font-bold mb-3">📋 Orders</h3>
            <p className="text-3xl font-bold mb-2">{stats.orders.total}</p>
            <p className="text-sm text-gray-600">Delivered: {stats.orders.delivered}</p>
          </div>
        </div>
      )}

          {/* Pending Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          {pendingProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-600">
              No pending products
            </div>
          ) : (
            pendingProducts.map((product) => (
              <div key={product._id} className="bg-white p-6 rounded shadow-lg">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <div className="w-32 h-32 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-2">{product.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Price: </span>
                        <span className="font-bold">{formatCurrency(product.price)}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Stock: </span>
                        <span className="font-bold">{product.stock}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Category: </span>
                        <span className="font-bold capitalize">{product.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Farmer: </span>
                        <span className="font-bold">{product.farmerId?.name}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 justify-start">
                    <button
                      onClick={() => handleApproveProduct(product._id)}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-bold"
                    >
                      <FiCheck /> Approve
                    </button>
                    <button
                      onClick={() => handleRejectProduct(product._id)}
                      className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 font-bold"
                    >
                      <FiX /> Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded shadow">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left font-bold">Name</th>
                <th className="px-6 py-3 text-left font-bold">Email</th>
                <th className="px-6 py-3 text-left font-bold">Role</th>
                <th className="px-6 py-3 text-left font-bold">Status</th>
                <th className="px-6 py-3 text-left font-bold">Joined</th>
                <th className="px-6 py-3 text-left font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{user.name}</td>
                  <td className="px-6 py-3">{user.email}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        user.role === 'admin'
                          ? 'bg-red-100 text-red-800'
                          : user.role === 'farmer'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        user.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm">
                    {formatDateTime(user.createdAt)}
                  </td>
                  <td className="px-6 py-3">
                    {user.isActive ? (
                      <button
                        onClick={() => handleDeactivateUser(user._id)}
                        className="text-red-600 hover:text-red-700 font-bold"
                      >
                        Deactivate
                      </button>
                    ) : (
                      <span className="text-gray-500">Inactive</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};