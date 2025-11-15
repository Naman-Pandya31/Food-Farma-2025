import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { formatCurrency } from '../../utils/helpers';
import { useCart } from '../../hooks/useCart';
import { toast } from 'react-toastify';

export const ProductCard = ({ product }) => {
  const { add } = useCart();

  const handleAddToCart = () => {
    add(product);
    toast.success('Added to cart!');
  };

  return (
    <div className="bg-white rounded shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Product Image */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <FiStar className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-600 ml-1">
            {product.ratings || 0} (Reviews)
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
          {product.description}
        </p>

        {/* Farmer Info */}
        <div className="text-xs text-gray-500 mb-2">
          By: {product.farmerId?.name || 'Unknown Farmer'}
        </div>

        {/* Price and Stock */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-green-600">
            {formatCurrency(product.price)}
          </span>
          <span className="text-sm text-gray-500">
            Stock: {product.stock}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/products/${product._id}`}
            className="flex-1 bg-gray-100 text-gray-800 py-2 rounded hover:bg-gray-200 text-center font-semibold"
          >
            View
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-1 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiShoppingCart /> Add
          </button>
        </div>
      </div>
    </div>
  );
};
