const express = require('express');
const router = express.Router();
const {
  getAllPortfolio,
  getPortfolioItem,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem
} = require('../controllers/portfolio.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { uploadMultiple } = require('../middleware/upload.middleware');

router.get('/', getAllPortfolio);
router.get('/:id', getPortfolioItem);
router.post('/', protect, authorize('admin', 'organizer'), uploadMultiple, createPortfolioItem);
router.put('/:id', protect, authorize('admin', 'organizer'), updatePortfolioItem);
router.delete('/:id', protect, authorize('admin'), deletePortfolioItem);

module.exports = router;
