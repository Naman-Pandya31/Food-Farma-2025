const fs = require('fs');
const path = require('path');

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`),
  warn: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
};

// Function to create directory if it doesn't exist
const createDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    log.success(`Created directory: ${dirPath}`);
  }
};

// Function to create file with content
const createFile = (filePath, content = '') => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
    log.success(`Created file: ${filePath}`);
  } else {
    log.warn(`File already exists: ${filePath}`);
  }
};

// Main setup function
const setupFrontend = () => {
  log.info('🎯 Starting FoodFarma Frontend Setup...\n');

  const baseDir = path.join(__dirname, 'client');

  // Create main directories
  const directories = [
    path.join(baseDir, 'src'),
    path.join(baseDir, 'src/api'),
    path.join(baseDir, 'src/assets'),
    path.join(baseDir, 'src/assets/images'),
    path.join(baseDir, 'src/assets/icons'),
    path.join(baseDir, 'src/components'),
    path.join(baseDir, 'src/components/common'),
    path.join(baseDir, 'src/components/consumer'),
    path.join(baseDir, 'src/components/farmer'),
    path.join(baseDir, 'src/components/admin'),
    path.join(baseDir, 'src/context'),
    path.join(baseDir, 'src/pages'),
    path.join(baseDir, 'src/pages/auth'),
    path.join(baseDir, 'src/pages/consumer'),
    path.join(baseDir, 'src/pages/farmer'),
    path.join(baseDir, 'src/pages/admin'),
    path.join(baseDir, 'src/hooks'),
    path.join(baseDir, 'src/redux'),
    path.join(baseDir, 'src/redux/slices'),
    path.join(baseDir, 'src/routes'),
    path.join(baseDir, 'src/styles'),
    path.join(baseDir, 'src/utils'),
    path.join(baseDir, 'public'),
  ];

  log.info('Creating directories...\n');
  directories.forEach((dir) => createDir(dir));

  // Create .env.example
  const envContent = `# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_BASE_URL=http://localhost:5000

# Application
REACT_APP_ENV=development
REACT_APP_APP_NAME=FoodFarma
`;

  createFile(path.join(baseDir, '.env.example'), envContent);

  // Create .gitignore
  const gitignoreContent = `node_modules/
