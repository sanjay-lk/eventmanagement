const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send email function
exports.sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: options.email,
      subject: options.subject,
      html: options.html || options.message
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email send error:', error);
    throw new Error('Email could not be sent');
  }
};

// Send booking confirmation email
exports.sendBookingConfirmation = async (booking) => {
  const message = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #D4AF37;">Booking Confirmation - Premier Events</h2>
      <p>Dear ${booking.customerName},</p>
      <p>Thank you for choosing Premier Events! Your booking has been received.</p>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Booking Details:</h3>
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Event Type:</strong> ${booking.eventType}</p>
        <p><strong>Event Date:</strong> ${new Date(booking.eventDate).toLocaleDateString()}</p>
        <p><strong>Guests:</strong> ${booking.guests}</p>
        <p><strong>Estimated Budget:</strong> ₹${booking.estimatedBudget.toLocaleString()}</p>
        <p><strong>Status:</strong> ${booking.status}</p>
      </div>
      
      <p>Our team will review your request and get back to you within 24 hours.</p>
      
      <p>For any queries, contact us:</p>
      <p>📞 +91 98765 43210<br>
      📧 info@premierevents.com</p>
      
      <p>Best regards,<br>
      <strong>Premier Events Team</strong></p>
    </div>
  `;

  await this.sendEmail({
    email: booking.customerEmail,
    subject: `Booking Confirmation - ${booking.bookingId}`,
    html: message
  });
};

// Send booking status update email
exports.sendBookingStatusUpdate = async (booking, oldStatus, newStatus) => {
  let statusMessage = '';
  
  switch(newStatus) {
    case 'accepted':
      statusMessage = 'We are pleased to inform you that your booking has been accepted!';
      break;
    case 'confirmed':
      statusMessage = 'Your booking has been confirmed! We look forward to creating a memorable event for you.';
      break;
    case 'rejected':
      statusMessage = 'Unfortunately, we are unable to proceed with your booking at this time.';
      break;
    case 'completed':
      statusMessage = 'Thank you for choosing Premier Events! We hope you had a wonderful experience.';
      break;
    default:
      statusMessage = `Your booking status has been updated to: ${newStatus}`;
  }

  const message = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #D4AF37;">Booking Status Update - Premier Events</h2>
      <p>Dear ${booking.customerName},</p>
      <p>${statusMessage}</p>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Booking Details:</h3>
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Event Type:</strong> ${booking.eventType}</p>
        <p><strong>Event Date:</strong> ${new Date(booking.eventDate).toLocaleDateString()}</p>
        <p><strong>Previous Status:</strong> ${oldStatus}</p>
        <p><strong>Current Status:</strong> ${newStatus}</p>
      </div>
      
      ${booking.adminNotes ? `<p><strong>Admin Notes:</strong> ${booking.adminNotes}</p>` : ''}
      
      <p>For any queries, contact us:</p>
      <p>📞 +91 98765 43210<br>
      📧 info@premierevents.com</p>
      
      <p>Best regards,<br>
      <strong>Premier Events Team</strong></p>
    </div>
  `;

  await this.sendEmail({
    email: booking.customerEmail,
    subject: `Booking Status Update - ${booking.bookingId}`,
    html: message
  });
};

// Send welcome email
exports.sendWelcomeEmail = async (user) => {
  const message = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #D4AF37;">Welcome to Premier Events!</h2>
      <p>Dear ${user.name},</p>
      <p>Thank you for registering with Premier Events. We're excited to help you create unforgettable moments!</p>
      
      <p>With your account, you can:</p>
      <ul>
        <li>Book event planning services</li>
        <li>Track your bookings</li>
        <li>Get instant budget estimates</li>
        <li>Access exclusive packages</li>
      </ul>
      
      <p>Get started by exploring our services at <a href="${process.env.FRONTEND_URL}">premierevents.com</a></p>
      
      <p>Best regards,<br>
      <strong>Premier Events Team</strong></p>
    </div>
  `;

  await this.sendEmail({
    email: user.email,
    subject: 'Welcome to Premier Events!',
    html: message
  });
};

module.exports = exports;
