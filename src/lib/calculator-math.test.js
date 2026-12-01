// src/lib/calculator-math.test.js
import { describe, it, expect } from 'vitest';
import { calculateEstimate } from './calculator-math.js';

describe('Shipping Calculator Weights & Math', () => {

  // ==========================================
  // 1. UK AIR (Actual vs Volumetric)
  // ==========================================
  it('calculates UK Air based on actual weight if heavier', () => {
    // 20kg actual, dimensions 50x40x30 (vol = 10kg). Should use 20kg.
    const result = calculateEstimate({
      routeId: 'uk-air',
      packages: [{ weight: 20, length: 50, width: 40, height: 30, quantity: 1 }]
    });
    expect(result.chargeableQty).toBe(20);
    expect(result.freight).toBe(150); // 20 * 7.50
    expect(result.handling).toBe(25);
    expect(result.total).toBe(175); // Matches Brief Example!
  });

  it('calculates UK Air based on volumetric weight if larger', () => {
    // Brief Example: 12kg actual, 60x50x40 cm. Vol = (60*50*40)/6000 = 20kg.
    const result = calculateEstimate({
      routeId: 'uk-air',
      packages: [{ weight: 12, length: 60, width: 50, height: 40, quantity: 1 }]
    });
    expect(result.chargeableQty).toBe(20);
    expect(result.total).toBe(175); // Matches Brief Example!
  });

  // ==========================================
  // 2. DUBAI AIR (Phone Fees)
  // ==========================================
  it('calculates Dubai Air with phone fees', () => {
    // Brief Example: 10kg, 3 phones.
    const result = calculateEstimate({
      routeId: 'uae-air',
      packages: [{ weight: 10, length: 10, width: 10, height: 10, quantity: 1 }],
      phoneCount: 3
    });
    expect(result.chargeableQty).toBe(10);
    expect(result.freight).toBe(100); // 10 * 10
    expect(result.phoneFee).toBe(60); // 3 * 20
    expect(result.total).toBe(160); // Matches Brief Example!
  });

  // ==========================================
  // 3. CHINA AIR (DGR Cargo)
  // ==========================================
  it('applies standard rate for China Normal goods', () => {
    const result = calculateEstimate({
      routeId: 'china-air',
      packages: [{ weight: 30, length: 10, width: 10, height: 10, quantity: 1 }],
      cargoType: 'normal'
    });
    expect(result.chargeableQty).toBe(30);
    expect(result.activeRate).toBe(14);
    expect(result.total).toBe(420); // Matches Brief Example!
  });

  it('applies DGR rate for China Dangerous goods', () => {
    const result = calculateEstimate({
      routeId: 'china-air',
      packages: [{ weight: 50, length: 10, width: 10, height: 10, quantity: 1 }],
      cargoType: 'dgr'
    });
    expect(result.activeRate).toBe(16);
    expect(result.total).toBe(800); // Matches Brief Example!
  });

  // ==========================================
  // 4. SEA FREIGHT (CBM)
  // ==========================================
  it('calculates China Sea based on CBM', () => {
    // Brief Example: 0.5 CBM
    const result = calculateEstimate({
      routeId: 'china-sea',
      packages: [{ weight: 100, length: 100, width: 50, height: 50, quantity: 2 }] // Vol = 0.5 CBM
    });
    expect(result.chargeableQty).toBe(0.5);
    expect(result.total).toBe(34500); // 0.5 * 69,000 = 34,500. Matches Brief Example!
  });

  it('uses CBM override if provided', () => {
    const result = calculateEstimate({
      routeId: 'uae-sea',
      packages: [], 
      cbmOverride: 2
    });
    expect(result.chargeableQty).toBe(2);
    expect(result.total).toBe(170000); // 2 * 85,000. Matches Brief Example!
  });

  // ==========================================
  // 5. EDGE CASES & BUG CATCHING
  // ==========================================
  it('multiplies weight by quantity correctly', () => {
    const result = calculateEstimate({
      routeId: 'usa-air',
      packages: [{ weight: 10, length: 10, width: 10, height: 10, quantity: 2 }]
    });
    expect(result.chargeableQty).toBe(20); // 10kg * 2
    expect(result.total).toBe(380); // 20 * $19
  });

  it('catches the India math error in the brief', () => {
    // The brief says 20kg * $10 = $20 (which is wrong). 
    // This test ensures our code does the correct math (20 * 10 = 200).
    const result = calculateEstimate({
      routeId: 'india-air',
      packages: [{ weight: 20, length: 10, width: 10, height: 10, quantity: 1 }]
    });
    expect(result.total).toBe(200); 
  });

  it('throws an error for an invalid route', () => {
    expect(() => {
      calculateEstimate({ routeId: 'mars-air', packages: [] });
    }).toThrow('Invalid route');
  });
});