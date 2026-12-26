import sedanImg from '../assets/images/hanvitha_sedan_1798216403342.webp';
import auraImg from '../assets/images/hanvitha_aura_1798218606815.webp';
import toyotaSedanImg from '../assets/images/hanvitha_toyota_sedan_1798218605647.webp';
import ertigaImg from '../assets/images/hanvitha_ertiga_1798216401615.webp';
import innovaImg from '../assets/images/hanvitha_innova_1798216403239.webp';
import crystaImg from '../assets/images/hanvitha_crysta_1798216404644.webp';
import weddingImg from '../assets/images/hanvitha_wedding_car_1798216401493.webp';
import airportImg from '../assets/images/hanvitha_airport_drop_1798216405642.webp';
import pkgLocalImg from '../assets/images/pkg_local_rentals_1798218828068.webp';
import pkgOneWayImg from '../assets/images/pkg_one_way_1798218829262.webp';
import pkgRoundTripImg from '../assets/images/pkg_round_trips_1798218828664.webp';
import pkgAirportImg from '../assets/images/pkg_airport_transfers_1798218829242.webp';
import pkgMarriageImg from '../assets/images/pkg_marriage_functions_1798218830130.webp';

/**
 * SINGLE SOURCE OF TRUTH for Hanvitha Car Travels pricing, vehicles, and service imagery.
 * Changing any number here updates every table, card, modal, and WhatsApp enquiry message site-wide.
 *
 * STRICT BUSINESS RULES:
 * - Only 4 vehicle categories exist: Sedan, Ertiga, Innova, Crysta.
 * - All supplied fares are exact Indian Rupee (₹) rates. Do not round or invent extra charges.
 * - Round trips and marriage/function packages are negotiable (no fixed prices).
 * - Vijayawada – Gannavaram Airport package is DROP ONLY.
 */

export type FleetKey = 'sedan' | 'ertiga' | 'innova' | 'crysta';

export const FLEET_ORDER: readonly FleetKey[] = ['sedan', 'ertiga', 'innova', 'crysta'] as const;

export const FLEET_COLUMN_LABELS: Record<FleetKey, string> = {
  sedan: 'Sedan',
  ertiga: 'Ertiga',
  innova: 'Innova',
  crysta: 'Crysta',
};

export interface FleetModelOption {
  name: string;
  shortLabel?: string;
  image: string;
  imageAlt: string;
}

export interface FleetCategory {
  key: FleetKey;
  name: string;
  shortName: string;
  image: string;
  imageAlt: string;
  capacityLabel: string;
  description: string;
  availablePackages: string[];
  models?: FleetModelOption[];
}

export const SERVICE_MEDIA = {
  hero: '/images/hero-highway.jpg',
  localCard: pkgLocalImg,
  oneWayCard: pkgOneWayImg,
  roundTripCard: pkgRoundTripImg,
  airportCard: pkgAirportImg,
  marriageCard: pkgMarriageImg,
  wedding: weddingImg,
  airport: airportImg,
  aboutInterior: '/images/about-interior.jpg',
};

