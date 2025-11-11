const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  },
  customerName: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String
  },
  customerImage: {
    url: String,
    publicId: String
  },
  eventType: {
    type: String,
    required: true,
    enum: ['weddings', 'sports', 'birthdays', 'corporate', 'cultural', 'concerts']
  },
  eventDate: {
    type: Date,
    required: true
  },
  location: {
    type: String
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    required: true,
    maxlength: 1000
  },
  highlights: [String],
  isPublished: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for published testimonials
testimonialSchema.index({ isPublished: 1, rating: -1, createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
