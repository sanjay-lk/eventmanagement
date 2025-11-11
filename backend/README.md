# 🎉 Premier Events Backend API

Complete backend API for the event management platform with authentication, booking system, cost estimator, and admin dashboard.

## 🚀 Features

- ✅ JWT-based authentication
- ✅ Role-based authorization (User, Admin, Organizer)
- ✅ Complete booking management system
- ✅ Event cost estimator
- ✅ Portfolio/Gallery management with Cloudinary
- ✅ Email notifications
- ✅ Admin dashboard with statistics
- ✅ RESTful API architecture

## 📋 Tech Stack

- **Node.js** & **Express** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image storage
- **Nodemailer** - Email service
- **Multer** - File upload

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your@gmail.com
EMAIL_PASSWORD=your_app_password
FRONTEND_URL=http://localhost:3001
```

### 3. Start MongoDB

Make sure MongoDB is running locally or use MongoDB Atlas.

### 4. Seed Database

```bash
npm run seed
```

This creates admin user and sample services.

**Admin Credentials:**
- Email: `admin@premierevents.com`
- Password: `Admin@123456`

### 5. Start Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs on: `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── config/
│   └── seed.js           # Database seeder
├── controllers/
│   ├── auth.controller.js
│   ├── booking.controller.js
│   ├── service.controller.js
│   ├── portfolio.controller.js
│   ├── estimator.controller.js
│   └── admin.controller.js
├── middleware/
│   ├── auth.middleware.js
│   ├── validator.middleware.js
│   └── upload.middleware.js
├── models/
│   ├── User.model.js
│   ├── Service.model.js
│   ├── Portfolio.model.js
│   ├── Booking.model.js
│   └── Testimonial.model.js
├── routes/
│   ├── auth.routes.js
│   ├── booking.routes.js
│   ├── service.routes.js
│   ├── portfolio.routes.js
│   ├── estimator.routes.js
│   └── admin.routes.js
├── utils/
│   ├── jwt.util.js
│   ├── email.util.js
│   ├── cloudinary.util.js
│   └── estimator.util.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 🔐 API Endpoints

### Authentication

```http
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
GET    /api/auth/me            # Get current user
PUT    /api/auth/profile       # Update profile
PUT    /api/auth/password      # Change password
POST   /api/auth/logout        # Logout
```

### Services

```http
GET    /api/services           # Get all services
GET    /api/services/:category # Get service by category
POST   /api/services           # Create service (Admin)
PUT    /api/services/:id       # Update service (Admin)
DELETE /api/services/:id       # Delete service (Admin)
```

### Bookings

```http
POST   /api/bookings                    # Create booking
GET    /api/bookings                    # Get all bookings (Admin)
GET    /api/bookings/my-bookings        # Get user's bookings
GET    /api/bookings/:id                # Get single booking
PUT    /api/bookings/:id/status         # Update status (Admin)
PUT    /api/bookings/:id/assign         # Assign to organizer (Admin)
PUT    /api/bookings/:id                # Update booking (Admin)
DELETE /api/bookings/:id                # Delete booking (Admin)
```

### Portfolio

```http
GET    /api/portfolio          # Get all portfolio items
GET    /api/portfolio/:id      # Get single item
POST   /api/portfolio          # Create item (Admin)
PUT    /api/portfolio/:id      # Update item (Admin)
DELETE /api/portfolio/:id      # Delete item (Admin)
```

### Estimator

```http
POST   /api/estimator/calculate # Calculate event cost
POST   /api/estimator/compare   # Compare packages
```

### Admin

```http
GET    /api/admin/stats        # Dashboard statistics
GET    /api/admin/users        # Get all users
PUT    /api/admin/users/:id/role # Update user role
DELETE /api/admin/users/:id    # Delete user
```

## 📝 Example Requests

### Register User

```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}
```

### Create Booking

```json
POST /api/bookings
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "9876543210",
  "eventType": "weddings",
  "eventDate": "2025-06-15",
  "venue": "Hotel Grand",
  "guests": 300,
  "selectedPackage": "Gold",
  "estimatedBudget": 875000,
  "specialRequests": "Need vegetarian menu"
}
```

### Calculate Estimate

```json
POST /api/estimator/calculate
{
  "eventType": "weddings",
  "guests": 300,
  "venue": "help",
  "decorationIntensity": "premium",
  "entertainment": ["DJ", "Live band"],
  "photography": ["Photography", "Videography"]
}
```

## 🔒 Authentication

Protected routes require Bearer token in Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

## 👥 User Roles

- **user** - Can create bookings, view own bookings
- **organizer** - Can manage assigned bookings
- **admin** - Full access to all features

## 📧 Email Notifications

Emails sent for:
- Welcome (registration)
- Booking confirmation
- Status updates

## 🖼️ File Upload

Portfolio images uploaded to Cloudinary.
Max file size: 10MB

## 🚀 Deployment

### Render / Railway

1. Create new Web Service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Environment Variables

Set all `.env` variables in deployment platform.

## 📊 Database Schema

See model files for complete schema definitions:
- **User** - Authentication and profiles
- **Service** - Event categories and packages
- **Booking** - Event bookings with full details
- **Portfolio** - Past event gallery
- **Testimonial** - Client reviews

## 🤝 Support

For issues or questions:
- Email: info@premierevents.com
- Phone: +91 98765 43210

---

Built with ❤️ for Premier Events
