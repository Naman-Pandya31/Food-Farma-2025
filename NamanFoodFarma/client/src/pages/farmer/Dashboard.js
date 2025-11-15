import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { userAPI, productAPI } from '../../api';
import { formatCurrency } from '../../utils/helpers';
import { Loading } from '../../components/common/Loading';
import { FiPlus, FiEdit, FiTrash } from 'react-icons/fi';
import { toast } from 'react-toastify';

export const FarmerDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [products, setProducts] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'vegetables',
    stock: '',
    image: '',
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const dashResponse = await userAPI.getFarmerDashboard();
      setDashboardData(dashResponse.data.dashboard);

      const productsResponse = await productAPI.getFarmerProducts(user._id);
      setProducts(productsResponse.data.products);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      toast.error('Please enter an image URL');
      return;
    }

    try {
      await productAPI.createProduct(formData);
      toast.success('Product added successfully!');
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'vegetables',
        stock: '',
        image: '',
      });
      setShowAddProduct(false);
      fetchDashboardData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(productId);
        toast.success('Product deleted successfully!');
        fetchDashboardData();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">👨‍🌾 Farmer Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600 text-sm">Total Products</p>
          <p className="text-3xl font-bold">{dashboardData?.products?.total || 0}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600 text-sm">Approved Products</p>
          <p className="text-3xl font-bold text-green-600">
            {dashboardData?.products?.approved || 0}
          </p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600 text-sm">Pending Approval</p>
          <p className="text-3xl font-bold text-yellow-600">
            {dashboardData?.products?.pending || 0}
          </p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600 text-sm">Farmer Name</p>
          <p className="text-xl font-bold">{dashboardData?.farmer?.name}</p>
        </div>
      </div>

      {/* Add Product Section */}
      <div className="mb-8">
        <button
          onClick={() => setShowAddProduct(!showAddProduct)}
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700"
        >
          <FiPlus /> Add New Product
        </button>

        {showAddProduct && (
          <form onSubmit={handleAddProduct} className="bg-white p-6 rounded shadow mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Product Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 rounded"
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="px-4 py-2 border border-gray-300 rounded"
              >
                <option value="vegetables">Vegetables</option>
                <option value="fruits">Fruits</option>
                <option value="dairy">Dairy</option>
                <option value="grains">Grains</option>
                <option value="spices">Spices</option>
                <option value="organic">Organic</option>
              </select>
            </div>

            <textarea
              placeholder="Product Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded"
              rows="3"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 rounded"
              />
              <input
                type="number"
                placeholder="Stock Quantity"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 rounded"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700"
              >
                Add Product
              </button>
              <button
                type="button"
                onClick={() => setShowAddProduct(false)}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded font-bold hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Products List */}
      <div>
        <h2 className="text-2xl font-bold mb-4">My Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded shadow-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-green-600">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-sm">Stock: {product.stock}</span>
                </div>
                <div className="mb-3">
                  {product.isApproved ? (
                    <span className="bg-green-100 text-green-800 px-2 py-1 text-xs rounded">
                      ✓ Approved
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded">
                      ⏳ Pending
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toast.info('Edit feature coming soon')}
                    className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-1"
                  >
                    <FiEdit size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product._id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 flex items-center justify-center gap-1"
                  >
                    <FiTrash size={16} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};