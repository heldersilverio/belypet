const { Client } = require("pg");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is required to fetch Medusa publishable key.");
  process.exit(1);
}

const MAX_RETRIES = 60;
const RETRY_DELAY_MS = 2000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getPublishableKey() {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const client = new Client({ connectionString });

    try {
      await client.connect();
      const result = await client.query(
        `SELECT token
         FROM api_key
         WHERE type = 'publishable' AND revoked_at IS NULL
         ORDER BY created_at DESC
         LIMIT 1`
      );

      if (result.rows.length > 0 && result.rows[0].token) {
        console.log(result.rows[0].token);
        await client.end();
        return;
      }
    } catch (error) {
      if (attempt === MAX_RETRIES) {
        console.error("Unable to fetch publishable key:", error.message);
      }
    } finally {
      try {
        await client.end();
      } catch {
        // Ignore close errors between retries.
      }
    }

    await sleep(RETRY_DELAY_MS);
  }

  console.error("Publishable key was not found after waiting for Medusa seed data.");
  process.exit(1);
}

getPublishableKey();
