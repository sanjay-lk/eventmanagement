import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trophy, Cake, Briefcase, Music, Sparkles, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      id: 'weddings',
      icon: Heart,
      title: 'Weddings',
      description: 'From intimate ceremonies to grand celebrations, we craft your dream wedding with meticulous attention to every detail. Our team handles everything from venue decoration to vendor coordination.',
      features: ['Venue Decoration', 'Photography & Videography', 'Catering Management', 'Guest Coordination', 'Entertainment'],
      packages: 4,
      startingPrice: '₹2,50,000',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800'
    },
    {
      id: 'sports',
      icon: Trophy,
      title: 'Sports Events & Tournaments',
      description: 'Professional management of sports events, tournaments, marathons, and athletic competitions with seamless execution. We ensure every participant has an exceptional experience.',
      features: ['Event Planning', 'Registration Management', 'Scoring Systems', 'Medal Procurement', 'Live Streaming'],
      packages: 4,
      startingPrice: '₹75,000',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'
    },
    {
      id: 'birthdays',
      icon: Cake,
      title: 'Birthday Parties & Private Functions',
      description: 'Create magical birthday memories with our themed party planning services. From kids\' birthday bashes to milestone adult celebrations, we bring your vision to life.',
      features: ['Themed Decoration', 'Entertainment & Games', 'Catering', 'Photography', 'Return Gifts'],
      packages: 4,
      startingPrice: '₹25,000',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800'
    },
    {
      id: 'corporate',
      icon: Briefcase,
      title: 'Corporate Events',
      description: 'Strengthen your brand and team spirit with professionally managed corporate events. From conferences to team-building activities, we ensure your business objectives are met.',
      features: ['Conference Setup', 'AV Equipment', 'Networking Lounges', 'Branding', 'Hospitality Services'],
      packages: 4,
      startingPrice: '₹1,00,000',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800'
    },
    {
      id: 'cultural',
      icon: Sparkles,
      title: 'Cultural & Religious Ceremonies',
      description: 'Honor your traditions with respectful and beautifully organized cultural and religious events. We understand the significance of these occasions and ensure every ritual is conducted with reverence.',
      features: ['Traditional Decoration', 'Priest Coordination', 'Religious Arrangements', 'Catering', 'Guest Management'],
      packages: 4,
      startingPrice: '₹50,000',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800'
    },
    {
      id: 'concerts',
      icon: Music,
      title: 'Music, Concerts & Public Events',
      description: 'From intimate acoustic sessions to large-scale music festivals, we handle all aspects of concert production including artist management, stage design, and sound engineering.',
      features: ['Stage & Lighting', 'Sound Systems', 'Artist Management', 'Ticketing', 'Crowd Control'],
      packages: 4,
      startingPrice: '₹2,00,000',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800'
    }
  ]

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Our Services</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Comprehensive event management solutions tailored to your needs. Whatever the occasion, 
            we have the expertise to make it extraordinary.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div 
                  key={service.id}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                >
                  {/* Image */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl group">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-6 left-6">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-3">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2">
                    <h2 className="text-4xl font-bold text-navy mb-4">{service.title}</h2>
                    <p className="text-gray-600 mb-6 text-lg">{service.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold text-navy mb-3">Key Features:</h3>
                      <ul className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-700">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      <div className="bg-primary/10 px-4 py-2 rounded-lg">
                        <span className="text-sm text-gray-600">Starting from</span>
                        <p className="text-2xl font-bold text-primary">{service.startingPrice}</p>
                      </div>
                      <div className="bg-secondary/10 px-4 py-2 rounded-lg">
                        <span className="text-sm text-gray-600">{service.packages} Packages</span>
                        <p className="text-lg font-semibold text-secondary">Bronze to Platinum</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <Link to={`/services/${service.id}`} className="btn-primary flex items-center gap-2">
                        View Packages <ArrowRight className="w-5 h-5" />
                      </Link>
                      <Link to="/planner" className="btn-secondary">
                        Get Custom Quote
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            We offer custom event planning services for unique requirements. Let's discuss your vision!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Us
            </Link>
            <Link to="/planner" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Use Event Planner Tool
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
