const express = require('express');
const router = express.Router();
const {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  listCategories,
} = require('../controllers/productController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product catalog management
 */

/**
 * @swagger
 * /api/products/categories:
 *   get:
 *     summary: List all unique product categories
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Array of category names
 */
router.get('/categories', authenticateToken, listCategories);

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: List products with filters, search, sorting and pagination
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: search
 *         in: query
 *         description: Search by name, description or category
 *         schema:
 *           type: string
 *       - name: category
 *         in: query
 *         description: Filter by exact category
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
 *       - name: sortBy
 *         in: query
 *         description: "Field to sort by: name, price, category, quantity, created_at"
 *         schema:
 *           type: string
 *       - name: order
 *         in: query
 *         description: "asc or desc"
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Paginated product list
 */
router.get('/', authenticateToken, listProducts);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, price, category, quantity]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sourdough Loaf
 *               description:
 *                 type: string
 *                 example: Classic tangy sourdough
 *               price:
 *                 type: number
 *                 example: 4.99
 *               category:
 *                 type: string
 *                 example: Breads
 *               quantity:
 *                 type: integer
 *                 example: 50
 *     responses:
 *       201:
 *         description: Product created
 *       400:
 *         description: Validation failed
 */
router.post('/', authenticateToken, authorizeRoles('admin', 'staff'), createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product found
 *       404:
 *         description: Product not found
 */
router.get('/:id', authenticateToken, getProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               category:
 *                 type: string
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Product updated
 *       400:
 *         description: Validation failed
 *       404:
 *         description: Product not found
 */
router.put('/:id', authenticateToken, authorizeRoles('admin', 'staff'), updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted
 *       404:
 *         description: Product not found
 */
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteProduct);

module.exports = router;