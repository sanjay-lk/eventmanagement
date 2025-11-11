const mongoose = require('mongoose');
const User = require('../models/User.model');
const Service = require('../models/Service.model');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing data
    await User.deleteMany();
    await Service.deleteMany();
    console.log('🗑️  Existing data cleared');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@premierevents.com',
      phone: '9876543210',
      password: process.env.ADMIN_PASSWORD || 'Admin@123456',
      role: 'admin',
      isVerified: true
    });
    console.log('✅ Admin user created');

    // Seed services
    const services = [
      {
        category: 'weddings',
        title: 'Wedding Services',
        description: 'Complete wedding planning and management',
        packages: [
          { name: 'Bronze', price: 250000, features: ['Event coordination', 'Basic decoration', 'Photography'], isPopular: false },
          { name: 'Silver', price: 500000, features: ['Everything in Bronze', 'Advanced decoration', 'Videography'], isPopular: true },
          { name: 'Gold', price: 1000000, features: ['Everything in Silver', 'Luxury theme', 'VIP services'], isPopular: false },
          { name: 'Platinum', price: 2000000, features: ['Everything in Gold', 'Destination planning', 'Celebrity artists'], isPopular: false }
        ],
        addons: [
          { name: 'Valet parking', price: 15000 },
          { name: 'Live food counters', price: 25000 }
        ],
        isActive: true
      },
      {
        category: 'sports',
        title: 'Sports Events & Tournaments',
        description: 'Professional sports event management',
        packages: [
          { name: 'Bronze', price: 75000, features: ['Event planning', 'Registration desk', 'Scoring system'], isPopular: false },
          { name: 'Silver', price: 150000, features: ['Everything in Bronze', 'Live scoreboard', 'Photography'], isPopular: true },
          { name: 'Gold', price: 350000, features: ['Everything in Silver', 'Live streaming', 'VIP lounge'], isPopular: false },
          { name: 'Platinum', price: 700000, features: ['Everything in Gold', 'Broadcast production', 'International equipment'], isPopular: false }
        ],
        addons: [
          { name: 'Drone coverage', price: 15000 },
          { name: 'Food court', price: 50000 }
        ],
        isActive: true
      },
      {
        category: 'birthdays',
        title: 'Birthday Parties',
        description: 'Memorable birthday celebrations',
        packages: [
          { name: 'Bronze', price: 25000, features: ['Theme setup', 'Balloon decoration', 'Music system'], isPopular: false },
          { name: 'Silver', price: 50000, features: ['Everything in Bronze', 'Professional host', 'DJ'], isPopular: true },
          { name: 'Gold', price: 100000, features: ['Everything in Silver', 'Character appearances', 'Live entertainment'], isPopular: false },
          { name: 'Platinum', price: 200000, features: ['Everything in Gold', 'Celebrity artist', 'Red carpet'], isPopular: false }
        ],
        isActive: true
      },
      {
        category: 'corporate',
        title: 'Corporate Events',
        description: 'Professional corporate event management',
        packages: [
          { name: 'Bronze', price: 100000, features: ['Venue sourcing', 'AV equipment', 'Registration desk'], isPopular: false },
          { name: 'Silver', price: 250000, features: ['Everything in Bronze', 'LED screens', 'Live streaming'], isPopular: true },
          { name: 'Gold', price: 500000, features: ['Everything in Silver', 'Celebrity speaker', 'VIP hospitality'], isPopular: false },
          { name: 'Platinum', price: 1000000, features: ['Everything in Gold', 'Multi-city coordination', 'AR/VR experiences'], isPopular: false }
        ],
        isActive: true
      },
      {
        category: 'cultural',
        title: 'Cultural & Religious Ceremonies',
        description: 'Traditional ceremony organization',
        packages: [
          { name: 'Bronze', price: 50000, features: ['Traditional decoration', 'Priest coordination', 'Sound system'], isPopular: false },
          { name: 'Silver', price: 125000, features: ['Everything in Bronze', 'Photography', 'Catering management'], isPopular: true },
          { name: 'Gold', price: 250000, features: ['Everything in Silver', 'Multi-day coordination', 'Live streaming'], isPopular: false },
          { name: 'Platinum', price: 500000, features: ['Everything in Gold', 'Destination ceremony', 'Cultural exhibition'], isPopular: false }
        ],
        isActive: true
      },
      {
        category: 'concerts',
        title: 'Music & Concerts',
        description: 'Large-scale event production',
        packages: [
          { name: 'Bronze', price: 200000, features: ['Stage setup', 'Sound system', 'Artist hospitality'], isPopular: false },
          { name: 'Silver', price: 500000, features: ['Everything in Bronze', 'LED screens', 'VIP lounge'], isPopular: true },
          { name: 'Gold', price: 1200000, features: ['Everything in Silver', 'Celebrity booking', 'Live broadcast'], isPopular: false },
          { name: 'Platinum', price: 2500000, features: ['Everything in Gold', 'International artists', 'Multi-day festival'], isPopular: false }
        ],
        isActive: true
      }
    ];

    await Service.insertMany(services);
    console.log('✅ Services seeded');

    console.log('\n✨ Database seeded successfully!');
    console.log('\n📧 Admin Credentials:');
    console.log(`Email: ${admin.email}`);
    console.log(`Password: Admin@123456`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
