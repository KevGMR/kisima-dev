/**
 * src/config/calculator.ts
 * ===========================================================================
 * Shipping calculator configuration and pure calculation logic.
 *
 * ⚠️  CRITICAL — READ BEFORE EDITING RATES  ⚠️
 * ---------------------------------------------------------------------------
 * Volumetric divisor (6,000) is PROVISIONAL and must be confirmed by
 * Operations before production pricing. All rates below are from the
 * Kisima handwritten pricing sheet (16 Nov 2026) and should be re-verified
 * before launch.
 * ===========================================================================
 */

import { z } from "zod";

/* ---------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------- */

export type ShippingMode = "air" | "sea";
export type Direction = "import" | "export";
export type CargoType = "normal" | "dgr" | "unsure";

export interface RouteRate {
  id: string;
  direction: Direction;
  counterpartSlug: string;
  label: string;
  mode: ShippingMode;
  currency: string;
  rate: number;
  rateRestricted?: number;
  minimumCharge: number;
  /** Handling fee applied ONCE per shipment. */
  handlingFee: number;
  /** Per-phone fee (only Dubai air currently). */
  phoneFee?: number;
  /** Whether phone count field should be shown. */
  requiresPhoneCount?: boolean;
  /** Whether cargo classification (normal/dgr/unsure) should be shown. */
  requiresCargoType?: boolean;
  volumetricDivisor: number;
  transit: { minDays: number; maxDays: number; display: string };
  effectiveFrom: string;
  effectiveTo: string;
  active: boolean;
  isExpress?: boolean;
}

/* ---------------------------------------------------------------------------
 * Route rate table (corrected from the Developer Brief)
 * ------------------------------------------------------------------------- */

