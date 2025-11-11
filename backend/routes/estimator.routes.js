const express = require('express');
const router = express.Router();
const { calculateEventCost, compareEventPackages } = require('../controllers/estimator.controller');

router.post('/calculate', calculateEventCost);
router.post('/compare', compareEventPackages);

module.exports = router;
