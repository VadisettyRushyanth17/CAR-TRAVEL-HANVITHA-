export interface BusinessContact {
  id: 'primary' | 'secondary';
  label: string;
  shortLabel: string;
  whatsappLabel: string;
  display: string;
  formatted: string;
  digits: string; // 10-digit Indian number
  e164: string; // +91XXXXXXXXXX
  waNumber: string; // 91XXXXXXXXXX
  telHref: string;
}

/**
 * Central Business Configuration for Hanvitha Car Travels, Vijayawada.
 * Update contact numbers, policies, or SEO domain here to reflect everywhere automatically.
 */
export const siteConfig = {
  brandName: 'Hanvitha Car Travels',
  brandNameUpper: 'HANVITHA CAR TRAVELS',
  shortBrandName: 'Hanvitha',
  teluguName: 'హన్విత కార్ ట్రావెల్స్',
  tagline: 'Your Journey, Our Responsibility.',
  heroHeadline: 'Your Journey, Our Responsibility.',
  heroSubtext:
    'Reliable Car Rentals from Vijayawada for Local Travel, Outstation Journeys, Airport Transfers, and Special Occasions.',
  footerDescription:
    'Hanvitha Car Travels provides local car rentals, outstation one-way trips, round-trip travel, airport transfers, and marriage & function car packages from Vijayawada, Andhra Pradesh.',

  city: 'Vijayawada',
  state: 'Andhra Pradesh',
  country: 'India',

  // Real street address intentionally left blank — only displayed if verified and configured.
  address: '',
  googleMapsEmbedUrl: '',
  email: '',
  operatingHours: '',

  // Dual verified business contacts shown across header, pricing, contact, and footer
  contacts: [
    {
      id: 'primary',
      label: 'Call 1',
      shortLabel: '8919587083',
      whatsappLabel: 'WhatsApp 1',
      display: '8919587083',
      formatted: '+91 89195 87083',
      digits: '8919587083',
      e164: '+918919587083',
      waNumber: '918919587083',
      telHref: 'tel:+918919587083',
    },
    {
      id: 'secondary',
      label: 'Call 2',
      shortLabel: '8332996729',
      whatsappLabel: 'WhatsApp 2',
      display: '8332996729',
      formatted: '+91 83329 96729',
      digits: '8332996729',
      e164: '+918332996729',
      waNumber: '918332996729',
      telHref: 'tel:+918332996729',
    },
  ] as readonly BusinessContact[],

  // Legacy single-number convenience getters mapped to primary contact
  phoneNumber: '+91 89195 87083',
  whatsappNumber: '918919587083',

  // Social links (only displayed when provided)
  socialLinks: {
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
  },

  enquiryApiEndpoint: '',
  // Set your final custom domain here OR via VITE_SITE_URL in your deployment environment (no trailing slash).
  siteUrl: 'https://hanvithacartravels.com',
  ogImagePath: '/images/og-hanvitha.jpg',
  ogImageAlt: 'Hanvitha Car Travels Vijayawada highway car rental service',

  serviceRegions: [
    'Vijayawada',
    'Guntur',
    'Gannavaram Airport',
    'Eluru & Bhimavaram',
    'Rajahmundry & Kakinada',
    'Visakhapatnam (Vizag)',
    'Tirupati & Ongole',
    'Machilipatnam',
    'Hyderabad & Khammam',
    'Chennai',
  ],

  pricingNotice:
    'All displayed rates are in Indian Rupees (₹) for the listed routes and packages. Final availability, tolls, parking, and trip specifics are confirmed directly when you call or message us on WhatsApp.',

  negotiationNotice:
    'This is a direct enquiry and discussion-based service. No online payment or instant confirmation is taken on this website.',

  policies: {
    cancellation:
      'Booking confirmation, schedule changes, and cancellation details are discussed directly with our team when confirming your trip.',
    payment:
      'No online payment is collected on this website. Final fare and payment mode are agreed directly by phone or WhatsApp.',
    privacy:
      'Any trip details you enter in enquiry forms stay in your browser and are formatted directly into a WhatsApp message to our team.',
  },
} as const;

export function getPrimaryContact(): BusinessContact {
  return siteConfig.contacts[0];
}

export function getSecondaryContact(): BusinessContact {
  return siteConfig.contacts[1];
}

export function hasConfiguredWhatsApp(): boolean {
  return siteConfig.contacts.some((c) => c.waNumber.replace(/\D/g, '').length >= 10);
}

export function hasConfiguredPhone(): boolean {
  return siteConfig.contacts.length > 0;
}

export function getSanitizedPhoneHref(): string {
  return siteConfig.contacts[0].telHref;
}
