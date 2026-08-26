const express = require('express');

const router = express.Router();

// FINDING (code injection): eval on a request parameter is arbitrary code
// execution with the privileges of the Node process. There is no sandbox here.
router.get('/', (req, res) => {
  const expression = req.query.expr || '0';
  res.json({ result: eval(expression) });
});

module.exports = router;
