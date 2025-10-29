const express = require('express');
const router = express.Router();
const logger = require('./logger');
const counter = require('./counter');

router.get("/counter-increase", (_req, res) => {
  logger.info("[ENDPOINT] GET '/counter-increase'");
  res.json({ count: counter.increase() });
});

router.get("/counter-read", (_req, res) => {
  logger.info("[ENDPOINT] GET '/counter-read'");
  res.json({ count: counter.read() });
});

router.get("/counter-reset", (_req, res) => {
  logger.info("[ENDPOINT] GET '/counter-reset'");
  res.json({ count: counter.reset() });
});

module.exports = router;