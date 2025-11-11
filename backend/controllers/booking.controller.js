const Booking = require('../models/Booking.model');
const { sendBookingConfirmation, sendBookingStatusUpdate } = require('../utils/email.util');
const { calculateEstimate } = require('../utils/estimator.util');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private/Public
exports.createBooking = async (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      user: req.user ? req.user.id : null
    };

    // Calculate estimated budget if not provided
    if (!bookingData.estimatedBudget) {
      const estimate = calculateEstimate(bookingData);
      bookingData.estimatedBudget = estimate.total;
    }

    const booking = await Booking.create(bookingData);

    // Send confirmation email
    sendBookingConfirmation(booking).catch(err => 
      console.error('Confirmation email error:', err)
    );

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error creating booking'
    });
  }
};

// @desc    Get all bookings (with filters)
// @route   GET /api/bookings
// @access  Private (Admin/Organizer)
exports.getAllBookings = async (req, res) => {
  try {
    const { status, eventType, startDate, endDate, priority } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (eventType) filter.eventType = eventType;
    if (priority) filter.priority = priority;
    if (startDate || endDate) {
      filter.eventDate = {};
      if (startDate) filter.eventDate.$gte = new Date(startDate);
      if (endDate) filter.eventDate.$lte = new Date(endDate);
    }

    const bookings = await Booking.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching bookings'
    });
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching bookings'
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('assignedTo', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    // Check if user owns this booking (unless admin)
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this booking'
      });
    }

    res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching booking'
    });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private (Admin/Organizer)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    const oldStatus = booking.status;

    // Update status
    booking.status = status;
    if (adminNotes) booking.adminNotes = adminNotes;

    // Add to status history
    booking.statusHistory.push({
      status,
      changedBy: req.user.id,
      notes: adminNotes
    });

    await booking.save();

    // Send email notification
    sendBookingStatusUpdate(booking, oldStatus, status).catch(err =>
      console.error('Status update email error:', err)
    );

    res.status(200).json({
      success: true,
      message: 'Booking status updated successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error updating booking status'
    });
  }
};

// @desc    Update booking details
// @route   PUT /api/bookings/:id
// @access  Private (Admin/Organizer)
exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error updating booking'
    });
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private (Admin)
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error deleting booking'
    });
  }
};

// @desc    Assign booking to organizer
// @route   PUT /api/bookings/:id/assign
// @access  Private (Admin)
exports.assignBooking = async (req, res) => {
  try {
    const { organizerId } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { assignedTo: organizerId },
      { new: true }
    ).populate('assignedTo', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking assigned successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error assigning booking'
    });
  }
};

module.exports = exports;
