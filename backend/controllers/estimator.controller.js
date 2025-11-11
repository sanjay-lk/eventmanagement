const { calculateEstimate, getRecommendedPackage, comparePackages } = require('../utils/estimator.util');

// @desc    Calculate event cost estimate
// @route   POST /api/estimator/calculate
// @access  Public
exports.calculateEventCost = async (req, res) => {
  try {
    const estimate = calculateEstimate(req.body);
    const recommendedPackage = getRecommendedPackage(estimate.total);

    res.status(200).json({
      success: true,
      estimate: {
        ...estimate,
        recommendedPackage
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error calculating estimate'
    });
  }
};

// @desc    Compare packages
// @route   POST /api/estimator/compare
// @access  Public
exports.compareEventPackages = async (req, res) => {
  try {
    const { eventType, guests } = req.body;
    
    if (!eventType || !guests) {
      return res.status(400).json({
        success: false,
        error: 'Event type and guest count are required'
      });
    }

    const packages = comparePackages(eventType, guests);

    res.status(200).json({
      success: true,
      packages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error comparing packages'
    });
  }
};

module.exports = exports;
