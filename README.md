# 🎉 Premier Events - Professional Event Management Website

A modern, fully-featured event management website built with React, Vite, TailwindCSS, and Framer Motion.

## ✨ Features

### Core Features
- **6 Service Categories**: Weddings, Sports Events, Birthday Parties, Corporate Events, Cultural Ceremonies, Music/Concerts
- **Interactive Event Planner Tool**: Step-by-step budget calculator with real-time estimates
- **Portfolio Gallery**: Filterable image gallery with lightbox view
- **Client Testimonials**: Comprehensive reviews with filtering
- **Package Comparison**: Bronze, Silver, Gold, and Platinum packages for each service
- **Contact Forms**: Multiple ways to get in touch (Phone, WhatsApp, Email)
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### Technical Features
- Modern React with Hooks
- React Router for navigation
- Framer Motion for animations
- TailwindCSS for styling
- Lucide React icons
- Mobile-first responsive design
- SEO-friendly structure
- Fast performance with Vite

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd event-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
event-website/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── ServiceDetail.jsx
│   │   ├── Portfolio.jsx
│   │   ├── EventPlanner.jsx
│   │   ├── About.jsx
│   │   ├── Testimonials.jsx
│   │   └── Contact.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary Gold**: #D4AF37
- **Secondary Purple**: #6B46C1
- **Navy**: #1A2238
- **Rose Gold**: #B76E79
- **Champagne**: #F7E7CE

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

## 📄 Pages

1. **Home** (`/`) - Hero section, services overview, testimonials, CTA
2. **Services** (`/services`) - All service categories with details
3. **Service Detail** (`/services/:serviceId`) - Detailed package breakdowns
4. **Portfolio** (`/portfolio`) - Filterable gallery of past events
5. **Event Planner** (`/planner`) - Interactive budget calculator (7 steps)
6. **About** (`/about`) - Company story, team, values, timeline
7. **Testimonials** (`/testimonials`) - Client reviews with filtering
8. **Contact** (`/contact`) - Contact form and information

## 🛠️ Customization

### Update Contact Information

Edit contact details in:
- `src/components/Footer.jsx`
- `src/components/Navbar.jsx`
- `src/pages/Contact.jsx`

### Modify Service Packages

Edit package details in:
- `src/pages/ServiceDetail.jsx`

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
  },
  // ... other colors
}
```

### Update Images

Replace image URLs in page components with your own:
- Use Unsplash, Pexels, or your own images
- Recommended: Use a CDN or `/public` folder for production

## 🔧 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **React Router 6** - Routing
- **TailwindCSS 3** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
- Large: > 1440px

## 🎯 Event Planner Tool

The interactive budget calculator includes:
1. Event Basics (type, date, budget)
2. Venue & Capacity
3. Decoration & Theme
4. Catering & Menu
5. Entertainment & Add-ons
6. Budget Estimate (with breakdown)
7. Save Quote (contact form)

## 📞 Contact Integration

### WhatsApp
Update WhatsApp number in components:
```javascript
href="https://wa.me/919876543210"
```

### Email
Update email addresses throughout the site

### Phone
Update phone numbers in Navbar and Footer

## 🌟 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Online payment gateway
- [ ] Real-time availability calendar
- [ ] Email automation
- [ ] CRM integration
- [ ] Blog section
- [ ] Multi-language support
- [ ] Dark mode

## 📄 License

This project is proprietary and confidential.

## 🤝 Support

For questions or support, contact:
- Email: info@premierevents.com
- Phone: +91 98765 43210
- Website: www.premierevents.com

---

Built with ❤️ by Premier Events Team
