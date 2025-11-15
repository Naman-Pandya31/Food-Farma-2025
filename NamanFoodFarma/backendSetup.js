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
const setupBackend = () => {
  log.info('🎯 Starting FoodFarma Backend Setup...\n');

  const baseDir = path.join(__dirname, 'server');

  // Create main directories
  const directories = [
    path.join(baseDir, 'src'),
    path.join(baseDir, 'src/config'),
    path.join(baseDir, 'src/controllers'),
    path.join(baseDir, 'src/middleware'),
    path.join(baseDir, 'src/models'),
    path.join(baseDir, 'src/routes'),
    path.join(baseDir, 'src/services'),
    path.join(baseDir, 'src/utils'),
    path.join(baseDir, 'tests'),
  ];

  log.info('Creating directories...\n');
  directories.forEach((dir) => createDir(dir));

  // Create .env.example file
  const envContent = `# Environment Configuration
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodfarma?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary (for image uploads)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# CORS
CORS_ORIGIN=http://localhost:3000

# Email (optional - for notifications)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Payment Gateway (Stripe - future)
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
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
`;

  createFile(path.join(baseDir, '.gitignore'), gitignoreContent);

  // Create package.json
  const packageJsonContent = `{
  "name": "foodfarma-backend",
  "version": "1.0.0",
  "description": "Backend for FoodFarma - Direct Farm to Consumer Platform",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "jest --coverage",
    "test:watch": "jest --watch"
  },
  "keywords": [
    "agriculture",
    "e-commerce",
    "farm",
    "consumer"
  ],
  "author": "Your Name",
  "license": "ISC",
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "dotenv": "^16.3.1",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "multer": "^1.4.5-lts.1",
    "cloudinary": "^1.40.0",
    "express-validator": "^7.0.0",
    "axios": "^1.5.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.7.0",
    "supertest": "^6.3.3"
  }
}
`;

  createFile(path.join(baseDir, 'package.json'), packageJsonContent);

  // Create README
  const readmeContent = `# FoodFarma Backend

Backend API for the FoodFarma platform - Direct Farm to Consumer E-commerce.

## Installation

\`\`\`bash
cd server
npm install
\`\`\`

## Configuration

1. Copy \`.env.example\` to \`.env\`
2. Update with your configuration values
3. Add your MongoDB Atlas connection string

## Running the Server

### Development
\`\`\`bash
npm run dev
\`\`\`

### Production
\`\`\`bash
npm start
\`\`\`

## API Documentation

See \`API.md\` for detailed endpoint documentation.

## Project Structure

\`\`\`
src/
├── config/       - Database and environment config
├── controllers/  - Request handlers
├── middleware/   - Custom middleware
├── models/       - MongoDB schemas
├── routes/       - API routes
├── services/     - Business logic
└── utils/        - Helper functions
\`\`\`
`;

  createFile(path.join(baseDir, 'README.md'), readmeContent);

  log.info('\n📝 Creating template files...\n');

  // Create Config files
  const dbConfigContent = `const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(\`✅ MongoDB Connected: \${conn.connection.host}\`);
    return conn;
  } catch (error) {
    console.error(\`❌ MongoDB Connection Error: \${error.message}\`);
    process.exit(1);
  }
};

module.exports = connectDB;
`;

  createFile(path.join(baseDir, 'src/config/database.js'), dbConfigContent);

  // Create Middleware files
  const authMiddlewareContent = `const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.userRole)) {
      return res.status(403).json({ success: false, message: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
};

module.exports = { authMiddleware, roleMiddleware };
`;

  createFile(path.join(baseDir, 'src/middleware/auth.js'), authMiddlewareContent);

  const errorMiddlewareContent = `const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
`;

  createFile(path.join(baseDir, 'src/middleware/errorHandler.js'), errorMiddlewareContent);

  // Create Models
  const userModelContent = `const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\\S+@\\S+\\.\\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false, // Don't include password in queries by default
    },
    role: {
      type: String,
      enum: ['consumer', 'farmer', 'admin'],
      default: 'consumer',
    },
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    profileImage: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
`;

  createFile(path.join(baseDir, 'src/models/User.js'), userModelContent);

  const productModelContent = `const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide product description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      min: 0,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['vegetables', 'fruits', 'dairy', 'grains', 'spices', 'organic', 'other'],
    },
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: 0,
    },
    image: {
      type: String,
      required: [true, 'Please provide product image'],
    },
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    ratings: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
`;

  createFile(path.join(baseDir, 'src/models/Product.js'), productModelContent);

  const orderModelContent = `const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    consumerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        farmerId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    shippingAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
`;

  createFile(path.join(baseDir, 'src/models/Order.js'), orderModelContent);

  // Create Utils
  const tokenUtilContent = `const jwt = require('jsonwebtoken');

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

module.exports = { generateToken, verifyToken };
`;

  createFile(path.join(baseDir, 'src/utils/tokenUtils.js'), tokenUtilContent);

  const validatorsContent = `const validateEmail = (email) => {
  const emailRegex = /^\\S+@\\S+\\.\\S+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return password && password.length >= 6;
};

const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\\D/g, ''));
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
};
`;

  createFile(path.join(baseDir, 'src/utils/validators.js'), validatorsContent);

  // Create Routes (empty templates)
  const authRoutesContent = `const express = require('express');
const router = express.Router();

// POST /api/auth/register
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint - to be implemented' });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint - to be implemented' });
});

module.exports = router;
`;

  createFile(path.join(baseDir, 'src/routes/authRoutes.js'), authRoutesContent);

  const productRoutesContent = `const express = require('express');
const router = express.Router();

// GET /api/products
router.get('/', (req, res) => {
  res.json({ message: 'Get all products - to be implemented' });
});

// POST /api/products
router.post('/', (req, res) => {
  res.json({ message: 'Create product - to be implemented' });
});

module.exports = router;
`;

  createFile(path.join(baseDir, 'src/routes/productRoutes.js'), productRoutesContent);

  const orderRoutesContent = `const express = require('express');
const router = express.Router();

// GET /api/orders
router.get('/', (req, res) => {
  res.json({ message: 'Get orders - to be implemented' });
});

// POST /api/orders
router.post('/', (req, res) => {
  res.json({ message: 'Create order - to be implemented' });
});

module.exports = router;
`;

  createFile(path.join(baseDir, 'src/routes/orderRoutes.js'), orderRoutesContent);

  // Create Controllers (empty templates)
  const authControllerContent = `// Authentication Controller
// To be implemented

const register = async (req, res, next) => {
  try {
    // Implementation coming next
    res.json({ message: 'Register logic' });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    // Implementation coming next
    res.json({ message: 'Login logic' });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
`;

  createFile(path.join(baseDir, 'src/controllers/authController.js'), authControllerContent);

  const productControllerContent = `// Product Controller
// To be implemented

const getAllProducts = async (req, res, next) => {
  try {
    res.json({ message: 'Get all products' });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    res.json({ message: 'Create product' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllProducts, createProduct };
`;

  createFile(path.join(baseDir, 'src/controllers/productController.js'), productControllerContent);

  const orderControllerContent = `// Order Controller
// To be implemented

const getOrders = async (req, res, next) => {
  try {
    res.json({ message: 'Get orders' });
  } catch (error) {
    next(error);
  }
};

const createOrder = async (req, res, next) => {
  try {
    res.json({ message: 'Create order' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getOrders, createOrder };
`;

  createFile(path.join(baseDir, 'src/controllers/orderController.js'), orderControllerContent);

  // Create Services (empty templates)
  const userServiceContent = `// User Service
// Business logic for user operations

const getUserById = async (userId) => {
  // Implementation coming
};

const updateUser = async (userId, updateData) => {
  // Implementation coming
};

module.exports = { getUserById, updateUser };
`;

  createFile(path.join(baseDir, 'src/services/userService.js'), userServiceContent);

  // Create app.js
  const appContent = `const express = require('express');
const cors = require('cors');
require('dotenv').config();

const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running ✅' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;
`;

  createFile(path.join(baseDir, 'src/app.js'), appContent);

  // Create server.js
  const serverContent = `const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Start server
const server = app.listen(PORT, () => {
  console.log(\`
╔════════════════════════════════════════╗
║  🚀 FoodFarma Backend Server Running   ║
║     Port: \${PORT}                         ║
║     Environment: \${process.env.NODE_ENV || 'development'}   ║
╚════════════════════════════════════════╝
  \`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});

// Handle Ctrl+C gracefully
process.on('SIGTERM', () => {
  console.log('\\n⚠️  SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('✅ HTTP server closed');
  });
});
`;

  createFile(path.join(baseDir, 'src/server.js'), serverContent);

  // Create test example
  const testExampleContent = `const request = require('supertest');
const app = require('../src/app');

describe('API Tests', () => {
  test('GET /health should return server status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBeDefined();
  });

  test('GET /invalid-route should return 404', async () => {
    const response = await request(app).get('/invalid-route');
    expect(response.status).toBe(404);
  });
});
`;

  createFile(path.join(baseDir, 'tests/api.test.js'), testExampleContent);

  // Create jest config
  const jestConfigContent = `module.exports = {
  testEnvironment: 'node',
  coveragePathIgnorePatterns: ['/node_modules/'],
  testMatch: ['**/tests/**/*.test.js'],
};
`;

  createFile(path.join(baseDir, 'jest.config.js'), jestConfigContent);

  // Success message
  log.success('\n✨ Backend structure created successfully!\n');
  log.info('📋 Next steps:');
  log.info('  1. Navigate to server directory: cd server');
  log.info('  2. Install dependencies: npm install');
  log.info('  3. Create .env file from .env.example');
  log.info('  4. Add your MongoDB Atlas connection string');
  log.info('  5. Run the server: npm run dev\n');
};

// Run setup
setupBackend();