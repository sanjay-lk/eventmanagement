import React from 'react'
import { Award, Users, Target, Heart, CheckCircle, TrendingUp } from 'lucide-react'

export default function About() {
  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      description: '15+ years in event management'
    },
    {
      name: 'Priya Sharma',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      description: 'Award-winning event designer'
    },
    {
      name: 'Amit Patel',
      role: 'Operations Head',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      description: 'Expert in logistics coordination'
    },
    {
      name: 'Sneha Reddy',
      role: 'Client Relations',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      description: 'Dedicated to client satisfaction'
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do and it shows in every event we create'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'Committed to delivering perfection in every detail'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients to bring their vision to life'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'Constantly evolving with latest trends and technologies'
    }
  ]

  const milestones = [
    { year: '2009', event: 'Company Founded', desc: 'Started with a vision to transform event management' },
    { year: '2012', event: '100th Event', desc: 'Celebrated organizing our 100th successful event' },
    { year: '2015', event: 'Team Expansion', desc: 'Grew our team to 25+ dedicated professionals' },
    { year: '2018', event: 'Industry Award', desc: 'Won "Best Event Company" at National Awards' },
    { year: '2021', event: '500+ Events', desc: 'Milestone of organizing over 500 events' },
    { year: '2024', event: 'Digital Innovation', desc: 'Launched AI-powered event planning tools' }
  ]

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">About Premier Events</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            For over 15 years, we've been turning dreams into reality, creating unforgettable moments 
            that last a lifetime. We're not just event planners – we're memory makers.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-navy mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 text-lg">
                <p>
                  Founded in 2009, Premier Events began with a simple belief: every celebration deserves 
                  to be extraordinary. What started as a small team of passionate event enthusiasts has 
                  grown into one of India's most trusted event management companies.
                </p>
                <p>
                  Over the years, we've had the privilege of orchestrating more than 500 events across 
                  India, from intimate family gatherings to grand corporate conferences, and everything 
                  in between. Each event has taught us something new, shaping our approach and refining 
                  our craft.
                </p>
                <p>
                  Today, we're proud to have a team of 30+ dedicated professionals, a network of 100+ 
                  trusted vendors, and hundreds of satisfied clients who've become part of our extended 
                  family. But our mission remains the same: to create moments that matter.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400" 
                  alt="Event" 
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400" 
                  alt="Event" 
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400" 
                  alt="Event" 
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1519167758481-83f29da8c2ea?w=400" 
                  alt="Event" 
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The creative minds behind memorable events</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-xl mb-4 shadow-lg">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-sm">{member.description}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
                <p className="text-primary font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our story</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-8 mb-8 relative">
                {index < milestones.length - 1 && (
                  <div className="absolute left-[31px] top-12 w-0.5 h-full bg-primary/30"></div>
                )}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    {milestone.year}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md flex-grow">
                  <h3 className="text-xl font-bold text-navy mb-2">{milestone.event}</h3>
                  <p className="text-gray-600">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-navy text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div>
              <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-300">Events Completed</div>
            </div>
            <div>
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-5xl font-bold text-primary mb-2">450+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div>
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-5xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
