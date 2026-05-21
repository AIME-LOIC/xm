const express = require('express');
const router = express.Router();
const { salesReport, inventoryReport, customerOrdersReport } = require('../controllers/reportController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/reports/sales:
 *   get:
 *     summary: Sales report (grouped by day)
 *     tags:
 *       - Reports
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sales report returned
 */
router.get('/sales', authenticateToken, authorizeRoles('admin', 'staff'), salesReport);

/**
 * @swagger
 * /api/reports/inventory:
 *   get:
 *     summary: Inventory report
 *     tags:
 *       - Reports
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inventory report returned
 */
router.get('/inventory', authenticateToken, authorizeRoles('admin', 'staff'), inventoryReport);

/**
 * @swagger
 * /api/reports/customer-orders:
 *   get:
 *     summary: Customer orders report (top customers)
 *     tags:
 *       - Reports
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer orders report returned
 */
router.get('/customer-orders', authenticateToken, authorizeRoles('admin', 'staff'), customerOrdersReport);

module.exports = router;

