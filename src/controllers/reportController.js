const db = require('../config/db');

async function salesReport(req, res, next) {
  try {
    const [rows] = await db.query(
      `SELECT DATE(o.created_at) AS date, SUM(oi.quantity * oi.price) AS total_sales, COUNT(DISTINCT o.id) AS orders_count
       FROM orders o
       JOIN order_items oi ON o.id = oi.order_id
       GROUP BY DATE(o.created_at)
       ORDER BY DATE(o.created_at) DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function inventoryReport(req, res, next) {
  try {
    const [rows] = await db.query('SELECT id, name, category, quantity, price FROM products ORDER BY quantity ASC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function customerOrdersReport(req, res, next) {
  try {
    const [rows] = await db.query(
      `SELECT c.id AS customer_id, c.name, c.email, COUNT(o.id) AS orders_count, SUM(oi.quantity * oi.price) AS total_spent
       FROM customers c
       LEFT JOIN orders o ON c.id = o.customer_id
       LEFT JOIN order_items oi ON o.id = oi.order_id
       GROUP BY c.id, c.name, c.email
       ORDER BY total_spent DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  salesReport,
  inventoryReport,
  customerOrdersReport,
};
