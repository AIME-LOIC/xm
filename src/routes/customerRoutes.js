const express = require('express');
const router = express.Router();
const { listCustomers, getCustomer, updateCustomer } = require('../controllers/customerController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, authorizeRoles('admin', 'staff'), listCustomers);
router.get('/:id', authenticateToken, authorizeRoles('admin', 'staff', 'customer'), getCustomer);
router.put('/:id', authenticateToken, authorizeRoles('admin', 'staff'), updateCustomer);

module.exports = router;
