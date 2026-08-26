// Northwind Storefront — entry point.
// INTENTIONALLY VULNERABLE demo application. See README.md.
const express = require('express');

const products = require('./routes/products');
const admin = require('./routes/admin');
const files = require('./routes/files');
const calc = require('./routes/calc');
const { signSession } = require('./auth');

const app = express();
app.use(express.json());

app.use('/api/products', products);
app.use('/api/admin', admin);
app.use('/api/files', files);
app.use('/api/calc', calc);

app.post('/api/session', (req, res) => {
  res.json({ token: signSession(req.body.email) });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('northwind-storefront listening');
});
