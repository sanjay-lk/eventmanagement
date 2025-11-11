import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', eventType: '', date: '', guests: '', budget: '', message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! We will contact you within 24 hours.')
  }

  return (
    <div className="pt-24">
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Ready to start planning your perfect event? Let's create something extraordinary together.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <a href="tel:+919876543210" className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-8 text-center hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">Call Us</h3>
              <p className="text-2xl font-bold text-primary">+91 98765 43210</p>
            </a>

            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-green-50 rounded-xl p-8 text-center hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">WhatsApp</h3>
              <p className="text-lg font-semibold text-green-600">24/7 Available</p>
            </a>

            <a href="mailto:info@premierevents.com" className="bg-blue-50 rounded-xl p-8 text-center hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">Email</h3>
              <p className="text-lg font-semibold text-blue-600">info@premierevents.com</p>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required placeholder="Name *" className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                  <input type="tel" required placeholder="Phone *" className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                </div>
                <input type="email" required placeholder="Email *" className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <select required className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none">
                    <option value="">Event Type *</option>
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday</option>
                    <option value="corporate">Corporate</option>
                    <option value="sports">Sports</option>
                    <option value="cultural">Cultural</option>
                    <option value="concert">Concert</option>
                  </select>
                  <input type="date" className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none" />
                </div>
                <textarea rows="5" placeholder="Message" className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"></textarea>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy mb-6">Contact Info</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Address</h3>
                    <p className="text-gray-700">123 Event Plaza, MG Road<br/>Bangalore, Karnataka 560001</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Phone</h3>
                    <p className="text-gray-700">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <p className="text-gray-700">info@premierevents.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Hours</h3>
                    <p className="text-gray-700">Mon-Fri: 9AM-8PM<br/>Sat: 10AM-6PM</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-gray-200 rounded-xl h-64 flex items-center justify-center">
                <p className="text-gray-600">Map Location</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