export const SEDAN_MODELS: FleetModelOption[] = [
  {
    name: 'Swift Dzire',
    shortLabel: 'Dzire',
    image: sedanImg,
    imageAlt: 'White Maruti Swift Dzire sedan for local and outstation car rentals in Vijayawada, Andhra Pradesh',
  },
  {
    name: 'Hyundai Aura',
    shortLabel: 'Aura',
    image: auraImg,
    imageAlt: 'Pearl white Hyundai Aura sedan for Vijayawada airport drops and one-way cab trips',
  },
  {
    name: 'Toyota Etios Sedan',
    shortLabel: 'Toyota',
    image: toyotaSedanImg,
    imageAlt: 'Silver-white Toyota Etios sedan available with Hanvitha Car Travels in Vijayawada',
  },
];

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    key: 'sedan',
    name: 'Sedan',
    shortName: 'Sedan',
    image: sedanImg,
    imageAlt: 'White Swift Dzire Sedan car rental for local travel, Vijayawada airport transfers, and one-way trips',
    capacityLabel: 'Swift Dzire · Hyundai Aura · Toyota Etios Sedan',
    description:
      'Choose from Swift Dzire, Hyundai Aura, or Toyota Etios Sedan—economical and comfortable for city travel, airport drops, and highway one-way trips.',
    availablePackages: [
      'Local Rentals (4 Hr / 8 Hr)',
      'Outstation One-Way',
      'Outstation Round Trips',
      'Airport Transfers',
      'Marriage & Functions',
    ],
    models: SEDAN_MODELS,
  },
  {
    key: 'ertiga',
    name: 'Ertiga',
    shortName: 'Ertiga',
    image: ertigaImg,
    imageAlt: 'Silver-white Maruti Ertiga family MUV for outstation car rentals from Vijayawada, Andhra Pradesh',
    capacityLabel: 'Spacious family MUV (confirm seating on call)',
    description:
      'Practical three-row family vehicle suited for group outstation journeys, temple visits, weddings, and airport transfers with luggage.',
    availablePackages: [
      'Local Rentals (4 Hr / 8 Hr)',
      'Outstation One-Way',
      'Outstation Round Trips',
      'Airport Transfers',
      'Marriage & Functions',
    ],
  },
  {
    key: 'innova',
    name: 'Innova',
    shortName: 'Innova',
    image: innovaImg,
    imageAlt: 'Silver Toyota Innova MPV for Vijayawada to Vizag, Tirupati, and Hyderabad taxi trips',
    capacityLabel: 'Long-distance family MPV (confirm seating on call)',
    description:
      'Dependable, roomy touring MPV preferred by families and groups for comfortable long-distance Andhra Pradesh and Telangana travel.',
    availablePackages: [
      'Local Rentals (4 Hr / 8 Hr)',
      'Outstation One-Way',
      'Outstation Round Trips',
      'Airport Transfers',
      'Marriage & Functions',
    ],
  },
  {
    key: 'crysta',
    name: 'Innova Crysta',
    shortName: 'Crysta',
    image: crystaImg,
    imageAlt: 'Pearl white Toyota Innova Crysta premium MPV for marriage, function, and outstation rentals in Vijayawada',
    capacityLabel: 'Premium touring MPV (confirm seating on call)',
    description:
      'Our most refined touring option with extra legroom and quiet highway ride quality—ideal for VIP guests, weddings, and long journeys.',
    availablePackages: [
      'Local Rentals (4 Hr / 8 Hr)',
      'Outstation One-Way',
      'Outstation Round Trips',
      'Airport Transfers',
      'Marriage & Functions',
    ],
  },
];

export type FareMatrix = Record<FleetKey, number>;

export interface OneWayRoute {
  id: string;
  route: string;
  from: string;
  to: string;
  fares: FareMatrix;
  popular?: boolean;
}

/**
 * Exact supplied Outstation One-Way Fares from Vijayawada (₹).
 */
