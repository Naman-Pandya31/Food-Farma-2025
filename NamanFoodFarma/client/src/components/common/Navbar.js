import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FiMenu, FiX, FiShoppingCart, FiLogOut } from 'react-icons/fi';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const getDashboardLink = () => {
    if (user?.role === 'farmer') return '/farmer/dashboard';
    if (user?.role === 'admin') return '/admin/dashboard';
    return '/orders';
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          🌾 FoodFarma
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-green-100 transition">
            Home
          </Link>
          <Link to="/products" className="hover:text-green-100 transition">
            Products
          </Link>

          {isAuthenticated ? (
            <>
              {user?.role === 'consumer' && (
                <Link to="/cart" className="hover:text-green-100 flex items-center gap-1 transition">
                  <FiShoppingCart /> Cart
                </Link>
              )}
              <Link
                to={getDashboardLink()}
                className="hover:text-green-100 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="hover:text-green-100 flex items-center gap-1 transition"
              >
                <FiLogOut /> Logout
              </button>
              <span className="text-sm bg-green-700 px-3 py-1 rounded-full">
                {user?.name}
              </span>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-green-100 transition">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-green-600 px-4 py-1 rounded hover:bg-green-50 transition font-bold"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-green-700 px-4 py-2 space-y-2">
          <Link to="/" className="block hover:text-green-100 py-2">
            Home
          </Link>
          <Link to="/products" className="block hover:text-green-100 py-2">
            Products
          </Link>
          {isAuthenticated ? (
            <>
              {user?.role === 'consumer' && (
                <Link to="/cart" className="block hover:text-green-100 py-2">
                  Cart
                </Link>
              )}
              <Link to={getDashboardLink()} className="block hover:text-green-100 py-2">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="block w-full text-left hover:text-green-100 py-2"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block hover:text-green-100 py-2">
                Login
              </Link>
              <Link to="/register" className="block hover:text-green-100 py-2">
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};