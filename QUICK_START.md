# 🚀 Quick Start Guide - Full Stack Event Management Platform

## ✨ What Was Built

### Frontend (React + Vite + TailwindCSS)
✅ 8 Complete Pages (Home, Services, Portfolio, Event Planner, About, Testimonials, Contact)
✅ Interactive Event Budget Calculator (7 steps)
✅ Responsive Design (Mobile, Tablet, Desktop)
✅ Modern UI with Animations
✅ Service Packages Display

### Backend (Node.js + Express + MongoDB)
✅ Complete REST API with 30+ endpoints
✅ JWT Authentication & Authorization
✅ Role-based Access Control (User, Admin, Organizer)
✅ Booking Management System
✅ Event Cost Estimator API
✅ Portfolio/Gallery Management
✅ Email Notifications (Nodemailer)
✅ File Upload (Cloudinary)
✅ Admin Dashboard APIs

---

## 🏃 Run the Full Stack Application

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Gmail account (for emails)
- Cloudinary account (optional, for images)

### Step 1: Install Dependencies

```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Setup Backend Environment

Create `backend/.env` file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_jwt_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=Premier Events <noreply@premierevents.com>
FRONTEND_URL=http://localhost:3001
ADMIN_EMAIL=admin@premierevents.com
ADMIN_PASSWORD=Admin@123456
```

### Step 3: Setup Frontend Environment

Create `.env` in root:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 4: Start MongoDB

```bash
# If using local MongoDB
mongod

# If using MongoDB Atlas, just update MONGODB_URI in backend/.env
```

### Step 5: Seed Database

```bash
cd backend
npm run seed
cd ..
```

**This creates:**
- ✅ Admin user (admin@premierevents.com / Admin@123456)
- ✅ All 6 service categories with packages
- ✅ Sample data

### Step 6: Start Backend Server

```bash
# Terminal 1
cd backend
npm run dev
```

Backend runs on: `http://localhost:5000`

### Step 7: Start Frontend Server

```bash
# Terminal 2 (open new terminal)
npm run dev
```

Frontend runs on: `http://localhost:3001`

### Step 8: Access the Application

🌐 **Frontend:** http://localhost:3001
🔌 **Backend API:** http://localhost:5000/api
📊 **API Health:** http://localhost:5000/api/health

---

## 🎯 Test the Application

### 1. Test Frontend (No Backend Required)
- ✅ Browse all pages
- ✅ View services
- ✅ Use Event Planner Tool (works offline)
- ✅ View portfolio and testimonials

### 2. Test with Backend

#### Register New User:
1. Go to Contact page (or create login page)
2. Use API:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "password": "password123"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Create Booking:
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "9876543210",
    "eventType": "weddings",
    "eventDate": "2025-06-15",
    "guests": 300,
    "estimatedBudget": 875000
  }'
```

#### Get Services:
```bash
curl http://localhost:5000/api/services
```

#### Calculate Estimate:
```bash
curl -X POST http://localhost:5000/api/estimator/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "weddings",
    "guests": 300,
    "decorationIntensity": "premium"
  }'
```

---

## 📁 Project Structure

```
event-website/
├── frontend (React + Vite)
│   ├── src/
│   │   ├── components/       # Navbar, Footer, etc.
│   │   ├── pages/           # 8 main pages
│   │   ├── services/        # API integration
│   │   │   └── api.service.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
├── backend (Node.js + Express + MongoDB)
│   ├── controllers/         # Business logic
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, validation, upload
│   ├── utils/              # Email, JWT, Cloudinary, Estimator
│   ├── config/
│   │   └── seed.js         # Database seeder
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── docs/                   # Planning documents
├── BACKEND_INTEGRATION_GUIDE.md
├── API_DOCUMENTATION.md
├── QUICK_START.md (this file)
└── README.md
```

---

## 🔑 Default Admin Credentials

**Email:** admin@premierevents.com  
**Password:** Admin@123456

Use these to access admin features via API.

---

## 📡 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:category` - Get service by category

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/my-bookings` - Get user's bookings
- `PUT /api/bookings/:id/status` - Update status (Admin)

### Estimator
- `POST /api/estimator/calculate` - Calculate event cost
- `POST /api/estimator/compare` - Compare packages

### Portfolio
- `GET /api/portfolio` - Get portfolio items
- `POST /api/portfolio` - Create item (Admin)

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Get all users

**Full documentation:** See `API_DOCUMENTATION.md`

---

## 🔧 Optional Setup

### Email Notifications
1. Enable 2-Factor Auth on Gmail
2. Generate App Password
3. Update `EMAIL_USER` and `EMAIL_PASSWORD` in `.env`

### Image Upload (Cloudinary)
1. Create account at cloudinary.com
2. Get credentials from dashboard
3. Update Cloudinary vars in `.env`

### MongoDB Atlas (Cloud Database)
1. Create cluster at mongodb.com/cloud/atlas
2. Get connection string
3. Update `MONGODB_URI` in `.env`

---

## 🐛 Troubleshooting

### Frontend not connecting to backend?
✅ Check VITE_API_URL in frontend `.env`
✅ Ensure backend is running on port 5000
✅ Check browser console for errors

### MongoDB connection error?
✅ Start MongoDB: `mongod`
✅ Check MONGODB_URI in backend `.env`
✅ Verify MongoDB is running: `mongo` or `mongosh`

### CORS error?
✅ Check FRONTEND_URL in backend `.env`
✅ Should be `http://localhost:3001`

### Email not sending?
✅ Verify Gmail App Password
✅ Check EMAIL_USER and EMAIL_PASSWORD
✅ Emails are async, check backend logs

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Set environment variable: `VITE_API_URL=<production-backend-url>`
3. Deploy

### Backend (Render/Railway)
1. Connect GitHub repository
2. Set all environment variables from `.env`
3. Use MongoDB Atlas for database
4. Deploy

---

## 📚 Documentation Files

- `README.md` - Project overview
- `QUICK_START.md` - This file
- `BACKEND_INTEGRATION_GUIDE.md` - Detailed integration guide
- `API_DOCUMENTATION.md` - Complete API reference
- `backend/README.md` - Backend specific docs

---

## ✅ Features Checklist

### Frontend ✅
- [x] Homepage with hero and services
- [x] 6 Service category pages
- [x] Interactive Event Planner (7 steps)
- [x] Portfolio gallery with filtering
- [x] Testimonials page
- [x] Contact page
- [x] About page
- [x] Responsive design
- [x] Modern animations

### Backend ✅
- [x] User authentication (register/login)
- [x] JWT token management
- [x] Role-based authorization
- [x] Booking CRUD operations
- [x] Event cost calculator
- [x] Email notifications
- [x] File upload system
- [x] Admin dashboard APIs
- [x] Input validation
- [x] Error handling

---

## 🎉 You're Ready!

Your full-stack event management platform is now complete and running!

**Frontend:** Beautiful, responsive UI with all features
**Backend:** Complete REST API with authentication and booking system
**Database:** MongoDB with seeded data
**Integration:** Frontend connected to backend via API

**Next Steps:**
1. Customize content and images
2. Update contact information
3. Add real testimonials
4. Configure email settings
5. Deploy to production

---

**Need Help?** Check documentation files or contact support.

Built with ❤️ for Premier Events
