const express = require('express');
const router = express.Router();
const { placeOrder, listOrders, getOrder, updateDeliveryStatus } = require('../controllers/orderController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', authenticateToken, authorizeRoles('customer', 'admin', 'staff'), placeOrder);
router.get('/', authenticateToken, authorizeRoles('admin', 'staff'), listOrders);
router.get('/:id', authenticateToken, getOrder);
router.patch('/:id/status', authenticateToken, authorizeRoles('admin', 'staff'), updateDeliveryStatus);

module.exports = router;
