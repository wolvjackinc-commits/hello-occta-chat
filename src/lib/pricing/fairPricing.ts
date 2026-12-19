/**
 * Fair Broadband Pricing — client-safe constants and types.
 *
 * IMPORTANT: This file holds DEFAULT display values used only when the
 * server-side resolver is unavailable. The authoritative numbers come from
 * `platform_settings.fair_pricing` via the `resolve-build-plan-price` edge
 * function. Never run margin / supplier-cost maths in the browser.
 */

export type SpeedBucket = 'essential' | 'superfast' | 'ultrafast' | 'gigabit';

/**
 * Public broadband bands. OCCTA presents four customer-facing speed bands:
 * Essential, Superfast, Ultrafast and Gigabit. Supplier products remain
 * resolved server-side and may differ by address/network availability.
 */
export const PUBLIC_SPEED_BUCKETS = ['essential', 'superfast', 'ultrafast', 'gigabit'] as const;
export type PublicSpeedBucket = typeof PUBLIC_SPEED_BUCKETS[number];

/** Maps a pricing bucket onto the public band a customer may see. */
export function toPublicBucket(b: SpeedBucket): PublicSpeedBucket {
  return b;
}
export type PlanTerm = 'price_lock_24' | 'flex_30';
export type RouterChoice = 'own' | 'standard' | 'premium' | 'business';
export type RouterPaymentType = 'none' | 'one_off' | 'monthly';
export type SetupChoice = 'remote' | 'standard' | 'engineer' | 'complex';

export interface AddonChoice {
  id: 'priority_support' | 'static_ip' | 'digital_voice' | 'paper_billing';
  enabled: boolean;
}

/**
 * Resolver starting prices (fallback defaults and test fixtures). These are NOT
 * what customers pay: the margin check auto-bumps them against supplier cost,
 * and the database's governed headline has moved on (Giacom V4, Aug 2026).
 * Advertise prices from chargedPrices.ts instead.
 * Starting headline prices (incl. VAT, residential):
 *   Essential up to 80    — PL24 £34.99 / Flex £36.99
 *   Superfast up to 330   — PL24 £39.99 / Flex £40.99 (resolver may bump to £41.99)
 *   Ultrafast up to 550   — PL24 £50.99 / Flex £51.99
 *   Gigabit up to 1000    — PL24 £54.99 / Flex £55.99
 * The server-side margin resolver remains authoritative and may auto-bump a
 * displayed price when the selected supplier product requires it.
 */
export const FAIR_PRICING_DEFAULTS = {
  headline: {
    essential: { lock24: 34.99, flex30: 36.99 },
    superfast: { lock24: 39.99, flex30: 40.99 },
    ultrafast: { lock24: 50.99, flex30: 51.99 },
    gigabit:   { lock24: 54.99, flex30: 55.99 },
  },
  router: {
    standardOneOff: 94.99, standardMonthly: 4.99,
    premiumOneOff: 129.99, premiumMonthly: 7.99,
  },
  setup: { remote: 0, standard: 49.99, engineer: 134.99 },
  addons: {
    priorityMonthly: 6.99,
    staticIpMonthly: 5.00,
    // Must equal voiceProducts 'home-phone-payg' retailMonthly (catalogue.ts),
    // the Digital Voice price shown on marketing pages.
    digitalVoiceMonthly: 4.95,
    paperBillingMonthly: 2.50,
  },
} as const;

export const SPEED_BUCKET_META: Record<SpeedBucket, {
  title: string;
  speedRange: string;
  tagline: string;
  badges: string[];
}> = {
  essential: {
    title: 'Essential Fibre',
    speedRange: 'Up to 80Mbps',
    tagline: 'Reliable everyday broadband for browsing, email and streaming.',
    badges: [
      'Price Lock 24 available',
      'Flex 30 rolling available',
      'Bring your own router for £0',
      'Router options at checkout',
      'Setup from £0 where available',
      'Final price confirmed before order',
    ],
  },
  superfast: {
    title: 'Superfast Fibre',
    speedRange: 'Up to 330Mbps',
    tagline: 'Great for streaming, home working and busy households.',
    badges: [
      'Price Lock or Flex 30',
      'No forced router bundle',
      'First bill preview',
      'Optional priority support',
      'Final price confirmed before order',
    ],
  },
  ultrafast: {
    title: 'Ultrafast Fibre',
    speedRange: 'Up to 550Mbps',
    tagline: 'Built for busy homes that need more speed and headroom.',
    badges: [
      'Bring your own router or add premium WiFi',
      'Full fibre speeds up to 550Mbps where available',
      'Static IP available on selected services',
      'Clear setup and add-on pricing',
      'Final price confirmed before order',
    ],
  },
  gigabit: {
    title: 'Gigabit Fibre',
    speedRange: 'Up to 1000Mbps',
    tagline: 'Our highest speed band for demanding homes and heavy usage.',
    badges: [
      'Full fibre speeds up to 1000Mbps where available',
      'Static IP available on selected services',
      'Bring your own router or add premium WiFi',
      'Final price confirmed before order',
    ],
  },
};

export const PRICE_LOCK_WORDING =
  'Your monthly broadband price stays the same for the agreed Price Lock term. Optional add-ons, usage charges, services added later, or charges outside the Price Lock scope may change only where shown or agreed.';

export const FLEX_30_WORDING =
  '30-day rolling broadband where available. If your monthly broadband price needs to change, we tell you first and you can leave before the change.';

export const FROM_PRICE_DISCLOSURE =
  'From prices depend on address availability, selected plan type, router choice, setup type and margin-safe availability. Final charges are confirmed before order.';

export const FIRST_BILL_PROMISE =
  'If it is not shown in your Contract Summary, we do not add it without your agreement.';
