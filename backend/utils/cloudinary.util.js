const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Upload image to Cloudinary
exports.uploadImage = async (fileBuffer, folder = 'event-management') => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: 'auto',
        transformation: [
          { width: 1200, height: 800, crop: 'limit' },
          { quality: 'auto' },
          { fetch_format: 'auto' }
        ]
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            url: result.secure_url,
            publicId: result.public_id
          });
        }
      }
    ).end(fileBuffer);
  });
};

// Upload multiple images
exports.uploadMultipleImages = async (files, folder = 'event-management') => {
  const uploadPromises = files.map(file => this.uploadImage(file.buffer, folder));
  return Promise.all(uploadPromises);
};

// Delete image from Cloudinary
exports.deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    throw new Error('Failed to delete image from Cloudinary');
  }
};

// Delete multiple images
exports.deleteMultipleImages = async (publicIds) => {
  const deletePromises = publicIds.map(publicId => this.deleteImage(publicId));
  return Promise.all(deletePromises);
};

module.exports = exports;
