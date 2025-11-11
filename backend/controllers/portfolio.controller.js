const Portfolio = require('../models/Portfolio.model');
const { uploadMultipleImages, deleteMultipleImages } = require('../utils/cloudinary.util');

exports.getAllPortfolio = async (req, res) => {
  try {
    const { category, featured } = req.query;
    const filter = { isPublished: true };
    if (category) filter.category = category;
    if (featured) filter.isFeatured = true;

    const portfolio = await Portfolio.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: portfolio.length, portfolio });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getPortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }
    res.status(200).json({ success: true, portfolio: item });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createPortfolioItem = async (req, res) => {
  try {
    const portfolioData = { ...req.body, createdBy: req.user.id };
    
    // Upload images if provided
    if (req.files && req.files.length > 0) {
      const uploadedImages = await uploadMultipleImages(req.files, 'portfolio');
      portfolioData.images = uploadedImages;
    }

    const portfolio = await Portfolio.create(portfolioData);
    res.status(201).json({ success: true, message: 'Portfolio item created', portfolio });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.updatePortfolioItem = async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!portfolio) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }
    res.status(200).json({ success: true, message: 'Portfolio updated', portfolio });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deletePortfolioItem = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }

    // Delete images from cloudinary
    if (portfolio.images && portfolio.images.length > 0) {
      const publicIds = portfolio.images.map(img => img.publicId);
      await deleteMultipleImages(publicIds);
    }

    await portfolio.remove();
    res.status(200).json({ success: true, message: 'Portfolio item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
