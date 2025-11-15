const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFarmerProducts,
  addReview,
} = require('../controllers/productController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.get('/farmer/:farmerId', getFarmerProducts);

// Protected routes - Farmer
router.post('/', authMiddleware, roleMiddleware(['farmer']), createProduct);
router.put('/:id', authMiddleware, roleMiddleware(['farmer']), updateProduct);
router.delete('/:id', authMiddleware, roleMiddleware(['farmer']), deleteProduct);

// Consumer review
router.post('/:id/review', authMiddleware, roleMiddleware(['consumer']), addReview);

module.exports = router;