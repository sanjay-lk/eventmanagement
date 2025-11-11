# 🔗 Backend Integration Guide

## Complete Setup Instructions

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Setup Environment Variables

1. Copy the example file:
```bash
cp .env.example .env
```

2. Edit `backend/.env` with your credentials:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=Premier Events <noreply@premierevents.com>
FRONTEND_URL=http://localhost:3001
ADMIN_EMAIL=admin@premierevents.com
ADMIN_PASSWORD=Admin@123456
```

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB locally and start it
mongod
```

**Option B: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Setup Cloudinary (for images)

1. Go to https://cloudinary.com
2. Sign up for free account
3. Get Cloud Name, API Key, and API Secret from Dashboard
4. Update credentials in `.env`

### Step 5: Setup Email (Gmail)

1. Enable 2-Factor Authentication on Gmail
2. Generate App Password:
   - Go to Google Account > Security
   - 2-Step Verification > App Passwords
   - Generate password for "Mail"
3. Use this password in `EMAIL_PASSWORD`

### Step 6: Seed Database

```bash
cd backend
npm run seed
```

This creates:
- ✅ Admin user
- ✅ All service categories
- ✅ Sample packages

**Admin Credentials:**
- Email: `admin@premierevents.com`
- Password: `Admin@123456`

### Step 7: Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server runs on: `http://localhost:5000`

### Step 8: Setup Frontend Integration

1. Install axios in frontend:
```bash
cd ..  # Go back to root
npm install axios
```

2. Create `.env` in frontend root:
```bash
cp .env.example .env
```

3. The API service is already created at `src/services/api.service.js`

### Step 9: Test the Integration

1. Backend should be running on `http://localhost:5000`
2. Frontend should be running on `http://localhost:3001`
3. Test API health:
```bash
curl http://localhost:5000/api/health
```

---

## 📡 API Usage Examples

### 1. User Registration

```javascript
import { authAPI } from './services/api.service';

const register = async () => {
  try {
    const response = await authAPI.register({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9876543210',
      password: 'password123'
    });
    
    // Save token
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  } catch (error) {
    console.error('Registration error:', error.response?.data);
  }
};
```

### 2. User Login

```javascript
import { authAPI } from './services/api.service';

const login = async () => {
  try {
    const response = await authAPI.login({
      email: 'john@example.com',
      password: 'password123'
    });
    
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  } catch (error) {
    console.error('Login error:', error.response?.data);
  }
};
```

### 3. Create Booking

```javascript
import { bookingsAPI } from './services/api.service';

const createBooking = async (bookingData) => {
  try {
    const response = await bookingsAPI.create({
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      customerPhone: '9876543210',
      eventType: 'weddings',
      eventDate: '2025-06-15',
      venue: 'Hotel Grand',
      guests: 300,
      selectedPackage: 'Gold',
      estimatedBudget: 875000,
      specialRequests: 'Vegetarian menu preferred'
    });
    
    console.log('Booking created:', response.data);
  } catch (error) {
    console.error('Booking error:', error.response?.data);
  }
};
```

### 4. Calculate Event Estimate

```javascript
import { estimatorAPI } from './services/api.service';

const calculateCost = async (eventData) => {
  try {
    const response = await estimatorAPI.calculate({
      eventType: 'weddings',
      guests: 300,
      venue: 'help',
      decorationIntensity: 'premium',
      entertainment: ['DJ', 'Live band'],
      photography: ['Photography', 'Videography']
    });
    
    console.log('Estimate:', response.data.estimate);
  } catch (error) {
    console.error('Calculation error:', error.response?.data);
  }
};
```

### 5. Fetch Services

```javascript
import { servicesAPI } from './services/api.service';

const getServices = async () => {
  try {
    const response = await servicesAPI.getAll();
    console.log('Services:', response.data.services);
  } catch (error) {
    console.error('Error:', error.response?.data);
  }
};
```

### 6. Get User's Bookings

```javascript
import { bookingsAPI } from './services/api.service';

const getMyBookings = async () => {
  try {
    const response = await bookingsAPI.getMyBookings();
    console.log('My bookings:', response.data.bookings);
  } catch (error) {
    console.error('Error:', error.response?.data);
  }
};
```

---

## 🔐 Authentication Flow

1. User registers/logs in
2. Backend returns JWT token
3. Store token in localStorage
4. Include token in all API requests
5. Token auto-added by axios interceptor

---

## 📁 File Structure

```
event-website/
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.service.js  ← API Integration
│   │   ├── pages/
│   │   ├── components/
│   │   └── ...
│   ├── .env                    ← Frontend env vars
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── config/
│   ├── .env                    ← Backend env vars
│   ├── server.js
│   └── package.json
│
└── BACKEND_INTEGRATION_GUIDE.md (this file)
```

---

## ✅ Testing Checklist

- [ ] MongoDB connected successfully
- [ ] Backend server running on port 5000
- [ ] Database seeded with admin and services
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can create booking
- [ ] Can calculate event estimate
- [ ] Can fetch services
- [ ] Email notifications working
- [ ] Image upload working (if using Cloudinary)

---

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Push code to GitHub
2. Create new Web Service
3. Connect repository
4. Set environment variables
5. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Update `VITE_API_URL` to production backend URL
2. Build and deploy frontend

---

## 🆘 Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running
- Verify connection string
- Check network access (for Atlas)

### Email Not Sending
- Verify Gmail App Password
- Check EMAIL_USER and EMAIL_PASSWORD
- Enable "Less secure app access" if needed

### CORS Error
- Verify FRONTEND_URL in backend `.env`
- Check CORS configuration in `server.js`

### 401 Unauthorized
- Token expired - login again
- Token not sent - check axios interceptor
- Invalid token - clear localStorage

---

## 📞 Support

For issues:
- Check backend logs: `npm run dev`
- Check frontend console
- Verify all environment variables
- Test API with Postman/Insomnia

---

Built with ❤️ for Premier Events
