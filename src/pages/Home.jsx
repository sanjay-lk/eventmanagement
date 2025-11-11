import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Heart, Trophy, Cake, Briefcase, Music, Sparkles,
  Users, Award, DollarSign, CheckCircle, ArrowRight, Star, MessageCircle
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const services = [
    {
      icon: Heart,
      title: 'Weddings',
      description: 'From intimate ceremonies to grand celebrations, we craft your dream wedding with meticulous attention to every detail.',
      price: '₹2,50,000',
      link: '/services/weddings'
    },
    {
      icon: Trophy,
      title: 'Sports Events & Tournaments',
      description: 'Professional management of sports events, tournaments, marathons, and athletic competitions with seamless execution.',
      price: '₹75,000',
      link: '/services/sports'
    },
    {
      icon: Cake,
      title: 'Birthday Parties',
      description: 'Memorable birthday celebrations and private gatherings tailored to your unique style and preferences.',
      price: '₹25,000',
      link: '/services/birthdays'
    },
    {
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Elevate your brand with expertly managed corporate conferences, seminars, and product launches.',
      price: '₹1,00,000',
      link: '/services/corporate'
    },
    {
      icon: Sparkles,
      title: 'Cultural & Religious',
      description: 'Respectful and beautifully organized cultural festivals, religious ceremonies, and traditional celebrations.',
      price: '₹50,000',
      link: '/services/cultural'
    },
    {
      icon: Music,
      title: 'Music & Concerts',
      description: 'Large-scale event production for concerts, music festivals, exhibitions, and public gatherings.',
      price: '₹2,00,000',
      link: '/services/concerts'
    }
  ]

  const benefits = [
    {
      icon: Award,
      title: '15+ Years of Experience',
      description: 'Over 500 successful events delivered with excellence'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Certified event planners, designers, and coordinators'
    },
    {
      icon: CheckCircle,
      title: 'Trusted Network',
      description: '100+ verified vendors and partners nationwide'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'No hidden costs, flexible packages, clear breakdowns'
    }
  ]

  const testimonials = [
    {
      name: 'Priya & Rahul Sharma',
      event: 'Wedding, December 2024',
      rating: 5,
      text: 'Absolutely phenomenal service! They made our dream wedding come true. Every detail was perfect!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
    },
    {
      name: 'Amit Desai, CEO',
      event: 'Corporate Conference, November 2024',
      rating: 5,
      text: 'Professional, punctual, and exceeded all expectations. Our tech conference was a massive success!',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
    },
    {
      name: 'Neha Kapoor',
      event: 'Birthday Party, October 2024',
      rating: 5,
      text: 'My daughter\'s princess party was magical! The team was creative, patient, and amazing with kids.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    }
  ]

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-primary/20 via-secondary/20 to-accent-rose/20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600')] bg-cover bg-center opacity-20"></div>
        <div className="container-custom relative h-full flex items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-navy mb-6 leading-tight">
              Creating Unforgettable Moments, One Event at a Time
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl">
              Expert event planning and management for weddings, corporate functions, sports tournaments, 
              and celebrations across India
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/planner" className="btn-primary">
                Plan Your Event
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive event management solutions for every occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-navy mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t">
                    <span className="text-primary font-bold">Starting from {service.price}</span>
                    <Link to={service.link} className="text-secondary hover:text-secondary-dark flex items-center gap-1 font-semibold">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600">Your trusted partner for flawless events</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple process, spectacular results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Tell Us Your Vision', desc: 'Share your event requirements and budget' },
              { step: '02', title: 'Get Personalized Plan', desc: 'Receive customized package with detailed breakdown' },
              { step: '03', title: 'Relax & Trust Us', desc: 'We handle everything from vendors to day-of coordination' },
              { step: '04', title: 'Enjoy Your Event', desc: 'Experience a flawless, stress-free celebration' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-primary/30"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600">Don't just take our word for it</p>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-2xl font-bold text-navy">4.9/5</span>
              <span className="text-gray-600">(450+ reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-navy">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/testimonials" className="btn-secondary">
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Budget Calculator Teaser */}
      <section className="section-padding bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Not Sure About Budget?</h2>
          <p className="text-xl text-gray-700 mb-8">Try our interactive Event Planner Tool</p>
          <Link to="/planner" className="btn-primary inline-flex items-center gap-2">
            Calculate Estimated Cost <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-padding bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=1600')] bg-cover bg-center opacity-10"></div>
        <div className="container-custom relative text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Planning?</h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Book a free consultation with our event experts today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Schedule Consultation
            </Link>
            <Link to="/contact" className="btn-secondary bg-white text-navy border-white hover:bg-gray-100">
              Get Instant Quote
            </Link>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-300">Events Delivered</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">450+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