.env
.env.local
.env.*.local
*.log
dist/
build/
.DS_Store
.vscode/
.idea/
*.swp
.next/
`;

  createFile(path.join(baseDir, '.gitignore'), gitignoreContent);

  // Create package.json
  const packageJsonContent = `{
  "name": "foodfarma-frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.15.0",
    "@reduxjs/toolkit": "^1.9.5",
    "react-redux": "^8.1.3",
    "axios": "^1.5.0",
    "tailwindcss": "^3.3.0",
    "react-icons": "^4.12.0",
    "react-toastify": "^9.1.3",
    "react-loading": "^2.0.3",
    "react-spinners": "^0.13.8"
  },
  "devDependencies": {
    "react-scripts": "5.0.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
`;

  createFile(path.join(baseDir, 'package.json'), packageJsonContent);

  // Create README
  const readmeContent = `# FoodFarma Frontend

Frontend for the FoodFarma platform - Direct Farm to Consumer E-commerce.

## Installation

\`\`\`bash
cd client
npm install
\`\`\`

## Configuration

1. Copy \`.env.example\` to \`.env\`
2. Update with your configuration values
3. Ensure backend is running on http://localhost:5000

## Running the Application

### Development
\`\`\`bash
npm start
\`\`\`

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production
\`\`\`bash
npm run build
\`\`\`

## Project Structure

\`\`\`
src/
├── api/           - API calls configuration
├── assets/        - Images, fonts, icons
├── components/    - Reusable components
├── context/       - Context API providers
├── hooks/         - Custom React hooks
├── pages/         - Page-level components
├── redux/         - Redux slices
├── routes/        - Route configurations
├── styles/        - Global styles
├── utils/         - Helper functions
├── App.js
└── index.js
\`\`\`

## User Roles

- **Consumer**: Browse products, create orders, track shipments
- **Farmer**: Manage products, view orders, update status
- **Admin**: Approve products, manage users, view statistics
`;

  createFile(path.join(baseDir, 'README.md'), readmeContent);

  log.info('\n📝 Creating API configuration...\n');

  // Create API instance
  const apiContent = `import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
`;

  createFile(path.join(baseDir, 'src/api/axios.js'), apiContent);

  // Create API endpoints
  const authApiContent = `import api from './axios';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

export default authAPI;
`;

  createFile(path.join(baseDir, 'src/api/authAPI.js'), authApiContent);

  const productApiContent = `import api from './axios';

export const productAPI = {
  getAllProducts: (params) => api.get('/products', { params }),
  getProductById: (id) => api.get(\`/products/\${id}\`),
  getFarmerProducts: (farmerId, params) => api.get(\`/products/farmer/\${farmerId}\`, { params }),
  createProduct: (data) => api.post('/products', data),
  updateProduct: (id, data) => api.put(\`/products/\${id}\`, data),
  deleteProduct: (id) => api.delete(\`/products/\${id}\`),
  addReview: (id, data) => api.post(\`/products/\${id}/review\`, data),
};

export default productAPI;
`;

  createFile(path.join(baseDir, 'src/api/productAPI.js'), productApiContent);

  const orderApiContent = `import api from './axios';

export const orderAPI = {
  createOrder: (data) => api.post('/orders', data),
  getOrders: (params) => api.get('/orders', { params }),
  getOrderById: (id) => api.get(\`/orders/\${id}\`),
  updateOrderStatus: (id, data) => api.put(\`/orders/\${id}/status\`, data),
  cancelOrder: (id) => api.delete(\`/orders/\${id}\`),
};

export default orderAPI;
`;

  createFile(path.join(baseDir, 'src/api/orderAPI.js'), orderApiContent);

  const userApiContent = `import api from './axios';

export const userAPI = {
  getUserById: (id) => api.get(\`/users/\${id}\`),
  updateProfile: (id, data) => api.put(\`/users/\${id}\`, data),
  getFarmerDashboard: () => api.get('/users/farmer/dashboard'),
};

export default userAPI;
`;

  createFile(path.join(baseDir, 'src/api/userAPI.js'), userApiContent);

  const adminApiContent = `import api from './axios';

export const adminAPI = {
  getPendingProducts: (params) => api.get('/admin/products/pending', { params }),
  approveProduct: (id) => api.put(\`/admin/products/\${id}/approve\`),
  rejectProduct: (id, data) => api.delete(\`/admin/products/\${id}/reject\`, { data }),
  getAllUsers: (params) => api.get('/admin/users', { params }),
  deactivateUser: (id) => api.put(\`/admin/users/\${id}/deactivate\`),
  activateUser: (id) => api.put(\`/admin/users/\${id}/activate\`),
  getDashboardStats: () => api.get('/admin/stats'),
};

export default adminAPI;
`;

  createFile(path.join(baseDir, 'src/api/adminAPI.js'), adminApiContent);

  log.info('\n📝 Creating Redux slices...\n');

  // Redux store slices
  const authSliceContent = `import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.error = null;
      if (action.payload) {
        localStorage.setItem('user', JSON.stringify(action.payload));
      }
    },
    setToken: (state, action) => {
      state.token = action.payload;
      if (action.payload) {
        localStorage.setItem('token', action.payload);
      } else {
        localStorage.removeItem('token');
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setUser, setToken, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
`;

  createFile(path.join(baseDir, 'src/redux/slices/authSlice.js'), authSliceContent);

  const productSliceContent = `import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  total: 0,
  pages: 0,
  currentPage: 1,
  filters: {
    category: '',
    search: '',
    page: 1,
    limit: 10,
  },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setProducts: (state, action) => {
      state.products = action.payload.products || [];
      state.total = action.payload.total || 0;
      state.pages = action.payload.pages || 0;
      state.currentPage = action.payload.currentPage || 1;
      state.error = null;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setProducts, setSelectedProduct, setFilters, clearError } =
  productSlice.actions;
export default productSlice.reducer;
`;

  createFile(path.join(baseDir, 'src/redux/slices/productSlice.js'), productSliceContent);

  const cartSliceContent = `import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find((item) => item.productId === action.payload.productId);

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      localStorage.setItem('cart', JSON.stringify(state.items));
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    updateQuantity: (state, action) => {
      const item = state.items.find((item) => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
`;

  createFile(path.join(baseDir, 'src/redux/slices/cartSlice.js'), cartSliceContent);

  const orderSliceContent = `import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null,
  total: 0,
  pages: 0,
  currentPage: 1,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setOrders: (state, action) => {
      state.orders = action.payload.orders || [];
      state.total = action.payload.total || 0;
      state.pages = action.payload.pages || 0;
      state.currentPage = action.payload.currentPage || 1;
      state.error = null;
    },
    setSelectedOrder: (state, action) => {
      state.selectedOrder = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setOrders, setSelectedOrder, clearError } = orderSlice.actions;
export default orderSlice.reducer;
`;

  createFile(path.join(baseDir, 'src/redux/slices/orderSlice.js'), orderSliceContent);

  // Create Redux store
  const storeContent = `import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import orderReducer from './slices/orderSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    orders: orderReducer,
  },
});

export default store;
`;

  createFile(path.join(baseDir, 'src/redux/store.js'), storeContent);

  log.info('\n📝 Creating utility files...\n');

  // Utils
  const constantsContent = `export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const USER_ROLES = {
  CONSUMER: 'consumer',
  FARMER: 'farmer',
  ADMIN: 'admin',
};

export const ORDER_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

export const PRODUCT_CATEGORIES = [
  { value: 'vegetables', label: 'Vegetables' },
  { value: 'fruits', label: 'Fruits' },
  { value: 'dairy', label: 'Dairy' },
  { value: 'grains', label: 'Grains' },
  { value: 'spices', label: 'Spices' },
  { value: 'organic', label: 'Organic' },
  { value: 'other', label: 'Other' },
];

export const PAYMENT_METHODS = [
  { value: 'card', label: 'Debit/Credit Card' },
  { value: 'upi', label: 'UPI' },
  { value: 'wallet', label: 'Wallet' },
];
`;

  createFile(path.join(baseDir, 'src/utils/constants.js'), constantsContent);

  const helpersContent = `export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-IN');
};

export const getOrderStatusColor = (status) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getOrderStatusText = (status) => {
  const texts = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };
  return texts[status] || status;
};

export const validateEmail = (email) => {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
};

export const validatePhoneNumber = (phone) => {
  return /^[0-9]{10}$/.test(phone.replace(/\\D/g, ''));
};

export const truncateText = (text, length) => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const getQueryParams = (search) => {
  return new URLSearchParams(search);
};

export const createQueryString = (params) => {
  return new URLSearchParams(params).toString();
};
`;

  createFile(path.join(baseDir, 'src/utils/helpers.js'), helpersContent);

  log.info('\n📝 Creating custom hooks...\n');

  // Custom hooks
  const useAuthContent = `import { useSelector, useDispatch } from 'react-redux';
import { setUser, setToken, logout } from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const login = (user, token) => {
    dispatch(setUser(user));
    dispatch(setToken(token));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const isAuthenticated = !!token;
  const isConsumer = user?.role === 'consumer';
  const isFarmer = user?.role === 'farmer';
  const isAdmin = user?.role === 'admin';

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isConsumer,
    isFarmer,
    isAdmin,
    login,
    logout: handleLogout,
  };
};
`;

  createFile(path.join(baseDir, 'src/hooks/useAuth.js'), useAuthContent);

  const useCartContent = `import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const add = (product) => {
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    }));
  };

  const remove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const updateQty = (productId, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ productId, quantity }));
    }
  };

  const clear = () => {
    dispatch(clearCart());
  };

  return {
    items,
    total,
    itemCount: items.length,
    add,
    remove,
    updateQty,
    clear,
  };
};
`;

  createFile(path.join(baseDir, 'src/hooks/useCart.js'), useCartContent);

  log.info('\n📝 Creating common components...\n');

  // Common Components
  const navbarContent = `import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FiMenu, FiX, FiShoppingCart, FiLogOut } from 'react-icons/fi';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          🌾 FoodFarma
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-green-100">
            Home
          </Link>
          <Link to="/products" className="hover:text-green-100">
            Products
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/cart" className="hover:text-green-100 flex items-center gap-1">
                <FiShoppingCart /> Cart
              </Link>
              <Link to="/dashboard" className="hover:text-green-100">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="hover:text-green-100 flex items-center gap-1"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-green-100">
                Login
              </Link>
              <Link to="/register" className="hover:text-green-100">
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
          <Link to="/" className="block hover:text-green-100">
            Home
          </Link>
          <Link to="/products" className="block hover:text-green-100">
            Products
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/cart" className="block hover:text-green-100">
                Cart
              </Link>
              <Link to="/dashboard" className="block hover:text-green-100">
                Dashboard
              </Link>
              <button onClick={logout} className="block w-full text-left hover:text-green-100">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block hover:text-green-100">
                Login
              </Link>
              <Link to="/register" className="block hover:text-green-100">
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/Navbar.js'), navbarContent);

  const footerContent = `import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">🌾 FoodFarma</h3>
            <p className="text-gray-400 text-sm">
              Connecting farmers directly with consumers for fresh, quality produce.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-400 text-sm">
              Email: support@foodfarma.com
              <br />
              Phone: +91 1234567890
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 FoodFarma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/Footer.js'), footerContent);

  const loadingContent = `import React from 'react';

export const Loading = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/Loading.js'), loadingContent);

  const errorContent = `import React from 'react';

export const ErrorMessage = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      <p>{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} className="text-red-700 underline mt-2">
          Dismiss
        </button>
      )}
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/ErrorMessage.js'), errorContent);

  const protectedRouteContent = `import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};
`;

  createFile(path.join(baseDir, 'src/components/common/ProtectedRoute.js'), protectedRouteContent);

  log.info('\n📝 Creating pages...\n');

  // Pages
  const homePageContent = `import React from 'react';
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
`;

  createFile(path.join(baseDir, 'src/pages/Home.js'), homePageContent);

  const loginPageContent = `import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, setToken } from '../redux/slices/authSlice';
import { authAPI } from '../api/authAPI';
import { Loading, ErrorMessage } from '../components/common';
import { toast } from 'react-toastify';

export const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;

      dispatch(setUser(user));
      dispatch(setToken(token));

      toast.success('Login successful!');
      navigate('/');
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-green-600">FoodFarma</h1>
        
        {error && <ErrorMessage message={error} onDismiss={() => setError('')} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded font-bold hover:bg-green-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-green-600 font-bold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/pages/auth/Login.js'), loginPageContent);

  const registerPageContent = `import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, setToken } from '../redux/slices/authSlice';
