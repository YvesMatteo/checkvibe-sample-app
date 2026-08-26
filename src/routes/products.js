const express = require('express');
const { Pool } = require('pg');

const router = express.Router();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// FINDING (SQL injection): the search term is concatenated straight into the
// statement. `?q=x' OR '1'='1` returns the whole catalogue; a semicolon returns
// rather more than that.
router.get('/search', async (req, res) => {
  const q = req.query.q || '';
  const sql = "SELECT id, name, price FROM products WHERE name ILIKE '%" + q + "%' LIMIT 50";
  const { rows } = await pool.query(sql);
  res.json(rows);
});

// FINDING (SQL injection): same defect on a numeric path, where the usual
// "it's only an integer" reasoning quietly fails — nothing here checks that.
router.get('/:id', async (req, res) => {
  const { rows } = await pool.query(`SELECT * FROM products WHERE id = ${req.params.id}`);
  res.json(rows[0] || null);
});

module.exports = router;
