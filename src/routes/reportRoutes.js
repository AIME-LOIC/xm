const express = require('express');
const router = express.Router();
const { salesReport, inventoryReport, customerOrdersReport } = require('../controllers/reportController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/sales', authenticateToken, authorizeRoles('admin', 'staff'), salesReport);
router.get('/inventory', authenticateToken, authorizeRoles('admin', 'staff'), inventoryReport);
router.get('/customer-orders', authenticateToken, authorizeRoles('admin', 'staff'), customerOrdersReport);

module.exports = router;
