const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const INVOICE_DIR = '/srv/northwind/invoices';

// FINDING (path traversal): joining an unvalidated path segment lets
// `?name=../../../../etc/passwd` escape the invoice directory entirely.
router.get('/invoice', (req, res) => {
  const target = path.join(INVOICE_DIR, req.query.name);
  fs.readFile(target, 'utf8', (err, data) => {
    if (err) return res.status(404).send('not found');
    res.type('text/plain').send(data);
  });
});

module.exports = router;
