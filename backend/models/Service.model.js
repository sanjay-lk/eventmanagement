const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum']
  },
  price: {
    type: Number,
    required: true
  },
  features: [{
    type: String
  }],
  isPopular: {
    type: Boolean,
    default: false
  }
});

const serviceSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['weddings', 'sports', 'birthdays', 'corporate', 'cultural', 'concerts'],
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String
  },
  images: [{
    url: String,
    publicId: String
  }],
  packages: [packageSchema],
  addons: [{
    name: String,
    price: Number
  }],
  minGuests: {
    type: Number,
    default: 0
  },
  maxGuests: {
    type: Number,
    default: 10000
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
