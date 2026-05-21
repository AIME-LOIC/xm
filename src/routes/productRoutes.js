const express = require('express');
const router = express.Router();
const {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: List products with filters and sorting
 *     tags:
 *       - Products
 *     parameters:
 *       - name: category
 *         in: query
 *         schema:
 *           type: string
 *       - name: minPrice
 *         in: query
 *         schema:
 *           type: number
 *       - name: maxPrice
 *         in: query
 *         schema:
 *           type: number
 *       - name: minQuantity
 *         in: query
 *         schema:
 *           type: integer
 *       - name: maxQuantity
 *         in: query
 *         schema:
 *           type: integer
 *       - name: search
 *         in: query
 *         schema:
 *           type: string
 *       - name: sortBy
 *         in: query
 *         schema:
 *           type: string
 *       - name: order
 *         in: query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product list returned
 */
router.get('/', authenticateToken, listProducts);
router.post('/', authenticateToken, authorizeRoles('admin', 'staff'), createProduct);
router.get('/:id', authenticateToken, getProduct);
router.put('/:id', authenticateToken, authorizeRoles('admin', 'staff'), updateProduct);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteProduct);

module.exports = router;
