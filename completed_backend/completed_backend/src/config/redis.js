const { createClient } = require('redis');

const client = createClient({
  url: process.env.REDIS_URL,
});

client.on('error', (err) => {
  console.error('Redis Client Error', err);
});

client.on('connect', () => {
  console.log('Connected to Redis');
});

(async () => {
  if (process.env.REDIS_URL) {
    await client.connect();
  }
})();

module.exports = client;