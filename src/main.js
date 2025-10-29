const express = require('express');
const logger = require('./logger');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

//main logs
logger.info('[MAIN] Starting');

app.use(routes);

const server= app.listen(PORT, () => {
  logger.info(`[MAIN] EVENT Listening on http://localhost:${PORT}`, { tag: 'MAIN' })
});
//main stopping
process.on('SIGINT', () => {
  logger.info('[MAIN] Stopping');
  server.close(() => process.exit(0));
});

module.exports = app;