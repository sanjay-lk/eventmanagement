// Event Cost Estimation Logic

// Base costs by event type (in INR)
const BASE_COSTS = {
  weddings: 300000,
  sports: 100000,
  birthdays: 30000,
  corporate: 150000,
  cultural: 75000,
  concerts: 250000,
  other: 50000
};

// Per guest costs by event type
const PER_GUEST_COSTS = {
  weddings: 1500,
  sports: 500,
  birthdays: 800,
  corporate: 1200,
  cultural: 600,
  concerts: 400,
  other: 700
};

// Decoration intensity multipliers
const DECORATION_COSTS = {
  basic: 50000,
  standard: 150000,
  premium: 300000,
  luxury: 600000
};

// Venue costs
const VENUE_COSTS = {
  have: 0,
  help: 100000,
  flexible: 75000
};

// Calculate estimated budget
exports.calculateEstimate = (eventData) => {
  let total = 0;
  let breakdown = {};

  // Get base cost
  const eventType = eventData.eventType || 'other';
  const baseCost = BASE_COSTS[eventType] || BASE_COSTS.other;
  breakdown.baseCost = baseCost;
  total += baseCost;

  // Guest count cost
  const guests = parseInt(eventData.guests) || 100;
  const perGuestCost = PER_GUEST_COSTS[eventType] || PER_GUEST_COSTS.other;
  const guestCost = guests * perGuestCost;
  breakdown.catering = guestCost;
  total += guestCost;

  // Venue cost
  if (eventData.venue && VENUE_COSTS[eventData.venue]) {
    breakdown.venue = VENUE_COSTS[eventData.venue];
    total += VENUE_COSTS[eventData.venue];
  }

  // Decoration cost
  if (eventData.decorationIntensity && DECORATION_COSTS[eventData.decorationIntensity]) {
    breakdown.decoration = DECORATION_COSTS[eventData.decorationIntensity];
    total += DECORATION_COSTS[eventData.decorationIntensity];
  } else {
    breakdown.decoration = DECORATION_COSTS.standard;
    total += DECORATION_COSTS.standard;
  }

  // Entertainment cost
  const entertainmentCount = eventData.entertainment ? eventData.entertainment.length : 0;
  const entertainmentCost = entertainmentCount * 50000;
  breakdown.entertainment = entertainmentCost;
  total += entertainmentCost;

  // Photography cost
  const photographyCount = eventData.photography ? eventData.photography.length : 0;
  const photographyCost = photographyCount * 30000;
  breakdown.photography = photographyCost;
  total += photographyCost;

  // Additional services cost
  const additionalCount = eventData.additional ? eventData.additional.length : 0;
  const additionalCost = additionalCount * 25000;
  breakdown.additionalServices = additionalCost;
  total += additionalCost;

  // Meals cost (if specified)
  if (eventData.meals && eventData.meals.length > 0) {
    const mealsCost = eventData.meals.length * guests * 300;
    breakdown.meals = mealsCost;
    total += mealsCost;
  }

  // Logistics and coordination (10% of total)
  const logisticsCost = Math.round(total * 0.1);
  breakdown.logistics = logisticsCost;
  total += logisticsCost;

  // Round to nearest thousand
  total = Math.round(total / 1000) * 1000;

  return {
    total,
    breakdown,
    variance: 0.1, // ±10% variance
    minEstimate: Math.round(total * 0.9),
    maxEstimate: Math.round(total * 1.1)
  };
};

// Get recommended package based on budget
exports.getRecommendedPackage = (estimatedBudget) => {
  if (estimatedBudget < 100000) return 'Bronze';
  if (estimatedBudget < 500000) return 'Silver';
  if (estimatedBudget < 1500000) return 'Gold';
  return 'Platinum';
};

// Calculate package comparison
exports.comparePackages = (eventType, guests) => {
  const baseEstimate = this.calculateEstimate({
    eventType,
    guests,
    decorationIntensity: 'standard'
  });

  return {
    bronze: {
      name: 'Bronze',
      price: Math.round(baseEstimate.total * 0.6),
      features: 'Basic services'
    },
    silver: {
      name: 'Silver',
      price: Math.round(baseEstimate.total * 0.8),
      features: 'Standard services + extras'
    },
    gold: {
      name: 'Gold',
      price: baseEstimate.total,
      features: 'Premium services + VIP treatment'
    },
    platinum: {
      name: 'Platinum',
      price: Math.round(baseEstimate.total * 1.5),
      features: 'Luxury services + full customization'
    }
  };
};

module.exports = exports;
