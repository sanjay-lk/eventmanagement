const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['weddings', 'sports', 'birthdays', 'corporate', 'cultural', 'concerts']
  },
  description: {
    type: String,
    required: true
  },
  eventDate: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  guests: {
    type: String
  },
  clientName: {
    type: String
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      required: true
    },
    caption: String
  }],
  videos: [{
    url: String,
    publicId: String,
    thumbnail: String
  }],
  highlights: [String],
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for better search performance
portfolioSchema.index({ category: 1, isFeatured: -1, createdAt: -1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
