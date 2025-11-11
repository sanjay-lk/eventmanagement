const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Customer Details
  customerName: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  // Event Details
  eventType: {
    type: String,
    required: true,
    enum: ['weddings', 'sports', 'birthdays', 'corporate', 'cultural', 'concerts', 'other']
  },
  eventDate: {
    type: Date,
    required: true
  },
  eventTime: {
    type: String
  },
  venue: {
    type: String
  },
  venueType: {
    type: String,
    enum: ['indoor', 'outdoor', 'both']
  },
  guests: {
    type: Number,
    required: true
  },
  // Package Selection
  selectedPackage: {
    type: String,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Custom']
  },
  selectedAddons: [{
    name: String,
    price: Number
  }],
  // Customization
  decoration: {
    style: String,
    intensity: String
  },
  catering: {
    meals: [String],
    cuisine: [String],
    serviceStyle: String
  },
  entertainment: [String],
  photography: [String],
  additionalServices: [String],
  // Budget
  estimatedBudget: {
    type: Number,
    required: true
  },
  finalQuote: {
    type: Number
  },
  advancePayment: {
    type: Number,
    default: 0
  },
  // Status
  status: {
    type: String,
    enum: ['pending', 'reviewing', 'accepted', 'rejected', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  // Communication
  specialRequests: {
    type: String
  },
  adminNotes: {
    type: String
  },
  // Assignment
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Timestamps
  statusHistory: [{
    status: String,
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    changedAt: {
      type: Date,
      default: Date.now
    },
    notes: String
  }]
}, {
  timestamps: true
});

// Generate booking ID before saving
bookingSchema.pre('save', async function(next) {
  if (!this.bookingId) {
    const count = await mongoose.model('Booking').countDocuments();
    this.bookingId = `BK${Date.now()}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

// Index for better query performance
bookingSchema.index({ status: 1, eventDate: 1, createdAt: -1 });
bookingSchema.index({ user: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