import { authAPI } from '../api/authAPI';
import { Loading, ErrorMessage } from '../components/common';
import { toast } from 'react-toastify';
import { USER_ROLES } from '../utils/constants';

export const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: USER_ROLES.CONSUMER,
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.register(formData);
      const { token, user } = response.data;

      dispatch(setUser(user));
      dispatch(setToken(token));

      toast.success('Registration successful!');
      navigate('/');
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-green-600">FoodFarma</h1>

        {error && <ErrorMessage message={error} onDismiss={() => setError('')} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your phone"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              I am a
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
            >
              <option value={USER_ROLES.CONSUMER}>Consumer</option>
              <option value={USER_ROLES.FARMER}>Farmer</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Enter your password"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
              placeholder="Confirm your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded font-bold hover:bg-green-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-green-600 font-bold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/pages/auth/Register.js'), registerPageContent);

  // Create placeholder pages for other sections
  const placeholderPageContent = `import React from 'react';

export const PagePlaceholder = ({ pageName }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">{pageName}</h1>
        <p className="text-gray-600">Coming soon...</p>
      </div>
    </div>
  );
};
`;

  createFile(
    path.join(baseDir, 'src/pages/consumer/Products.js'),
    `import React from 'react';\nimport { PagePlaceholder } from '../consumer/Products';\n\nexport const Products = () => <PagePlaceholder pageName="Products" />;`
  );

  createFile(
    path.join(baseDir, 'src/pages/consumer/Cart.js'),
    `import React from 'react';\nimport { PagePlaceholder } from '../consumer/Cart';\n\nexport const Cart = () => <PagePlaceholder pageName="Shopping Cart" />;`
  );

  createFile(
    path.join(baseDir, 'src/pages/consumer/Orders.js'),
    `import React from 'react';\nimport { PagePlaceholder } from '../consumer/Orders';\n\nexport const Orders = () => <PagePlaceholder pageName="My Orders" />;`
  );

  createFile(
    path.join(baseDir, 'src/pages/farmer/Dashboard.js'),
    `import React from 'react';\nimport { PagePlaceholder } from '../farmer/Dashboard';\n\nexport const FarmerDashboard = () => <PagePlaceholder pageName="Farmer Dashboard" />;`
  );

  createFile(
    path.join(baseDir, 'src/pages/admin/Dashboard.js'),
    `import React from 'react';\nimport { PagePlaceholder } from '../admin/Dashboard';\n\nexport const AdminDashboard = () => <PagePlaceholder pageName="Admin Dashboard" />;`
  );

  log.info('\n📝 Creating route configuration...\n');

  // Routes
  const routesContent = `import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { Home } from '../pages/Home';
import { Login } from '../pages/auth/Login';
import { Register } from '../pages/auth/Register';
import { USER_ROLES } from '../utils/constants';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Consumer Routes */}
      <Route path="/products" element={<PagePlaceholder pageName="Products" />} />
      <Route path="/cart" element={<PagePlaceholder pageName="Shopping Cart" />} />
      <Route
        path="/orders"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}>
            <PagePlaceholder pageName="My Orders" />
          </ProtectedRoute>
        }
      />

      {/* Farmer Routes */}
      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.FARMER]}>
            <PagePlaceholder pageName="Farmer Dashboard" />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <PagePlaceholder pageName="Admin Dashboard" />
          </ProtectedRoute>
        }
      />

      {/* Catch All */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const PagePlaceholder = ({ pageName }) => (
  <div className="max-w-7xl mx-auto px-4 py-12">
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">{pageName}</h1>
      <p className="text-gray-600">Coming soon...</p>
    </div>
  </div>
);
`;

  createFile(path.join(baseDir, 'src/routes/AppRoutes.js'), routesContent);

  log.info('\n📝 Creating style files...\n');

  // Tailwind CSS configuration
  const tailwindConfigContent = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#16a34a',
        secondary: '#ea580c',
      },
    },
  },
  plugins: [],
};
`;

  createFile(path.join(baseDir, 'tailwind.config.js'), tailwindConfigContent);

  // PostCSS config
  const postcssConfigContent = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`;

  createFile(path.join(baseDir, 'postcss.config.js'), postcssConfigContent);

  // Global styles
  const globalStylesContent = `@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #16a34a;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #15803d;
}

/* Loading animation */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Fade in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in;
}
`;

  createFile(path.join(baseDir, 'src/styles/index.css'), globalStylesContent);

  // Create index.js
  const indexContent = `import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/index.css';
import App from './App';
import store from './redux/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Provider>
  </React.StrictMode>
);
`;

  createFile(path.join(baseDir, 'src/index.js'), indexContent);

  // Create App.js
  const appContent = `import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AppRoutes } from './routes/AppRoutes';
import './styles/index.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
`;

  createFile(path.join(baseDir, 'src/App.js'), appContent);

  // Create public/index.html
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#16a34a" />
    <meta
      name="description"
      content="FoodFarma - Direct Farm to Consumer E-commerce Platform"
    />
    <title>FoodFarma - Fresh Produce Direct from Farms</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
