import { siteConfig } from '../config/siteConfig';
import {
  AIRPORT_PACKAGES,
  FLEET_CATEGORIES,
  LOCAL_PACKAGES,
  ONE_WAY_ROUTES,
} from '../data/pricing';
import { FAQS } from '../data/faqs';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Resolves the canonical site origin:
 * 1. Explicit `VITE_SITE_URL` env var (set at deploy time for custom domain)
 * 2. Explicit `siteConfig.siteUrl`
 * 3. Current browser origin (`window.location.origin`)
 */
export function getCanonicalOrigin(): string {
  const envUrl = (import.meta.env.VITE_SITE_URL ?? '').trim();
  const configured = (envUrl || siteConfig.siteUrl || '').trim().replace(/\/+$/, '');
  if (configured) return configured;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return '';
}

export function buildAbsoluteUrl(path: string, origin = getCanonicalOrigin()): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return origin ? `${origin}${cleanPath}` : cleanPath;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[], origin = getCanonicalOrigin()) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path, origin),
    })),
  };
}

/**
 * Core factual LocalBusiness + AutoRental schema built strictly from verified
 * Hanvitha Car Travels data. Intentionally omits streetAddress, geo,
 * aggregateRating, reviews, openingHours, and email because none are verified.
 */
export function buildLocalBusinessSchema(origin = getCanonicalOrigin()) {
  const businessId = `${origin || ''}/#business`;
  return {
    '@type': ['LocalBusiness', 'AutoRental'],
    '@id': businessId,
    name: siteConfig.brandName,
    alternateName: siteConfig.teluguName,
    description: siteConfig.footerDescription,
    slogan: siteConfig.tagline,
    url: origin || '/',
    image: buildAbsoluteUrl(siteConfig.ogImagePath, origin),
    logo: buildAbsoluteUrl('/favicon.svg', origin),
    telephone: [siteConfig.contacts[0].e164, siteConfig.contacts[1].e164],
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Vijayawada' },
      { '@type': 'City', name: 'Guntur' },
      { '@type': 'Airport', name: 'Vijayawada Airport (Gannavaram)' },
      { '@type': 'City', name: 'Eluru' },
      { '@type': 'City', name: 'Bhimavaram' },
      { '@type': 'City', name: 'Rajahmundry' },
      { '@type': 'City', name: 'Kakinada' },
      { '@type': 'City', name: 'Visakhapatnam' },
      { '@type': 'City', name: 'Tirupati' },
      { '@type': 'City', name: 'Ongole' },
      { '@type': 'City', name: 'Machilipatnam' },
      { '@type': 'City', name: 'Khammam' },
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'State', name: 'Andhra Pradesh' },
    ],
    contactPoint: siteConfig.contacts.map((c) => ({
      '@type': 'ContactPoint',
      telephone: c.e164,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'te'],
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Car Rental & Travel Services from Vijayawada',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Local Car Rentals in Vijayawada',
          itemListElement: LOCAL_PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            name: `Local Car Rental ${pkg.title} (Sedan)`,
            price: String(pkg.fares.sedan),
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: `Local Car Rental – ${pkg.title} in Vijayawada`,
              description: pkg.summary,
              areaServed: 'Vijayawada, Andhra Pradesh',
            },
          })),
        },
        {
          '@type': 'OfferCatalog',
          name: 'Outstation One-Way Car Rental Fares from Vijayawada',
          itemListElement: ONE_WAY_ROUTES.map((route) => ({
            '@type': 'Offer',
            name: `${route.route} One-Way Cab (Sedan)`,
            price: String(route.fares.sedan),
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: `${route.route} One-Way Taxi`,
              description: `Fixed one-way car rental from ${route.from} to ${route.to} across Sedan, Ertiga, Innova, and Innova Crysta.`,
              areaServed: [route.from, route.to],
            },
          })),
        },
        {
          '@type': 'OfferCatalog',
          name: 'Vijayawada Airport Transfers (Gannavaram Airport)',
          itemListElement: AIRPORT_PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            name: `${pkg.title} (${pkg.serviceLabel}, Sedan)`,
            price: String(pkg.fares.sedan),
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: `${pkg.title} – ${pkg.serviceLabel}`,
              description: pkg.note,
            },
          })),
        },
        {
          '@type': 'Offer',
          name: 'Outstation Round Trips from Vijayawada',
          itemOffered: {
            '@type': 'Service',
            name: 'Outstation Round Trip Car Rentals',
            description:
              'Negotiable round-trip car rentals from Vijayawada for family travel, temple visits, and multi-day journeys.',
          },
        },
        {
          '@type': 'Offer',
          name: 'Marriage and Function Car Rentals in Vijayawada',
          itemOffered: {
            '@type': 'Service',
            name: 'Marriage and Function Car Packages',
            description:
              'Negotiable wedding, family function, and guest transportation car rentals across Vijayawada and nearby destinations.',
          },
        },
      ],
    },
  };
}

export function buildWebSiteSchema(origin = getCanonicalOrigin()) {
  return {
    '@type': 'WebSite',
    '@id': `${origin || ''}/#website`,
    name: `${siteConfig.brandName} – Vijayawada`,
    alternateName: siteConfig.teluguName,
    url: origin || '/',
    inLanguage: 'en-IN',
    publisher: { '@id': `${origin || ''}/#business` },
  };
}

export function buildHomeGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [buildWebSiteSchema(origin), buildLocalBusinessSchema(origin)],
  };
}

export function buildVehiclesGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(origin),
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Vehicles & Pricing', path: '/vehicles' },
        ],
        origin
      ),
      {
        '@type': 'ItemList',
        name: 'Hanvitha Car Travels Fleet in Vijayawada',
        itemListElement: FLEET_CATEGORIES.map((fleet, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Service',
            name: `${fleet.name} Car Rental in Vijayawada`,
            description: fleet.description,
            image: buildAbsoluteUrl(fleet.image, origin),
            provider: { '@id': `${origin || ''}/#business` },
            areaServed: 'Vijayawada, Andhra Pradesh',
          },
        })),
      },
    ],
  };
}

export function buildPackagesGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(origin),
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Packages & Pricing', path: '/packages' },
        ],
        origin
      ),
    ],
  };
}

export function buildBookingGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(origin),
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Enquire Now', path: '/book' },
        ],
        origin
      ),
    ],
  };
}

export function buildAboutGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(origin),
      {
        '@type': 'AboutPage',
        name: `About ${siteConfig.brandName} – Vijayawada, Andhra Pradesh`,
        url: buildAbsoluteUrl('/about', origin),
        about: { '@id': `${origin || ''}/#business` },
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ],
        origin
      ),
    ],
  };
}

export function buildFAQGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ],
        origin
      ),
    ],
  };
}

export function buildContactGraph() {
  const origin = getCanonicalOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(origin),
      {
        '@type': 'ContactPage',
        name: `Contact ${siteConfig.brandName} – Vijayawada, Andhra Pradesh`,
        url: buildAbsoluteUrl('/contact', origin),
        mainEntity: { '@id': `${origin || ''}/#business` },
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ],
        origin
      ),
    ],
  };
}
