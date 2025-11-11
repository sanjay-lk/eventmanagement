import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Check, ArrowRight, Star, MessageCircle } from 'lucide-react'

export default function ServiceDetail() {
  const { serviceId } = useParams()

  const servicesData = {
    weddings: {
      title: 'Wedding Services',
      description: 'Your wedding day is one of the most important moments of your life. From traditional ceremonies to modern celebrations, we orchestrate every detail with precision and creativity.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹2,50,000',
          features: [
            'Event coordination (1 planner)',
            'Basic venue decoration',
            'Stage setup with backdrop',
            'Standard sound system',
            'Seating for up to 200 guests',
            'Basic photography (4 hours)',
            'Vendor coordination',
            'Timeline management'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹5,00,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Advanced themed decoration',
            'Premium LED lighting',
            'Photography + videography team',
            'Wedding website creation',
            'Guest hospitality desk',
            'DJ/Band coordination',
            'Customized invitations',
            'Up to 350 guests'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹10,00,000',
          features: [
            'Everything in Silver, plus:',
            'Luxury themed decoration',
            'Complete design consultation',
            'Pre-wedding shoot coordination',
            'Mehendi & Sangeet planning',
            'Catering management',
            'VIP guest management',
            'Live streaming setup',
            'Photo booth with props',
            'Up to 500 guests'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹20,00,000+',
          features: [
            'Everything in Gold, plus:',
            'Destination wedding planning',
            'Celebrity artist booking',
            'Drone photography/videography',
            '360-degree photography',
            'Luxury car arrangements',
            'Fireworks & special effects',
            'Guest gifting and hampers',
            'Honeymoon planning',
            'Unlimited guests'
          ]
        }
      ],
      addons: [
        { name: 'Valet parking management', price: '₹15,000' },
        { name: 'Live food counters', price: '₹25,000+' },
        { name: 'Traditional dancers/performers', price: '₹30,000+' },
        { name: 'Special FX (cold pyro, confetti)', price: '₹20,000+' },
        { name: 'Luxury tent/marquee', price: '₹1,00,000+' }
      ]
    },
    sports: {
      title: 'Sports Events & Tournaments',
      description: 'From amateur tournaments to professional sporting events, we deliver comprehensive sports event management with precision timing, safety protocols, and engaging experiences.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹75,000',
          features: [
            'Event planning and timeline',
            'Venue setup and coordination',
            'Registration desk management',
            'Basic scoring/timing system',
            'Participant bibs/certificates',
            'First aid station',
            'Basic PA system',
            'Up to 100 participants'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹1,50,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Professional timing chips',
            'Live scoreboard/leaderboard',
            'Photography coverage',
            'Medal/trophy procurement',
            'Sponsor banner placement',
            'Volunteer coordination',
            'Event merchandise',
            'Up to 300 participants'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹3,50,000',
          features: [
            'Everything in Silver, plus:',
            'Live streaming setup',
            'Professional commentary team',
            'VIP lounge area',
            'Opening/closing ceremony',
            'Celebrity guest coordination',
            'Media coverage',
            'Event app/website',
            'Up to 1000 participants'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹7,00,000+',
          features: [
            'Everything in Gold, plus:',
            'Multi-day tournament',
            'International equipment',
            'Broadcast production',
            'Security & crowd management',
            'Medical team on standby',
            'Athlete hospitality',
            'Press conference setup',
            'Unlimited participants'
          ]
        }
      ],
      addons: [
        { name: 'Drone coverage', price: '₹15,000' },
        { name: 'Food court management', price: '₹50,000+' },
        { name: 'Kids play zone', price: '₹25,000' },
        { name: 'Gaming/simulation zones', price: '₹40,000+' }
      ]
    },
    birthdays: {
      title: 'Birthday Parties & Private Functions',
      description: 'Create magical birthday memories with our themed party planning services. From kids\' birthday bashes to milestone adult celebrations, we bring your vision to life with creativity and flair.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹25,000',
          features: [
            'Theme selection and setup',
            'Balloon decoration',
            'Basic lighting',
            'Cake table setup',
            'Seating for up to 50 guests',
            'Background music system',
            'Party favors/return gifts',
            '2-hour event coordination'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹50,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Premium themed decoration',
            'Professional anchor/host',
            'DJ and dance floor',
            'Photography (2 hours)',
            'Games coordination',
            'Catering coordination',
            'Customized photo booth',
            'Up to 100 guests'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹1,00,000',
          features: [
            'Everything in Silver, plus:',
            'Character appearances',
            'Live entertainment',
            'Multi-cuisine catering',
            'Designer cake coordination',
            'Video documentation',
            'Outdoor/indoor games',
            'Custom invitations',
            'Up to 200 guests'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹2,00,000+',
          features: [
            'Everything in Gold, plus:',
            'Celebrity artist performance',
            'Luxury venue decoration',
            'Professional makeup artist',
            'Red carpet setup',
            'Fireworks display',
            'Valet parking',
            'Security personnel',
            'Unlimited guests'
          ]
        }
      ],
      addons: [
        { name: 'Superhero character appearances', price: '₹8,000+' },
        { name: 'Magic show', price: '₹10,000+' },
        { name: 'Bounce house/jumping castle', price: '₹15,000' },
        { name: 'Face painting station', price: '₹5,000' }
      ]
    },
    corporate: {
      title: 'Corporate Events',
      description: 'Strengthen your brand and team spirit with professionally managed corporate events. From conferences to team-building activities, we ensure your business objectives are met with sophistication.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹1,00,000',
          features: [
            'Venue sourcing and booking',
            'AV equipment (projector, mics)',
            'Registration desk',
            'Basic stage setup',
            'Seating arrangement',
            'Name badges and folders',
            'Tea/coffee breaks',
            'Up to 100 attendees'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹2,50,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Professional stage design',
            'LED screens/video walls',
            'Live streaming capability',
            'Photography/videography',
            'Branded collateral design',
            'Networking lounge',
            'Lunch/dinner catering',
            'Up to 250 attendees'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹5,00,000',
          features: [
            'Everything in Silver, plus:',
            'Celebrity speaker coordination',
            'Interactive workshops',
            'Breakout room management',
            'Exhibition booth setup',
            'VIP hospitality services',
            'Transportation logistics',
            'Post-event analytics',
            'Up to 500 attendees'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹10,00,000+',
          features: [
            'Everything in Gold, plus:',
            'Multi-city coordination',
            'International speakers',
            'AR/VR experiences',
            'Satellite conferencing',
            'Gamification app',
            'CSR activity coordination',
            'Media & PR management',
            'Unlimited attendees'
          ]
        }
      ],
      addons: [
        { name: 'Team building activities', price: '₹50,000+' },
        { name: 'Award ceremony setup', price: '₹75,000+' },
        { name: 'Product launch setup', price: '₹1,00,000+' },
        { name: 'Gala dinner arrangement', price: '₹1,50,000+' }
      ]
    },
    cultural: {
      title: 'Cultural & Religious Ceremonies',
      description: 'Honor your traditions with respectful and beautifully organized cultural and religious events. We understand the significance of these occasions and ensure every ritual is conducted with reverence.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹50,000',
          features: [
            'Traditional venue decoration',
            'Pandal/stage setup',
            'Basic sound system',
            'Priest/pandit coordination',
            'Religious item arrangements',
            'Seating for up to 150 guests',
            'Food serving coordination',
            'Event timeline management'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹1,25,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Premium traditional decoration',
            'Professional lighting',
            'Photography/videography',
            'Catering management',
            'Traditional music',
            'VIP guest management',
            'Invitation design',
            'Up to 300 guests'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹2,50,000',
          features: [
            'Everything in Silver, plus:',
            'Luxury themed decoration',
            'Multi-day coordination',
            'Accommodation arrangements',
            'Guest transportation',
            'Traditional performances',
            'Live streaming',
            'Gift distribution',
            'Up to 500 guests'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹5,00,000+',
          features: [
            'Everything in Gold, plus:',
            'Temple/venue booking',
            'Destination ceremony planning',
            'Celebrity priest/scholar',
            'Elaborate traditional setups',
            'Traditional feast',
            'Documentation photobook',
            'Cultural exhibition',
            'Unlimited guests'
          ]
        }
      ],
      addons: [
        { name: 'Traditional artist performances', price: '₹25,000+' },
        { name: 'Religious procession management', price: '₹30,000+' },
        { name: 'Prasad distribution system', price: '₹15,000' },
        { name: 'Guest accommodation booking', price: '₹50,000+' }
      ]
    },
    concerts: {
      title: 'Music, Concerts & Public Events',
      description: 'From intimate acoustic sessions to large-scale music festivals, we handle all aspects of concert production including artist management, stage design, sound engineering, and crowd control.',
      packages: [
        {
          name: 'Bronze Package',
          price: '₹2,00,000',
          features: [
            'Venue coordination',
            'Stage and lighting setup',
            'Professional sound system',
            'Artist hospitality',
            'Ticketing coordination (500)',
            'Security personnel',
            'Basic event promotion',
            'Event day management'
          ]
        },
        {
          name: 'Silver Package',
          price: '₹5,00,000',
          popular: true,
          features: [
            'Everything in Bronze, plus:',
            'Multi-artist lineup',
            'LED screens/visual effects',
            'Photography/videography',
            'VIP lounge area',
            'F&B management',
            'Merchandise stalls',
            'Social media coverage',
            'Up to 2000 attendees'
          ]
        },
        {
          name: 'Gold Package',
          price: '₹12,00,000',
          features: [
            'Everything in Silver, plus:',
            'Celebrity artist booking',
            'Multi-stage setup',
            'Live broadcast production',
            'Drone coverage',
            'Sponsorship management',
            'Press coordination',
            'Green room facilities',
            'Up to 5000 attendees'
          ]
        },
        {
          name: 'Platinum Package',
          price: '₹25,00,000+',
          features: [
            'Everything in Gold, plus:',
            'International artists',
            'Multi-day festival',
            'Camping/accommodation',
            'Medical services',
            'Crowd control systems',
            'Mobile app with lineup',
            'Broadcast rights',
            '10,000+ attendees'
          ]
        }
      ],
      addons: [
        { name: 'VIP meet & greet setup', price: '₹50,000+' },
        { name: 'After-party management', price: '₹75,000+' },
        { name: 'Artist transport/security', price: '₹1,00,000+' },
        { name: 'Live recording/streaming', price: '₹1,50,000+' }
      ]
    }
  }

  const service = servicesData[serviceId] || servicesData.weddings

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-4">{service.title}</h1>
            <p className="text-xl text-gray-700">{service.description}</p>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Choose Your Package</h2>
            <p className="text-xl text-gray-600">Flexible options to match your budget and requirements</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                  pkg.popular 
                    ? 'border-primary bg-gradient-to-br from-primary/5 to-secondary/5' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4 fill-white" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-navy mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                    {pkg.price.includes('+') && <span className="text-gray-600">onwards</span>}
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/contact" 
                  className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90'
                      : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                  }`}
                >
                  Get Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Add-on Services</h2>
            <p className="text-xl text-gray-600">Enhance your package with these additional services</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.addons.map((addon, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-navy">{addon.name}</h3>
                    <span className="text-primary font-bold whitespace-nowrap ml-4">{addon.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Book a free consultation to discuss your event requirements and get a customized quote.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Request Custom Quote
            </Link>
            <Link to="/planner" className="btn-secondary bg-white text-navy border-white hover:bg-gray-100">
              Use Event Planner Tool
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
        </div>
      </section>
    </div>
  )
}
