const { body, validationResult } = require('express-validator');

// Validation middleware to check for errors
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// Registration validation rules
exports.registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/).withMessage('Please provide a valid 10-digit phone number'),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

// Login validation rules
exports.loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Booking validation rules
exports.bookingValidation = [
  body('customerName')
    .trim()
    .notEmpty().withMessage('Customer name is required'),
  
  body('customerEmail')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  
  body('customerPhone')
    .trim()
    .notEmpty().withMessage('Phone number is required'),
  
  body('eventType')
    .notEmpty().withMessage('Event type is required')
    .isIn(['weddings', 'sports', 'birthdays', 'corporate', 'cultural', 'concerts', 'other'])
    .withMessage('Invalid event type'),
  
  body('eventDate')
    .notEmpty().withMessage('Event date is required')
    .isISO8601().withMessage('Invalid date format'),
  
  body('guests')
    .notEmpty().withMessage('Number of guests is required')
    .isInt({ min: 1 }).withMessage('Guests must be at least 1'),
  
  body('estimatedBudget')
    .notEmpty().withMessage('Estimated budget is required')
    .isNumeric().withMessage('Budget must be a number')
];
