import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, X, Play } from 'lucide-react'

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)

  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'weddings', name: 'Weddings' },
    { id: 'sports', name: 'Sports' },
    { id: 'birthdays', name: 'Birthdays' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'cultural', name: 'Cultural' },
    { id: 'concerts', name: 'Concerts' }
  ]

  const portfolio = [
    {
      id: 1,
      category: 'weddings',
      title: 'Mehra-Singh Wedding',
      date: 'December 2024',
      guests: '500+ guests',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      description: 'Luxury palace wedding with traditional Indian ceremonies'
    },
    {
      id: 2,
      category: 'corporate',
      title: 'TechCorp Annual Conference',
      date: 'November 2024',
      guests: '500 attendees',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
      description: 'Multi-day tech conference with international speakers'
    },
    {
      id: 3,
      category: 'birthdays',
      title: "Aarav's 10th Birthday",
      date: 'October 2024',
      guests: '80 kids',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
      description: 'Superhero themed party with live entertainment'
    },
    {
      id: 4,
      category: 'sports',
      title: 'City Marathon 2024',
      date: 'September 2024',
      guests: '2000 participants',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
      description: 'Annual city marathon with professional timing systems'
    },
    {
      id: 5,
      category: 'cultural',
      title: 'Diwali Festival Celebration',
      date: 'October 2024',
      guests: '300+ guests',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
      description: 'Community Diwali celebration with traditional performances'
    },
    {
      id: 6,
      category: 'concerts',
      title: 'Rock Fest Summer',
      date: 'August 2024',
      guests: '3000+ attendees',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
      description: 'Two-day rock music festival with multiple artists'
    },
    {
      id: 7,
      category: 'weddings',
      title: 'Beach Wedding - Goa',
      date: 'March 2024',
      guests: '150 guests',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
      description: 'Intimate beach wedding with sunset ceremony'
    },
    {
      id: 8,
      category: 'corporate',
      title: 'Product Launch Event',
      date: 'July 2024',
      guests: '300 attendees',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      description: 'High-tech product launch with AR experiences'
    },
    {
      id: 9,
      category: 'sports',
      title: 'Inter-School Cricket Tournament',
      date: 'February 2024',
      guests: '16 teams',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800',
      description: 'Week-long cricket tournament with live scoring'
    },
    {
      id: 10,
      category: 'birthdays',
      title: "Sarah's Sweet 16",
      date: 'June 2024',
      guests: '120 guests',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800',
      description: 'Elegant birthday celebration with DJ and dance floor'
    },
    {
      id: 11,
      category: 'cultural',
      title: 'Eid Celebration',
      date: 'May 2024',
      guests: '400+ guests',
      image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=800',
      description: 'Community Eid celebration with traditional feast'
    },
    {
      id: 12,
      category: 'concerts',
      title: 'Jazz Night Under Stars',
      date: 'January 2024',
      guests: '500 attendees',
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800',
      description: 'Outdoor jazz concert with premium seating'
    }
  ]

  const filteredPortfolio = selectedCategory === 'all' 
    ? portfolio 
    : portfolio.filter(item => item.category === selectedCategory)

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            A showcase of our finest work. From intimate gatherings to grand celebrations, 
            every event tells a unique story of excellence and creativity.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-lg">
            <div>
              <span className="text-4xl font-bold text-primary">500+</span>
              <p className="text-gray-600">Events Completed</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div>
              <span className="text-4xl font-bold text-primary">450+</span>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div>
              <span className="text-4xl font-bold text-primary">15+</span>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
            <Filter className="w-5 h-5 text-gray-600" />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90 mb-2">{item.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.guests}</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-6 h-6 text-primary" />
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPortfolio.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No events found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Event Highlights</h2>
            <p className="text-xl text-gray-600">Watch our events come to life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: 'Wedding Highlights Reel', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800' },
              { title: 'Corporate Event Showcase', thumbnail: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800' }
            ].map((video, index) => (
              <div key={index} className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg">
                <div className="aspect-video">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-primary ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-gray-900" />
          </button>
          <div className="max-w-5xl w-full">
            <img 
              src={selectedImage.image} 
              alt={selectedImage.title}
              className="w-full rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="text-white mt-6 text-center">
              <h2 className="text-3xl font-bold mb-2">{selectedImage.title}</h2>
              <p className="text-lg opacity-90 mb-2">{selectedImage.description}</p>
              <div className="flex items-center justify-center gap-4">
                <span>{selectedImage.date}</span>
                <span>•</span>
                <span>{selectedImage.guests}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
