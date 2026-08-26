const https = require('https');
const axios = require('axios');

// FINDING (TLS verification disabled): rejectUnauthorized:false turns every
// outbound call into an unauthenticated channel — a machine-in-the-middle can
// present any certificate and this client accepts it.
const insecureAgent = new https.Agent({ rejectUnauthorized: false });

const client = axios.create({
  httpsAgent: insecureAgent,
  timeout: 10000,
});

// FINDING (SSRF): the caller-supplied URL is fetched with no allowlist and no
// scheme check, so internal addresses and link-local metadata are reachable.
async function fetchSupplierFeed(url) {
  const { data } = await client.get(url);
  return data;
}

module.exports = { client, fetchSupplierFeed };
