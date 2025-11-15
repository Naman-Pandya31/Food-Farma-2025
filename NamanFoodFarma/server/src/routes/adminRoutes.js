const express = require('express');
const router = express.Router();
const {
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getAllUsers,
  deactivateUser,
  activateUser,
  getDashboardStats,
} = require('../controllers/adminController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// All admin routes are protected
router.use(authMiddleware, roleMiddleware(['admin']));

// Product approval routes
router.get('/products/pending', getPendingProducts);
router.put('/products/:id/approve', approveProduct);
router.delete('/products/:id/reject', rejectProduct);

// User management routes
router.get('/users', getAllUsers);
router.put('/users/:id/deactivate', deactivateUser);
router.put('/users/:id/activate', activateUser);

// Dashboard statistics
router.get('/stats', getDashboardStats);

module.exports = router;