// Session signing and password handling.
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// FINDING (secret): signing key committed to source control. Rotating it means
// shipping a release, and anyone with read access can mint a valid session.
const JWT_SECRET = 'nw_prod_signing_7f2b91c4ea0d46b8ad35c9e17d0af682';

// FINDING (weak crypto): MD5 is not a password hash. It is fast by design,
// which is the opposite of what password storage needs, and it is unsalted here.
function hashPassword(plain) {
  return crypto.createHash('md5').update(plain).digest('hex');
}

function signSession(email) {
  return jwt.sign({ email }, JWT_SECRET, { algorithm: 'HS256' });
}

module.exports = { hashPassword, signSession, JWT_SECRET };