export const routeRates: Record<string, RouteRate> = {
  /* ===== IMPORTS INTO KENYA ===== */

  "import-uk-air": {
    id: "import-uk-air",
    direction: "import",
    counterpartSlug: "uk",
    label: "UK → Kenya (Air)",
    mode: "air",
    currency: "GBP",
    rate: 7.5,
    minimumCharge: 0,
    handlingFee: 25,
    volumetricDivisor: 6000,
    transit: { minDays: 3, maxDays: 4, display: "3–4 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-uk-sea": {
    id: "import-uk-sea",
    direction: "import",
    counterpartSlug: "uk",
    label: "UK → Kenya (Sea)",
    mode: "sea",
    currency: "GBP",
    rate: 2.7, // per kg, not CBM — as per brief
    minimumCharge: 0,
    handlingFee: 15,
    volumetricDivisor: 0,
    transit: { minDays: 30, maxDays: 45, display: "30–45 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-uae-air": {
    id: "import-uae-air",
    direction: "import",
    counterpartSlug: "uae",
    label: "Dubai → Kenya (Air)",
    mode: "air",
    currency: "USD",
    rate: 10,
    minimumCharge: 0,
    handlingFee: 0,
    phoneFee: 20,
    requiresPhoneCount: true,
    volumetricDivisor: 6000,
    transit: { minDays: 4, maxDays: 5, display: "4–5 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-uae-sea": {
    id: "import-uae-sea",
    direction: "import",
    counterpartSlug: "uae",
    label: "Dubai → Kenya (Sea)",
    mode: "sea",
    currency: "KES",
    rate: 85000, // per CBM
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 0,
    transit: { minDays: 40, maxDays: 40, display: "40 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-china-air": {
    id: "import-china-air",
    direction: "import",
    counterpartSlug: "china",
    label: "China → Kenya (Air)",
    mode: "air",
    currency: "USD",
    rate: 14,
    rateRestricted: 16, // DGR
    minimumCharge: 0,
    handlingFee: 0,
    requiresCargoType: true,
    volumetricDivisor: 6000,
    transit: { minDays: 7, maxDays: 10, display: "7–10 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-china-sea": {
    id: "import-china-sea",
    direction: "import",
    counterpartSlug: "china",
    label: "China → Kenya (Sea)",
    mode: "sea",
    currency: "KES",
    rate: 69000, // per CBM
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 0,
    transit: { minDays: 45, maxDays: 45, display: "45 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-usa-air": {
    id: "import-usa-air",
    direction: "import",
    counterpartSlug: "usa",
    label: "USA → Kenya (Air)",
    mode: "air",
    currency: "USD",
    rate: 19,
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 6000,
    transit: { minDays: 7, maxDays: 7, display: "7 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-south-africa-air": {
    id: "import-south-africa-air",
    direction: "import",
    counterpartSlug: "south-africa",
    label: "South Africa → Kenya (Air)",
    mode: "air",
    currency: "USD",
    rate: 10,
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 6000,
    transit: { minDays: 3, maxDays: 4, display: "3–4 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-india-air": {
    id: "import-india-air",
    direction: "import",
    counterpartSlug: "india",
    label: "India → Kenya (Air)",
    mode: "air",
    currency: "USD",
    rate: 10,
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 6000,
    transit: { minDays: 4, maxDays: 6, display: "4–6 working days" },
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
  },
  "import-uk-express-air": {
    id: "import-uk-express-air",
    direction: "import",
    counterpartSlug: "uk",
    label: "UK → Kenya (Next-Day Express)",
    mode: "air",
    currency: "GBP",
    rate: 0, // unsupported until approved
    minimumCharge: 0,
    handlingFee: 0,
    volumetricDivisor: 6000,
    transit: { minDays: 1, maxDays: 2, display: "Next-day (subject to cut-off)" },
    effectiveFrom: "",
    effectiveTo: "",
    active: false, // hidden — routes to custom quote
    isExpress: true,
  },
};

/* ---------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------- */

export function activeRouteRates(): RouteRate[] {
  return Object.values(routeRates).filter((r) => r.active);
}

export function activeRoutesByDirection(direction: Direction): RouteRate[] {
  return Object.values(routeRates).filter((r) => r.active && r.direction === direction);
}

export function getRouteRate(id: string): RouteRate | undefined {
  const r = routeRates[id];
  return r && r.active ? r : undefined;
}

/* ---------------------------------------------------------------------------
 * Input types
 * ------------------------------------------------------------------------- */

export interface PackageInput {
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  quantity: number;
  declaredValue?: number;
}

export interface CalculatorInputs {
  packages: PackageInput[];
  phoneCount?: number;
  cargoType?: CargoType;
  /** Optional total CBM override for sea freight. */
  totalCbmOverride?: number;
}

/* ---------------------------------------------------------------------------
 * Weight / volume calculations
 * ------------------------------------------------------------------------- */

export interface ChargeableBreakdown {
  actualWeightKg: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  cbm: number;
}

export function calcAirChargeable(pkg: PackageInput, divisor: number): ChargeableBreakdown {
  if (divisor <= 0) throw new Error("Air freight requires a positive volumetric divisor.");
  const actualWeightKg = pkg.weightKg * pkg.quantity;
  const volumetricWeightKg = (pkg.lengthCm * pkg.widthCm * pkg.heightCm * pkg.quantity) / divisor;
  const chargeableWeightKg = Math.max(actualWeightKg, volumetricWeightKg);
  const cbm = (pkg.lengthCm * pkg.widthCm * pkg.heightCm * pkg.quantity) / 1_000_000;
  return { actualWeightKg, volumetricWeightKg, chargeableWeightKg, cbm };
}

export function calcSeaCBM(pkg: PackageInput): ChargeableBreakdown {
  const cbm = (pkg.lengthCm / 100) * (pkg.widthCm / 100) * (pkg.heightCm / 100) * pkg.quantity;
  return {
    actualWeightKg: pkg.weightKg * pkg.quantity,
    volumetricWeightKg: 0,
    chargeableWeightKg: pkg.weightKg * pkg.quantity,
    cbm,
  };
}

/* ---------------------------------------------------------------------------
 * Result shape
 * ------------------------------------------------------------------------- */

export interface EstimateResult {
  routeId: string;
  direction: Direction;
  mode: ShippingMode;
  currency: string;
  chargeableBasis: "kg" | "CBM";
  chargeableQty: number;
  ratePerUnit: number;
  freight: number;
  handling: number;
  phoneFee: number;
  phoneCount: number;
  cargoType?: CargoType;
  minimumApplied: boolean;
  total: number;
  transitDisplay: string;
  reference: string;
  disclaimer: string;
  /** Optional KES equivalent using centrally managed FX rate. */
  kesEquivalent?: number;
  kesRate?: number;
  kesRateDate?: string;
}

/* ---------------------------------------------------------------------------
 * Main calculation
 * ------------------------------------------------------------------------- */

export function calcEstimate(
  rate: RouteRate,
  inputs: CalculatorInputs,
  fx?: { kesPerUnit: number; date: string }
): EstimateResult {
  const { packages, phoneCount = 0, cargoType = "normal", totalCbmOverride } = inputs;

  // Determine chargeable quantity
  let chargeableQty = 0;
  let actualWeightKg = 0;
  let volumetricWeightKg = 0;
  let cbm = 0;

  for (const pkg of packages) {
    if (rate.mode === "air") {
      const b = calcAirChargeable(pkg, rate.volumetricDivisor);
      actualWeightKg += b.actualWeightKg;
      volumetricWeightKg += b.volumetricWeightKg;
      cbm += b.cbm;
      chargeableQty += b.chargeableWeightKg;
    } else {
      const b = calcSeaCBM(pkg);
      actualWeightKg += b.actualWeightKg;
      cbm += b.cbm;
    }
  }

  if (rate.mode === "sea") {
    chargeableQty = totalCbmOverride ?? cbm;
  }

  // Apply DGR rate if applicable
  let effectiveRate = rate.rate;
  if (rate.requiresCargoType && cargoType === "dgr" && rate.rateRestricted) {
    effectiveRate = rate.rateRestricted;
  }

  // Freight
  const rawFreight = chargeableQty * effectiveRate;
  const minimumApplied = rate.minimumCharge > 0 && rawFreight < rate.minimumCharge;
  const freight = minimumApplied ? rate.minimumCharge : rawFreight;

  // Handling — once per shipment
  const handling = rate.handlingFee;

  // Phone fee (Dubai air)
  const phoneFee = rate.requiresPhoneCount && rate.phoneFee ? phoneCount * rate.phoneFee : 0;

  const total = freight + handling + phoneFee;

  // Optional KES equivalent
  let kesEquivalent: number | undefined;
  if (fx && rate.currency !== "KES") {
    kesEquivalent = total * fx.kesPerUnit;
  }

  return {
    routeId: rate.id,
    direction: rate.direction,
    mode: rate.mode,
    currency: rate.currency,
    chargeableBasis: rate.mode === "air" ? "kg" : "CBM",
    chargeableQty,
    ratePerUnit: effectiveRate,
    freight,
    handling,
    phoneFee,
    phoneCount,
    cargoType: rate.requiresCargoType ? cargoType : undefined,
    minimumApplied,
    total,
    transitDisplay: rate.transit.display,
    reference: generateReference(),
    disclaimer:
      "This estimate is based on the information provided. Final charges are subject to " +
      "cargo verification, applicable customs requirements, additional services and " +
      "current Kisima Cargo shipping rates.",
    kesEquivalent,
    kesRate: fx?.kesPerUnit,
    kesRateDate: fx?.date,
  };
}

export function generateReference(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KC-${stamp}-${rand}`;
}

/* ---------------------------------------------------------------------------
 * Validation
 * ------------------------------------------------------------------------- */

export const packageSchema = z.object({
  weightKg: z.number().positive().max(50_000, "Weight looks unrealistic."),
  lengthCm: z.number().positive().max(2_000, "Length looks unrealistic."),
  widthCm: z.number().positive().max(2_000, "Width looks unrealistic."),
  heightCm: z.number().positive().max(2_000, "Height looks unrealistic."),
  quantity: z.number().int().positive().max(10_000),
  declaredValue: z.number().nonnegative().optional(),
});

export type PackageSchemaInput = z.infer<typeof packageSchema>;

export function validatePackage(input: unknown): string | null {
  const parsed = packageSchema.safeParse(input);
  if (parsed.success) return null;
  return parsed.error.issues[0]?.message ?? "Invalid package details.";
}

/* ---------------------------------------------------------------------------
 * Additional services
 * ------------------------------------------------------------------------- */

export const additionalServices = [
  { id: "supplier-pickup", label: "Supplier pickup", default: false },
  { id: "consolidation", label: "Consolidation", default: false },
  { id: "customs-assistance", label: "Customs assistance", default: false },
  { id: "door-delivery", label: "Door delivery", default: false },
  { id: "insurance-enquiry", label: "Insurance enquiry", default: false },
] as const;

export type AdditionalServiceId = typeof additionalServices[number]["id"];