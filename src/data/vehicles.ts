import type { Vehicle } from '../types';
import { FLEET_CATEGORIES, LOCAL_PACKAGES } from './pricing';

const local4 = LOCAL_PACKAGES[0].fares;
const local8 = LOCAL_PACKAGES[1].fares;

/**
 * Compatibility vehicle list restricted strictly to Hanvitha Car Travels' 4 categories:
 * Sedan, Ertiga, Innova, and Innova Crysta.
 * Uses centralized pricing from ./pricing.ts — no invented per-km or extra-hour rates.
 */
export const VEHICLES: Vehicle[] = FLEET_CATEGORIES.map((f) => ({
  id: f.key,
  name: f.name,
  category:
    f.key === 'sedan'
      ? 'Sedan'
      : f.key === 'ertiga'
        ? 'MUV / Family Car'
        : f.key === 'innova'
          ? 'Innova'
          : 'Innova Crysta',
  exampleModels: `${f.name} category`,
  image: f.image,
  imageAlt: f.imageAlt,
  passengers: f.key === 'sedan' ? 4 : 7,
  luggage: f.key === 'sedan' ? 'Confirm with team' : 'Spacious boot (confirm on call)',
  acAvailable: true,
  acLabel: 'AC',
  fuelType: 'Confirm on enquiry',
  transmission: 'Driver-assisted',
  pricing: {
    hourlyRate: Math.round(local4[f.key] / 4),
    minHours: 4,
    halfDayRate: local4[f.key],
    fullDayRate: local8[f.key],
    outstationPerKm: 0,
    minKmPerDay: 0,
    driverAllowancePerDay: 0,
    extraHourCharge: 0,
    waitingChargePerHour: 0,
  },
  idealFor: f.availablePackages,
  features: [
    'Clean, comfortable private vehicle',
    'Direct phone & WhatsApp coordination',
    'Transparent local, airport & one-way rates',
    'Negotiable round-trip & wedding packages',
  ],
  description: f.description,
  additionalChargesNote:
    'For extra hours, extra distance, round trips, or wedding/function bookings, contact Hanvitha Car Travels directly for a customized quotation.',
}));

export const VEHICLE_CATEGORIES = ['All', 'Sedan', 'Ertiga', 'Innova', 'Innova Crysta'] as const;
