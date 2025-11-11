const express = require('express');
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getUserBookings,
  getBooking,
  updateBookingStatus,
  updateBooking,
  deleteBooking,
  assignBooking
} = require('../controllers/booking.controller');
const { protect, authorize, optionalAuth } = require('../middleware/auth.middleware');
const { bookingValidation, validate } = require('../middleware/validator.middleware');

router.post('/', optionalAuth, bookingValidation, validate, createBooking);
router.get('/', protect, authorize('admin', 'organizer'), getAllBookings);
router.get('/my-bookings', protect, getUserBookings);
router.get('/:id', protect, getBooking);
router.put('/:id/status', protect, authorize('admin', 'organizer'), updateBookingStatus);
router.put('/:id/assign', protect, authorize('admin'), assignBooking);
router.put('/:id', protect, authorize('admin', 'organizer'), updateBooking);
router.delete('/:id', protect, authorize('admin'), deleteBooking);

module.exports = router;
