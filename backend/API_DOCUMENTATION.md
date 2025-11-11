# 📚 Premier Events API Documentation

Complete API reference for the event management platform.

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "createdAt": "2025-01-15T10:00:00.000Z"
  }
}
```

### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user"
  }
}
```

---

## 🎯 Services Endpoints

### Get All Services
```http
GET /api/services
```

**Response (200):**
```json
{
  "success": true,
  "count": 6,
  "services": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "category": "weddings",
      "title": "Wedding Services",
      "description": "Complete wedding planning",
      "packages": [
        {
          "name": "Bronze",
          "price": 250000,
          "features": ["Event coordination", "Basic decoration"],
          "isPopular": false
        }
      ],
      "addons": [
        { "name": "Valet parking", "price": 15000 }
      ]
    }
  ]
}
```

### Get Service by Category
```http
GET /api/services/:category
```

**Example:** `GET /api/services/weddings`

---

## 📅 Booking Endpoints

### Create Booking
```http
POST /api/bookings
Authorization: Bearer <token> (optional)
```

**Request Body:**
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "9876543210",
  "eventType": "weddings",
  "eventDate": "2025-06-15",
  "eventTime": "18:00",
  "venue": "Hotel Grand Palace",
  "venueType": "indoor",
  "guests": 300,
  "selectedPackage": "Gold",
  "decoration": {
    "style": "Traditional Indian",
    "intensity": "premium"
  },
  "catering": {
    "meals": ["Lunch", "Dinner"],
    "cuisine": ["North Indian", "Continental"],
    "serviceStyle": "Buffet"
  },
  "entertainment": ["DJ", "Live band"],
  "photography": ["Photography", "Videography", "Drone coverage"],
  "additionalServices": ["Valet parking", "Return gifts"],
  "estimatedBudget": 875000,
  "specialRequests": "Prefer vegetarian menu"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439012",
    "bookingId": "BK17056234560001",
    "customerName": "John Doe",
    "eventType": "weddings",
    "eventDate": "2025-06-15T00:00:00.000Z",
    "guests": 300,
    "estimatedBudget": 875000,
    "status": "pending",
    "createdAt": "2025-01-15T10:00:00.000Z"
  }
}
```

### Get All Bookings (Admin)
```http
GET /api/bookings?status=pending&eventType=weddings
Authorization: Bearer <admin_token>
```

**Query Parameters:**
- `status` - Filter by status (pending, confirmed, completed, etc.)
- `eventType` - Filter by event type
- `priority` - Filter by priority
- `startDate` - Filter by start date
- `endDate` - Filter by end date

### Get My Bookings
```http
GET /api/bookings/my-bookings
Authorization: Bearer <token>
```

### Get Single Booking
```http
GET /api/bookings/:id
Authorization: Bearer <token>
```

### Update Booking Status (Admin)
```http
PUT /api/bookings/:id/status
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "status": "confirmed",
  "adminNotes": "All requirements confirmed. Payment pending."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking status updated successfully",
  "booking": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "confirmed",
    "adminNotes": "All requirements confirmed"
  }
}
```

### Assign Booking (Admin)
```http
PUT /api/bookings/:id/assign
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "organizerId": "507f1f77bcf86cd799439013"
}
```

---

## 🖼️ Portfolio Endpoints

### Get All Portfolio Items
```http
GET /api/portfolio?category=weddings&featured=true
```

**Query Parameters:**
- `category` - Filter by event type
- `featured` - Show only featured items

**Response (200):**
```json
{
  "success": true,
  "count": 12,
  "portfolio": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "title": "Mehra-Singh Wedding",
      "category": "weddings",
      "description": "Luxury palace wedding",
      "eventDate": "2024-12-15T00:00:00.000Z",
      "location": "Mumbai",
      "guests": "500+ guests",
      "images": [
        {
          "url": "https://res.cloudinary.com/...",
          "publicId": "portfolio/image1"
        }
      ],
      "isFeatured": true
    }
  ]
}
```

### Create Portfolio Item (Admin)
```http
POST /api/portfolio
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `title` - Event title
- `category` - Event category
- `description` - Event description
- `eventDate` - Event date
- `location` - Event location
- `guests` - Guest count
- `files` - Multiple image files

---

## 💰 Estimator Endpoints

### Calculate Event Cost
```http
POST /api/estimator/calculate
```

**Request Body:**
```json
{
  "eventType": "weddings",
  "guests": 300,
  "venue": "help",
  "decorationIntensity": "premium",
  "entertainment": ["DJ", "Live band"],
  "photography": ["Photography", "Videography"],
  "meals": ["Lunch", "Dinner"],
  "additional": ["Valet parking"]
}
```

**Response (200):**
```json
{
  "success": true,
  "estimate": {
    "total": 1250000,
    "breakdown": {
      "baseCost": 300000,
      "catering": 450000,
      "venue": 100000,
      "decoration": 300000,
      "entertainment": 100000,
      "photography": 60000,
      "meals": 180000,
      "additionalServices": 25000,
      "logistics": 125000
    },
    "variance": 0.1,
    "minEstimate": 1125000,
    "maxEstimate": 1375000,
    "recommendedPackage": "Gold"
  }
}
```

### Compare Packages
```http
POST /api/estimator/compare
```

**Request Body:**
```json
{
  "eventType": "weddings",
  "guests": 300
}
```

**Response (200):**
```json
{
  "success": true,
  "packages": {
    "bronze": {
      "name": "Bronze",
      "price": 750000,
      "features": "Basic services"
    },
    "silver": {
      "name": "Silver",
      "price": 1000000,
      "features": "Standard services + extras"
    },
    "gold": {
      "name": "Gold",
      "price": 1250000,
      "features": "Premium services + VIP treatment"
    },
    "platinum": {
      "name": "Platinum",
      "price": 1875000,
      "features": "Luxury services + full customization"
    }
  }
}
```

---

## 📊 Admin Endpoints

### Get Dashboard Stats
```http
GET /api/admin/stats
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalBookings": 156,
    "pendingBookings": 12,
    "confirmedBookings": 45,
    "completedBookings": 89,
    "upcomingEvents": 34,
    "totalUsers": 234,
    "portfolioCount": 67,
    "totalRevenue": 45000000,
    "bookingsByType": [
      { "_id": "weddings", "count": 78 },
      { "_id": "corporate", "count": 34 }
    ],
    "monthlyTrend": [
      { "_id": "2024-12", "count": 15 },
      { "_id": "2025-01", "count": 18 }
    ]
  }
}
```

### Get All Users
```http
GET /api/admin/users
Authorization: Bearer <admin_token>
```

### Update User Role
```http
PUT /api/admin/users/:id/role
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "role": "organizer"
}
```

---

## 🚫 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Not authorized to access this route. Please login."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "User role 'user' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## 🔑 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## 🎭 User Roles

- **user** - Regular customer (can create bookings, view own data)
- **organizer** - Event organizer (can manage assigned bookings)
- **admin** - Administrator (full access to all features)

---

## 📝 Booking Status Flow

```
pending → reviewing → accepted → confirmed → in-progress → completed
         ↓
      rejected
         ↓
     cancelled
```

---

## 🔒 Authentication

All protected endpoints require JWT token in the Authorization header:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token is returned on successful login/registration and valid for 7 days.

---

Built with ❤️ for Premier Events
