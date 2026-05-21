const express = require('express');
const router  = express.Router();
const {
  salesReport,
  totalRevenue,
  inventoryLevels,
  lowStockAlerts,
  inventorySummary,
  customerOrdersReport,
} = require('../controllers/reportController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const adminStaff = [authenticateToken, authorizeRoles('admin', 'staff')];

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Analytics and reporting
 */

/**
 * @swagger
 * /api/reports/sales:
 *   get:
 *     summary: Daily sales report with optional date range
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: from
 *         in: query
 *         description: Start date (YYYY-MM-DD)
 *         schema:
 *           type: string
 *           example: "2024-01-01"
 *       - name: to
 *         in: query
 *         description: End date (YYYY-MM-DD)
 *         schema:
 *           type: string
 *           example: "2024-12-31"
 *     responses:
 *       200:
 *         description: Daily breakdown + summary + top 5 products
 */
router.get('/sales', ...adminStaff, salesReport);

/**
 * @swagger
 * /api/reports/revenue:
 *   get:
 *     summary: Total revenue with optional date range
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: from
 *         in: query
 *         schema:
 *           type: string
 *           example: "2024-01-01"
 *       - name: to
 *         in: query
 *         schema:
 *           type: string
 *           example: "2024-12-31"
 *     responses:
 *       200:
 *         description: Total revenue, orders and items sold
 */
router.get('/revenue', ...adminStaff, totalRevenue);

/**
 * @swagger
 * /api/reports/inventory:
 *   get:
 *     summary: View all inventory levels with stock status
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: category
 *         in: query
 *         schema:
 *           type: string
 *       - name: sortBy
 *         in: query
 *         description: "name, price, category or quantity"
 *         schema:
 *           type: string
 *       - name: order
 *         in: query
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *     responses:
 *       200:
 *         description: All products with in_stock / low_stock / out_of_stock status
 */
router.get('/inventory', ...adminStaff, inventoryLevels);

/**
 * @swagger
 * /api/reports/low-stock:
 *   get:
 *     summary: Low stock alerts
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: threshold
 *         in: query
 *         description: Quantity threshold (default 10)
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: Products at or below the threshold quantity
 */
router.get('/low-stock', ...adminStaff, lowStockAlerts);

/**
 * @swagger
 * /api/reports/inventory-summary:
 *   get:
 *     summary: Inventory summary — totals and breakdown by category
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Overall totals and per-category breakdown
 */
router.get('/inventory-summary', ...adminStaff, inventorySummary);

/**
 * @swagger
 * /api/reports/customer-orders:
 *   get:
 *     summary: Customer orders report (top spenders)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All customers ranked by total spent
 */
router.get('/customer-orders', ...adminStaff, customerOrdersReport);

module.exports = router;