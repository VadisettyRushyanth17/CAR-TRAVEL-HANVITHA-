import { siteConfig, type BusinessContact } from '../config/siteConfig';
import { formatDateIN, formatINR } from './format';

export function buildWhatsAppUrl(message: string, contact: BusinessContact = siteConfig.contacts[0]): string {
  const number = contact.waNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppMessage(context?: string): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I am interested in your car rental service from Vijayawada.',
  ];
  if (context && context.trim()) {
    lines.push('', context.trim());
  }
  lines.push('', 'Please confirm availability and share further details.', '', 'Thank you.');
  return lines.join('\n');
}

export function buildVehicleWhatsAppMessage(vehicleName: string): string {
  return [
    `Hello ${siteConfig.brandName},`,
    '',
    'I am interested in your car rental service.',
    '',
    `Preferred Vehicle: ${vehicleName}`,
    '',
    'Please confirm availability and share pricing details for my trip.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildOneWayWhatsAppMessage(params: {
  route: string;
  vehicle: string;
  fare: number;
  travelDate?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I am interested in your car rental service.',
    '',
    'Package: Outstation One-Way',
    `Route: ${params.route}`,
    `Vehicle: ${params.vehicle}`,
    `Displayed Fare: ${formatINR(params.fare)}`,
    params.travelDate ? `Travel Date: ${formatDateIN(params.travelDate)}` : null,
    '',
    'Please confirm availability and share further details.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildLocalPackageWhatsAppMessage(params: {
  packageTitle: string;
  vehicle: string;
  fare: number;
  travelDate?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I am interested in your local car rental package.',
    '',
    'Package: Local Rental',
    `Duration / Limit: ${params.packageTitle}`,
    `Vehicle: ${params.vehicle}`,
    `Displayed Fare: ${formatINR(params.fare)}`,
    params.travelDate ? `Travel Date: ${formatDateIN(params.travelDate)}` : null,
    '',
    'Please confirm availability and share details for any extra hours or distance if needed.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildAirportWhatsAppMessage(params: {
  title: string;
  dropOnly: boolean;
  vehicle: string;
  fare: number;
  travelDate?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I am interested in your airport transfer service.',
    '',
    `Package: ${params.dropOnly ? 'Airport Transfer (Airport Drop Only)' : 'Airport Transfer'}`,
    `Route: ${params.title}`,
    `Vehicle: ${params.vehicle}`,
    `Displayed Fare: ${formatINR(params.fare)}`,
    params.travelDate ? `Travel Date: ${formatDateIN(params.travelDate)}` : null,
    '',
    'Please confirm availability and share further details.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildRoundTripWhatsAppMessage(params: {
  pickupLocation: string;
  destination: string;
  travelDate: string;
  returnDate: string;
  passengers: string;
  vehicle: string;
  requirements?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I would like to request a negotiated quotation for an Outstation Round Trip.',
    '',
    'Package: Outstation Round Trip (Negotiable)',
    `Pickup Location: ${params.pickupLocation || 'Vijayawada'}`,
    `Destination: ${params.destination || 'To be discussed'}`,
    params.travelDate ? `Travel Date: ${formatDateIN(params.travelDate)}` : null,
    params.returnDate ? `Return Date: ${formatDateIN(params.returnDate)}` : null,
    params.passengers ? `Passengers: ${params.passengers}` : null,
    `Preferred Vehicle: ${params.vehicle}`,
    params.requirements?.trim() ? `Additional Requirements: ${params.requirements.trim()}` : null,
    '',
    'Please confirm availability and share your best round-trip quote.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildFunctionWhatsAppMessage(params: {
  eventType: string;
  eventDate: string;
  pickupLocation: string;
  destination: string;
  vehicleCount: string;
  vehicle: string;
  duration: string;
  requirements?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I would like to discuss a Marriage / Function car package.',
    '',
    'Package: Marriage & Function Package (Negotiable)',
    params.eventType ? `Event Type: ${params.eventType}` : null,
    params.eventDate ? `Event Date: ${formatDateIN(params.eventDate)}` : null,
    `Pickup Location: ${params.pickupLocation || 'Vijayawada'}`,
    `Destination: ${params.destination || 'To be discussed'}`,
    params.vehicleCount ? `Number of Vehicles: ${params.vehicleCount}` : null,
    `Preferred Vehicle: ${params.vehicle}`,
    params.duration ? `Hours / Days: ${params.duration}` : null,
    params.requirements?.trim() ? `Additional Requirements: ${params.requirements.trim()}` : null,
    '',
    'Please confirm availability and share negotiable package pricing.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildContactWhatsAppMessage(params: {
  name: string;
  mobile: string;
  service: string;
  travelDetails?: string;
  message: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'New website enquiry:',
    params.name ? `Name: ${params.name}` : null,
    params.mobile ? `Mobile: ${params.mobile}` : null,
    params.service ? `Required Service: ${params.service}` : null,
    params.travelDetails ? `Travel Details: ${params.travelDetails}` : null,
    params.message ? `Message: ${params.message}` : null,
    '',
    'Please get back to me with availability and pricing.',
    '',
    'Thank you.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}
