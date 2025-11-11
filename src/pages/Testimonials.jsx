import React, { useState } from 'react'
import { Star, Quote, Filter } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Testimonials() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Reviews' },
    { id: 'weddings', name: 'Weddings' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'birthdays', name: 'Birthdays' },
    { id: 'sports', name: 'Sports' },
    { id: 'cultural', name: 'Cultural' }
  ]

  const testimonials = [
    {
      id: 1,
      category: 'weddings',
      name: 'Priya & Rahul Sharma',
      event: 'Wedding',
      date: 'December 2024',
      location: 'Mumbai',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      text: 'Absolutely phenomenal service! From the initial consultation to the last dance, everything was flawlessly executed. They understood our vision perfectly and brought it to life beyond our expectations. The decoration was breathtaking, and our guests are still talking about how organized everything was. Thank you for making our special day truly magical!',
      highlights: ['Excellent coordination', 'Beautiful decoration', 'Professional team']
    },
    {
      id: 2,
      category: 'corporate',
      name: 'Amit Desai',
      role: 'CEO, TechVision India',
      event: 'Corporate Conference',
      date: 'November 2024',
      location: 'Bangalore',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      text: 'We hired them for our annual tech conference with 400+ attendees, and they delivered excellence. The AV setup was professional, the registration process was smooth, and the networking sessions were perfectly timed. Their attention to detail and proactive problem-solving made our event a huge success. Highly recommend for corporate events!',
      highlights: ['Professional setup', 'Smooth execution', 'Great coordination']
    },
    {
      id: 3,
      category: 'birthdays',
      name: 'Neha Kapoor',
      event: 'Birthday Party',
      date: 'October 2024',
      location: 'Delhi',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      text: 'My daughter\'s 7th birthday party was like a fairy tale! The princess theme decoration was stunning, and the entertainment kept all the kids engaged for hours. Parents were equally impressed. The team was punctual, professional, and incredibly creative. Worth every penny!',
      highlights: ['Creative themes', 'Kids loved it', 'Stress-free planning']
    },
    {
      id: 4,
      category: 'sports',
      name: 'St. Xavier\'s School',
      role: 'Sports Committee',
      event: 'Cricket Tournament',
      date: 'September 2024',
      location: 'Pune',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      text: 'Organized our inter-school cricket tournament with 16 teams. The logistics were complex, but they handled everything seamlessly - from registration to prize distribution. The live scoring system was a hit with parents. Exceptional coordination!',
      highlights: ['Perfect logistics', 'Live scoring', 'Excellent management']
    },
    {
      id: 5,
      category: 'cultural',
      name: 'Ramesh Patel',
      event: 'Diwali Celebration',
      date: 'October 2024',
      location: 'Ahmedabad',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      text: 'They organized our Diwali community celebration with great respect for traditions. The pandal decoration was beautiful, the prasad distribution was systematic, and the cultural program was entertaining. Very happy with their service!',
      highlights: ['Traditional respect', 'Beautiful setup', 'Well organized']
    },
    {
      id: 6,
      category: 'weddings',
      name: 'Anjali & Vikram Reddy',
      event: 'Wedding',
      date: 'March 2024',
      location: 'Hyderabad',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      text: 'Our destination wedding in Goa was a dream come true! Premier Events handled everything from travel arrangements to the beachside ceremony. The attention to detail was incredible, and they made sure all our guests felt taken care of. Couldn\'t have asked for better planners!',
      highlights: ['Destination planning', 'Guest care', 'Perfect execution']
    },
    {
      id: 7,
      category: 'corporate',
      name: 'Sunita Verma',
      role: 'HR Director, Global Corp',
      event: 'Team Building Event',
      date: 'August 2024',
      location: 'Goa',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100',
      text: 'They organized an amazing team-building retreat for our 150 employees. The activities were engaging, the venue was perfect, and the food was excellent. Our team loved every moment, and it really helped strengthen our bonds. Professional and fun!',
      highlights: ['Engaging activities', 'Great venue', 'Team loved it']
    },
    {
      id: 8,
      category: 'birthdays',
      name: 'Karan Singh',
      event: '50th Birthday Celebration',
      date: 'July 2024',
      location: 'Jaipur',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
      text: 'My 50th birthday party exceeded all expectations! The vintage theme decoration was elegant, the live band was fantastic, and the entire evening flowed seamlessly. All my friends and family had an amazing time. Thank you for making my milestone so special!',
      highlights: ['Elegant setup', 'Great entertainment', 'Memorable night']
    },
    {
      id: 9,
      category: 'corporate',
      name: 'Ravi Kumar',
      role: 'Marketing Head',
      event: 'Product Launch',
      date: 'June 2024',
      location: 'Mumbai',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100',
      text: 'Our product launch event was a grand success! The stage design was modern and eye-catching, the AV was flawless, and the media coverage was excellent. They helped us create the perfect buzz for our new product. Highly professional team!',
      highlights: ['Modern design', 'Media coverage', 'Perfect execution']
    },
    {
      id: 10,
      category: 'weddings',
      name: 'Meera & Arjun Malhotra',
      event: 'Wedding',
      date: 'February 2024',
      location: 'Delhi',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100',
      text: 'We had a multi-day wedding with mehendi, sangeet, and the main ceremony. Premier Events coordinated all three events flawlessly. Each day had its own unique theme and ambiance. They managed over 600 guests with grace and efficiency. Simply outstanding!',
      highlights: ['Multi-day coordination', 'Unique themes', 'Large scale management']
    },
    {
      id: 11,
      category: 'sports',
      name: 'City Marathon Committee',
      event: 'Annual Marathon',
      date: 'January 2024',
      location: 'Bangalore',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100',
      text: 'Managing 2000+ runners is no small feat, but they did it brilliantly! The timing chips worked perfectly, hydration stations were well-placed, and the medical team was on standby. Participants praised the organization. Will definitely hire them again next year!',
      highlights: ['Large scale', 'Perfect timing', 'Safety focused']
    },
    {
      id: 12,
      category: 'cultural',
      name: 'Fatima Sheikh',
      event: 'Eid Celebration',
      date: 'May 2024',
      location: 'Lucknow',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      text: 'Our community Eid celebration was beautifully organized. They respected our religious customs while adding creative touches to the decoration. The feast was delicious, and the entertainment was family-friendly. Everyone had a wonderful time!',
      highlights: ['Cultural sensitivity', 'Beautiful decoration', 'Family friendly']
    }
  ]

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === selectedCategory)

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Client Testimonials</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Don't just take our word for it. Hear what our happy clients have to say about their experience with Premier Events.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-primary text-primary" />
                ))}
              </div>
              <div className="text-4xl font-bold text-navy">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold text-navy mb-2">450+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-4xl font-bold text-navy mb-2">500+</div>
              <div className="text-gray-600">Reviews</div>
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

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-grow">
                    <h3 className="font-bold text-navy">{testimonial.name}</h3>
                    {testimonial.role && (
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    )}
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {testimonial.highlights.map((highlight, i) => (
                    <span key={i} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t flex items-center justify-between text-sm text-gray-600">
                  <span>{testimonial.event}</span>
                  <span>{testimonial.date}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">{testimonial.location}</div>
              </motion.div>
            ))}
          </div>

          {filteredTestimonials.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No reviews found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Rating Breakdown */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-navy text-center mb-12">Rating Breakdown</h2>
            
            <div className="bg-white rounded-xl shadow-lg p-8">
              {[5, 4, 3, 2, 1].map((rating) => {
                const percentage = rating === 5 ? 92 : rating === 4 ? 8 : 0
                return (
                  <div key={rating} className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 w-24">
                      <span className="font-semibold">{rating}</span>
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </div>
                    <div className="flex-grow bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="w-16 text-right font-semibold">{percentage}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Be Our Next Success Story?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trusted us with their special moments
          </p>
          <a href="/contact" className="btn-primary inline-block">
            Start Planning Your Event
          </a>
        </div>
      </section>
    </div>
  )
}
