const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  logout,
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', authMiddleware, getProfile);
router.post('/logout', authMiddleware, logout);

module.exports = router;