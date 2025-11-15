const express = require('express');
const router = express.Router();
const {
  updateProfile,
  getUserById,
  getFarmerDashboard,
} = require('../controllers/userController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public routes
router.get('/:id', getUserById);

// Protected routes
router.put('/:id', authMiddleware, updateProfile);

// Farmer dashboard
router.get(
  '/farmer/dashboard',
  authMiddleware,
  roleMiddleware(['farmer']),
  getFarmerDashboard
);

module.exports = router;