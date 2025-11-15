import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiUsers, FiShoppingCart } from 'react-icons/fi';

export const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            🌾 Welcome to FoodFarma
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Fresh, organic produce directly from farms to your doorstep
          </p>
          <div className="space-x-4">
            <Link
              to="/products"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded hover:bg-green-700"
            >
              Browse Products
            </Link>
            <Link
              to="/register"
              className="inline-block bg-white text-green-600 px-8 py-3 rounded border-2 border-green-600 hover:bg-green-50"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why FoodFarma?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <FiTrendingUp className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Fresh & Quality</h3>
              <p className="text-gray-600">
                Farm-fresh produce picked and delivered directly to you
              </p>
            </div>
            <div className="text-center">
              <FiUsers className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Direct from Farmers</h3>
              <p className="text-gray-600">
                Support local farmers and get the best prices
              </p>
            </div>
            <div className="text-center">
              <FiShoppingCart className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Easy Shopping</h3>
              <p className="text-gray-600">
                Simple and secure online shopping experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Shop Fresh?</h2>
          <p className="text-lg mb-8">
            Join thousands of customers enjoying fresh produce from local farms
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded font-bold hover:bg-gray-100"
          >
            Start Shopping Now
          </Link>
        </div>
      </section>
    </div>
  );
};
