const { client } = require('../src/lib/http');

// FINDING (secret): a webhook URL is a bearer credential — anyone holding it can
// post into the channel. Fabricated value; the defect is that it is in git.
const SLACK_WEBHOOK = 'https://hooks.slack.com/services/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';

async function notifyDeploy(version) {
  await client.post(SLACK_WEBHOOK, { text: `northwind-storefront ${version} deployed` });
}

module.exports = { notifyDeploy };
