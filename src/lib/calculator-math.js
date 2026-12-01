// src/lib/calculator-math.js

export const rates = {
  'uk-air': { currency: 'GBP', rate: 7.50, handling: 25, mode: 'air', transit: '3–4 working days' },
  'uk-sea': { currency: 'GBP', rate: 2.70, handling: 15, mode: 'sea', transit: '30–45 working days' },
  'uae-air': { currency: 'USD', rate: 10, handling: 0, phone: 20, mode: 'air', transit: '4–5 working days' },
  'uae-sea': { currency: 'KES', rate: 85000, handling: 0, mode: 'sea', transit: '40 working days' },
  'china-air': { currency: 'USD', rate: 14, dgrRate: 16, handling: 0, mode: 'air', transit: '7–10 working days' },
  'china-sea': { currency: 'KES', rate: 69000, handling: 0, mode: 'sea', transit: '45 working days' },
  'usa-air': { currency: 'USD', rate: 19, handling: 0, mode: 'air', transit: '7 working days' },
  'sa-air': { currency: 'USD', rate: 10, handling: 0, mode: 'air', transit: '5 working days' },
  'india-air': { currency: 'USD', rate: 10, handling: 0, mode: 'air', transit: '7 working days' }
};

export function calculateEstimate({ routeId, packages, cargoType, phoneCount, cbmOverride }) {
  const route = rates[routeId];
  if (!route) throw new Error("Invalid route");

  let chargeableQty = 0;
  let cbmTotal = 0;

  packages.forEach(p => {
    const cbm = (p.length * p.width * p.height * p.quantity) / 1000000;
    cbmTotal += cbm;
    
    if (route.mode === 'air') {
      const volWeight = (p.length * p.width * p.height * p.quantity) / 6000;
      chargeableQty += Math.max(p.weight * p.quantity, volWeight);
    }
  });

  if (route.mode === 'sea') {
    chargeableQty = cbmOverride || cbmTotal;
  }

  let activeRate = route.rate;
  if (routeId === 'china-air' && cargoType === 'dgr') {
    activeRate = route.dgrRate;
  }

  const freight = chargeableQty * activeRate;
  const handling = route.handling;
  const phoneFee = routeId === 'uae-air' ? (phoneCount || 0) * route.phone : 0;
  
  return {
    chargeableQty,
    activeRate,
    freight,
    handling,
    phoneFee,
    total: freight + handling + phoneFee,
    currency: route.currency
  };
}