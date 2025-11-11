import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Calendar, Users, Palette, Utensils, Music, Check, Download, Mail, MessageCircle } from 'lucide-react'

export default function EventPlanner() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    eventType: '',
    date: '',
    budget: 500000,
    guests: '',
    venue: '',
    setting: '',
    decoration: '',
    decorationIntensity: '',
    meals: [],
    cuisine: [],
    serviceStyle: '',
    beverages: [],
    entertainment: [],
    photography: [],
    additional: [],
    name: '',
    email: '',
    phone: ''
  })

  const totalSteps = 7

  const calculateEstimate = () => {
    let total = 0
    let breakdown = {}

    // Base cost by event type
    const baseCosts = {
      wedding: 300000,
      birthday: 30000,
      corporate: 150000,
      sports: 100000,
      cultural: 75000,
      concert: 250000
    }
    const baseCost = baseCosts[formData.eventType] || 100000
    total += baseCost

    // Guest count multiplier
    const guestCount = parseInt(formData.guests) || 100
    const perGuestCost = formData.eventType === 'wedding' ? 1500 : 800
    const guestCost = guestCount * perGuestCost
    total += guestCost
    breakdown.catering = guestCost

    // Venue
    if (formData.venue === 'help') {
      breakdown.venue = 100000
      total += 100000
    } else if (formData.venue === 'flexible') {
      breakdown.venue = 75000
      total += 75000
    }

    // Decoration
    const decorationCosts = {
      basic: 50000,
      standard: 150000,
      premium: 300000,
      luxury: 600000
    }
    const decorationCost = decorationCosts[formData.decorationIntensity] || 100000
    breakdown.decoration = decorationCost
    total += decorationCost

    // Entertainment
    const entertainmentCost = formData.entertainment.length * 50000
    breakdown.entertainment = entertainmentCost
    total += entertainmentCost

    // Photography
    const photographyCost = formData.photography.length * 30000
    breakdown.photography = photographyCost
    total += photographyCost

    // Additional services
    const additionalCost = formData.additional.length * 25000
    breakdown.miscellaneous = additionalCost
    total += additionalCost

    breakdown.logistics = Math.round(total * 0.1)
    total += breakdown.logistics

    return { total: Math.round(total), breakdown }
  }

  const getRecommendedPackage = () => {
    const estimate = calculateEstimate()
    if (estimate.total < 100000) return 'Bronze'
    if (estimate.total < 500000) return 'Silver'
    if (estimate.total < 1500000) return 'Gold'
    return 'Platinum'
  }

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    alert('Quote saved! You will receive an email with detailed breakdown.')
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Event Basics</h2>
            
            <div>
              <label className="block text-lg font-semibold text-navy mb-3">What type of event are you planning?</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { value: 'wedding', label: 'Wedding', emoji: '💒' },
                  { value: 'birthday', label: 'Birthday Party', emoji: '🎂' },
                  { value: 'corporate', label: 'Corporate Event', emoji: '💼' },
                  { value: 'sports', label: 'Sports Event', emoji: '🏆' },
                  { value: 'cultural', label: 'Cultural Ceremony', emoji: '✨' },
                  { value: 'concert', label: 'Music/Concert', emoji: '🎵' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({ ...formData, eventType: option.value })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.eventType === option.value
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{option.emoji}</div>
                    <div className="font-semibold">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">When is your event?</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">
                Estimated budget range: ₹{formData.budget.toLocaleString('en-IN')}
              </label>
              <input
                type="range"
                min="25000"
                max="5000000"
                step="25000"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>₹25,000</span>
                <span>₹50,00,000+</span>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Venue & Capacity</h2>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Expected number of guests</label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              >
                <option value="">Select guest count</option>
                <option value="50">0-50</option>
                <option value="100">51-100</option>
                <option value="250">101-250</option>
                <option value="500">251-500</option>
                <option value="1000">500-1000</option>
                <option value="2000">1000+</option>
              </select>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Venue assistance needed?</label>
              <div className="space-y-2">
                {[
                  { value: 'have', label: 'I already have a venue' },
                  { value: 'help', label: 'Help me find a venue' },
                  { value: 'flexible', label: "I'm flexible" }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({ ...formData, venue: option.value })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.venue === option.value
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Indoor or Outdoor?</label>
              <div className="grid grid-cols-3 gap-4">
                {['indoor', 'outdoor', 'both'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFormData({ ...formData, setting: option })}
                    className={`p-4 rounded-lg border-2 capitalize transition-all ${
                      formData.setting === option
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Decoration & Theme</h2>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Select decoration style</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  'Traditional Indian',
                  'Modern Minimalist',
                  'Royal Palace',
                  'Garden/Floral',
                  'Beach Theme',
                  'Custom'
                ].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setFormData({ ...formData, decoration: theme })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.decoration === theme
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Decoration intensity</label>
              <div className="space-y-3">
                {[
                  { value: 'basic', label: 'Basic', desc: 'Simple setup', price: '₹50,000' },
                  { value: 'standard', label: 'Standard', desc: 'Themed decoration', price: '₹1,50,000' },
                  { value: 'premium', label: 'Premium', desc: 'Elaborate design', price: '₹3,00,000' },
                  { value: 'luxury', label: 'Luxury', desc: 'Extravagant setup', price: '₹6,00,000' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({ ...formData, decorationIntensity: option.value })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.decorationIntensity === option.value
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-navy">{option.label}</div>
                        <div className="text-sm text-gray-600">{option.desc}</div>
                      </div>
                      <div className="text-primary font-semibold">{option.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Catering & Menu</h2>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Meal types needed (select multiple)</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Welcome drinks', 'Breakfast', 'Lunch', 'Hi-tea/Snacks', 'Dinner', 'Midnight snacks'].map((meal) => (
                  <button
                    key={meal}
                    onClick={() => {
                      const meals = formData.meals.includes(meal)
                        ? formData.meals.filter(m => m !== meal)
                        : [...formData.meals, meal]
                      setFormData({ ...formData, meals })
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.meals.includes(meal)
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {meal}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Cuisine preference</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['North Indian', 'South Indian', 'Continental', 'Chinese', 'Italian', 'Multi-cuisine'].map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => {
                      const cuisines = formData.cuisine.includes(cuisine)
                        ? formData.cuisine.filter(c => c !== cuisine)
                        : [...formData.cuisine, cuisine]
                      setFormData({ ...formData, cuisine: cuisines })
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.cuisine.includes(cuisine)
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Service style</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Buffet', 'Plated service', 'Food stations', 'Mixed'].map((style) => (
                  <button
                    key={style}
                    onClick={() => setFormData({ ...formData, serviceStyle: style })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.serviceStyle === style
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Entertainment & Add-ons</h2>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Entertainment options</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['DJ', 'Live band', 'Professional host', 'Dancers/performers', 'Magician', 'Celebrity artist'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      const entertainment = formData.entertainment.includes(option)
                        ? formData.entertainment.filter(e => e !== option)
                        : [...formData.entertainment, option]
                      setFormData({ ...formData, entertainment })
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.entertainment.includes(option)
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Photography & Videography</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Photography', 'Videography', 'Drone coverage', 'Live streaming', 'Photo booth'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      const photography = formData.photography.includes(option)
                        ? formData.photography.filter(p => p !== option)
                        : [...formData.photography, option]
                      setFormData({ ...formData, photography })
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.photography.includes(option)
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-navy mb-3">Additional services</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Valet parking', 'Security', 'Transportation', 'Return gifts', 'Invitations'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      const additional = formData.additional.includes(option)
                        ? formData.additional.filter(a => a !== option)
                        : [...formData.additional, option]
                      setFormData({ ...formData, additional })
                    }}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.additional.includes(option)
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 6:
        const estimate = calculateEstimate()
        const recommendedPackage = getRecommendedPackage()
        
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Your Customized Estimate</h2>

            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <div className="text-sm text-gray-600">Event Type</div>
                  <div className="font-semibold capitalize">{formData.eventType}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Guests</div>
                  <div className="font-semibold">{formData.guests}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Date</div>
                  <div className="font-semibold">{formData.date || 'TBD'}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Setting</div>
                  <div className="font-semibold capitalize">{formData.setting}</div>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Cost Breakdown:</h3>
                <div className="space-y-2">
                  {Object.entries(estimate.breakdown).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-semibold">₹{value.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-300 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">ESTIMATED TOTAL:</span>
                  <span className="text-4xl font-bold text-primary">₹{estimate.total.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">±10% variance based on final selections</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-primary">
              <div className="flex items-center gap-3 mb-4">
                <Check className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Recommended Package: {recommendedPackage}</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Based on your selections, we recommend our {recommendedPackage} package which best fits your requirements and budget.
              </p>
              <Link to={`/services/${formData.eventType}`} className="btn-secondary inline-block">
                View Package Details
              </Link>
            </div>
          </div>
        )

      case 7:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy mb-4">Save Your Quote</h2>
            <p className="text-gray-600">Enter your details to receive a detailed quote via email</p>

            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-navy mb-2">Full Name*</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block font-semibold text-navy mb-2">Email*</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block font-semibold text-navy mb-2">Phone*</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block font-semibold text-navy mb-2">Special requests or questions</label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Any specific requirements..."
                ></textarea>
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" id="agree" className="mt-1" />
                <label htmlFor="agree" className="text-sm text-gray-600">
                  I agree to receive communication about my event and accept the Terms & Conditions
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              <button onClick={handleSubmit} className="btn-primary flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                Save & Email Quote
              </button>
              <a 
                href={`https://wa.me/919876543210?text=Hi, I'm interested in event planning. Estimated budget: ₹${calculateEstimate().total.toLocaleString('en-IN')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Quote
              </a>
              <button className="btn-secondary flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download PDF
              </button>
              <Link to="/contact" className="btn-secondary flex items-center justify-center gap-2">
                Request Callback
              </Link>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/20 to-secondary/20 py-12">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">Event Planner Tool</h1>
          <p className="text-lg text-gray-700">Get an instant estimate for your dream event</p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container-custom py-6">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4, 5, 6, 7].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                  s === step ? 'bg-primary text-white' : s < step ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 7 && <div className={`w-8 md:w-16 h-1 mx-1 ${s < step ? 'bg-green-500' : 'bg-gray-200'}`}></div>}
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-gray-600">
            Step {step} of {totalSteps}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-8 border-t">
              {step > 1 && (
                <button onClick={handleBack} className="btn-secondary flex items-center gap-2">
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              )}
              {step < totalSteps && (
                <button onClick={handleNext} className="btn-primary ml-auto flex items-center gap-2">
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
