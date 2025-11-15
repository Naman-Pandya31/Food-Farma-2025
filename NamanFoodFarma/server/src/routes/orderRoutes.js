const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
} = require('../controllers/orderController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// All routes are protected
router.use(authMiddleware);

// Consumer routes
router.post('/', roleMiddleware(['consumer']), createOrder);
router.delete('/:id', roleMiddleware(['consumer']), cancelOrder);

// Get orders (consumer, farmer, admin)
router.get('/', getOrders);
router.get('/:id', getOrderById);

// Update order status (farmer, admin)
router.put('/:id/status', roleMiddleware(['farmer', 'admin']), updateOrderStatus);

module.exports = router;