const express = require('express');
const router = express.Router();
const {
  getAllServices,
  getService,
  createService,
  updateService,
  deleteService
} = require('../controllers/service.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getAllServices);
router.get('/:category', getService);
router.post('/', protect, authorize('admin'), createService);
router.put('/:id', protect, authorize('admin'), updateService);
router.delete('/:id', protect, authorize('admin'), deleteService);

module.exports = router;