export const ONE_WAY_ROUTES: OneWayRoute[] = [
  {
    id: 'guntur',
    route: 'Vijayawada to Guntur',
    from: 'Vijayawada',
    to: 'Guntur',
    fares: { sedan: 1600, ertiga: 2200, innova: 2800, crysta: 3200 },
    popular: true,
  },
  {
    id: 'eluru',
    route: 'Vijayawada to Eluru',
    from: 'Vijayawada',
    to: 'Eluru',
    fares: { sedan: 1800, ertiga: 2500, innova: 3300, crysta: 3800 },
    popular: true,
  },
  {
    id: 'bhimavaram',
    route: 'Vijayawada to Bhimavaram',
    from: 'Vijayawada',
    to: 'Bhimavaram',
    fares: { sedan: 3500, ertiga: 4600, innova: 5500, crysta: 6800 },
  },
  {
    id: 'rajahmundry',
    route: 'Vijayawada to Rajahmundry',
    from: 'Vijayawada',
    to: 'Rajahmundry',
    fares: { sedan: 3300, ertiga: 4500, innova: 5700, crysta: 6700 },
    popular: true,
  },
  {
    id: 'vizag',
    route: 'Vijayawada to Vizag',
    from: 'Vijayawada',
    to: 'Vizag',
    fares: { sedan: 7000, ertiga: 8500, innova: 9500, crysta: 10500 },
    popular: true,
  },
  {
    id: 'tirupati',
    route: 'Vijayawada to Tirupati',
    from: 'Vijayawada',
    to: 'Tirupati',
    fares: { sedan: 8000, ertiga: 9500, innova: 11000, crysta: 12500 },
    popular: true,
  },
  {
    id: 'hyderabad',
    route: 'Vijayawada to Hyderabad',
    from: 'Vijayawada',
    to: 'Hyderabad',
    fares: { sedan: 5500, ertiga: 7000, innova: 8000, crysta: 9000 },
    popular: true,
  },
  {
    id: 'chennai',
    route: 'Vijayawada to Chennai',
    from: 'Vijayawada',
    to: 'Chennai',
    fares: { sedan: 8000, ertiga: 9500, innova: 11000, crysta: 13000 },
    popular: true,
  },
  {
    id: 'machilipatnam',
    route: 'Vijayawada to Machilipatnam',
    from: 'Vijayawada',
    to: 'Machilipatnam',
    fares: { sedan: 2000, ertiga: 2800, innova: 3600, crysta: 4300 },
  },
  {
    id: 'khammam',
    route: 'Vijayawada to Khammam',
    from: 'Vijayawada',
    to: 'Khammam',
    fares: { sedan: 3800, ertiga: 4700, innova: 5400, crysta: 6200 },
  },
  {
    id: 'ongole',
    route: 'Vijayawada to Ongole',
    from: 'Vijayawada',
    to: 'Ongole',
    fares: { sedan: 3500, ertiga: 5000, innova: 5500, crysta: 6500 },
  },
  {
    id: 'kakinada',
    route: 'Vijayawada to Kakinada',
    from: 'Vijayawada',
    to: 'Kakinada',
    fares: { sedan: 4500, ertiga: 6000, innova: 6700, crysta: 7500 },
  },
];

export interface LocalPackage {
  id: string;
  title: string;
  hoursLabel: string;
  kmLabel: string;
  summary: string;
  fares: FareMatrix;
}

/**
 * Exact supplied Local Rental Packages in Vijayawada (₹).
 * Do not invent extra-hour or extra-kilometre rates.
 */
export const LOCAL_PACKAGES: LocalPackage[] = [
  {
    id: 'local-4h-40km',
    title: '4 Hours / 40 KM',
    hoursLabel: '4 Hours',
    kmLabel: '40 KM',
    summary: 'Ideal for short city errands, local meetings, shopping, or temple visits in Vijayawada.',
    fares: { sedan: 1600, ertiga: 2400, innova: 2700, crysta: 3200 },
  },
  {
    id: 'local-8h-80km',
    title: '8 Hours / 80 KM',
    hoursLabel: '8 Hours',
    kmLabel: '80 KM',
    summary: 'Ideal for full-day city travel, sightseeing, family visits, or multiple local stops.',
    fares: { sedan: 2200, ertiga: 3000, innova: 3500, crysta: 4000 },
  },
];

export interface AirportPackage {
  id: string;
  title: string;
  serviceLabel: string;
  note: string;
  dropOnly: boolean;
  fares: FareMatrix;
}

/**
 * Exact supplied Airport Transfer Packages (₹).
 * Keep the two airport services strictly separate — Vijayawada – Gannavaram Airport is DROP ONLY.
 */
export const AIRPORT_PACKAGES: AirportPackage[] = [
  {
    id: 'gannavaram-to-guntur',
    title: 'Gannavaram Airport to Guntur',
    serviceLabel: 'Airport Transfer',
    note: 'Direct car transfer from Gannavaram Airport (Vijayawada) to Guntur.',
    dropOnly: false,
    fares: { sedan: 1700, ertiga: 2500, innova: 3200, crysta: 3700 },
  },
  {
    id: 'vijayawada-to-gannavaram-drop',
    title: 'Vijayawada – Gannavaram Airport',
    serviceLabel: 'Airport Drop Only',
    note: 'This package rate is strictly for Airport Drop Only from Vijayawada near Gannavaram Airport.',
    dropOnly: true,
    fares: { sedan: 800, ertiga: 1300, innova: 1600, crysta: 2000 },
  },
];

export function getFleetByKey(key: FleetKey): FleetCategory {
  return FLEET_CATEGORIES.find((f) => f.key === key) ?? FLEET_CATEGORIES[0];
}