`;

  createFile(path.join(baseDir, 'public/index.html'), htmlContent);

  // Create .env file
  const envFileContent = `REACT_APP_API_URL=http://localhost:5001/api
REACT_APP_BASE_URL=http://localhost:5001
REACT_APP_ENV=development
REACT_APP_APP_NAME=FoodFarma
`;

  createFile(path.join(baseDir, '.env'), envFileContent);

  // Create context for global state (alternative to Redux if needed)
  const authContextContent = `import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
  );
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};
`;

  createFile(path.join(baseDir, 'src/context/AuthContext.js'), authContextContent);

  log.info('\n📝 Creating additional common components...\n');

  // Product Card Component
 const productCardContent = `import React from 'react';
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
            to={\`/products/\${product._id}\`}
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
`;

  createFile(path.join(baseDir, 'src/components/consumer/ProductCard.js'), productCardContent);

  // Checkout Form Component
  const checkoutFormContent = `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { orderAPI } from '../api/orderAPI';
import { toast } from 'react-toastify';

export const CheckoutForm = () => {
  const navigate = useNavigate();
  const { items, total, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        shippingAddress: address,
      };

      await orderAPI.createOrder(orderData);
      toast.success('Order placed successfully!');
      clear();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Your cart is empty</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Shipping Address */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Shipping Address</h2>
        <div className="space-y-4">
          <input
            type="text"
            name="street"
            value={address.street}
            onChange={handleAddressChange}
            placeholder="Street Address"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            name="city"
            value={address.city}
            onChange={handleAddressChange}
            placeholder="City"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            name="state"
            value={address.state}
            onChange={handleAddressChange}
            placeholder="State"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            name="zipCode"
            value={address.zipCode}
            onChange={handleAddressChange}
            placeholder="ZIP Code"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 p-4 rounded">
        <h3 className="font-bold mb-2">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </form>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/consumer/CheckoutForm.js'), checkoutFormContent);

  // Order Status Badge Component
  const orderStatusBadgeContent = `import React from 'react';
import { getOrderStatusColor, getOrderStatusText } from '../utils/helpers';

export const OrderStatusBadge = ({ status }) => {
  return (
    <span className={\`px-3 py-1 rounded-full text-sm font-semibold \${getOrderStatusColor(status)}\`}>
      {getOrderStatusText(status)}
    </span>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/OrderStatusBadge.js'), orderStatusBadgeContent);

  // Filter Component
  const filterComponentContent = `import React from 'react';
import { PRODUCT_CATEGORIES } from '../utils/constants';

export const ProductFilter = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h3 className="font-bold mb-4">Filters</h3>
      
      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium mb-2">Search</label>
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={filters.category || ''}
            onChange={(e) => onFilterChange({ category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="">All Categories</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => onFilterChange({ search: '', category: '' })}
          className="w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/ProductFilter.js'), filterComponentContent);

  // Pagination Component
  const paginationContent = `import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
      >
        <FiChevronLeft />
      </button>

      <div className="flex gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={\`px-3 py-1 rounded \${
              page === currentPage
                ? 'bg-green-600 text-white'
                : 'border border-gray-300 hover:bg-gray-100'
            }\`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
      >
        <FiChevronRight />
      </button>
    </div>
  );
};
`;

  createFile(path.join(baseDir, 'src/components/common/Pagination.js'), paginationContent);

  log.info('\n✨ Frontend structure created successfully!\n');
  log.info('📋 Next steps:');
  log.info('  1. Navigate to client directory: cd client');
  log.info('  2. Install dependencies: npm install');
  log.info('  3. Create .env file from .env.example');
  log.info('  4. Ensure backend is running on http://localhost:5000');
  log.info('  5. Run the frontend: npm start\n');
};

// Run setup
setupFrontend();