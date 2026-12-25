import React, { useState } from 'react';
import { FLEET_CATEGORIES } from '../data/pricing';
import { buildFunctionWhatsAppMessage, buildRoundTripWhatsAppMessage } from '../utils/whatsapp';
import { DualWhatsAppButtons } from './WhatsAppAction';
import { getTodayISO } from '../utils/format';

/**
 * Outstation Round-Trip Negotiable Enquiry Form.
 * Validates essential fields and prepares live dual-WhatsApp CTA buttons.
 */
export function RoundTripEnquiryForm() {
  const [pickupLocation, setPickupLocation] = useState('Vijayawada');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState(getTodayISO());
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('4');
  const [vehicle, setVehicle] = useState('Ertiga');
  const [requirements, setRequirements] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const message = buildRoundTripWhatsAppMessage({
    pickupLocation,
    destination,
    travelDate,
    returnDate,
    passengers,
    vehicle,
    requirements,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 space-y-4"
    >
      <div>
        <h3 className="text-lg font-bold text-[#073B80]">Request a Round-Trip Quote</h3>
        <p className="mt-1 text-xs text-[#64748B]">
          Round-trip fares are negotiable. Fill in your details and message either number directly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="rt-pickup" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Pickup Location
          </label>
          <input
            id="rt-pickup"
            type="text"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder="Vijayawada"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>
        <div>
          <label htmlFor="rt-dest" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Destination
          </label>
          <input
            id="rt-dest"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Tirupati, Srisailam, Vizag"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>

        <div>
          <label htmlFor="rt-start" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Travel Date
          </label>
          <input
            id="rt-start"
            type="date"
            min={getTodayISO()}
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>
        <div>
          <label htmlFor="rt-return" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Return Date
          </label>
          <input
            id="rt-return"
            type="date"
            min={travelDate || getTodayISO()}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>

        <div>
          <label htmlFor="rt-pax" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Number of Passengers
          </label>
          <input
            id="rt-pax"
            type="number"
            min={1}
            max={20}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D] tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="rt-vehicle" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Preferred Vehicle
          </label>
          <select
            id="rt-vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          >
            {FLEET_CATEGORIES.map((f) => (
              <option key={f.key} value={f.name}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="rt-notes" className="mb-1 block text-xs font-semibold text-[#172B4D]">
          Additional Requirements (Optional)
        </label>
        <textarea
          id="rt-notes"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Extra stops, temple timings, luggage needs, or preferred pickup time..."
          className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] p-3 text-sm text-[#172B4D]"
        />
      </div>

      <div className="pt-1 space-y-2">
        <div className="text-xs font-semibold text-[#073B80]">
          Get Negotiated Price on WhatsApp:
        </div>
        <DualWhatsAppButtons message={message} labelPrefix="WhatsApp" />
        {submitted && (
          <p className="text-xs text-[#168B43] font-medium">
            Your round-trip message is ready — tap either WhatsApp button above to send it directly.
          </p>
        )}
      </div>
    </form>
  );
}

/**
 * Marriage & Function Packages Negotiable Enquiry Form.
 */
export function MarriageFunctionEnquiryForm() {
  const [eventType, setEventType] = useState('Marriage / Wedding');
  const [eventDate, setEventDate] = useState(getTodayISO());
  const [pickupLocation, setPickupLocation] = useState('Vijayawada');
  const [destination, setDestination] = useState('');
  const [vehicleCount, setVehicleCount] = useState('1');
  const [vehicle, setVehicle] = useState('Innova Crysta');
  const [duration, setDuration] = useState('1 Day');
  const [requirements, setRequirements] = useState('');

  const message = buildFunctionWhatsAppMessage({
    eventType,
    eventDate,
    pickupLocation,
    destination,
    vehicleCount,
    vehicle,
    duration,
    requirements,
  });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 space-y-4"
    >
      <div>
        <h3 className="text-lg font-bold text-[#073B80]">Discuss Your Function Package</h3>
        <p className="mt-1 text-xs text-[#64748B]">
          Function and marriage packages are negotiable. Contact us for pricing based on your requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="mf-type" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Event Type
          </label>
          <select
            id="mf-type"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          >
            <option>Marriage / Wedding</option>
            <option>Reception</option>
            <option>Engagement</option>
            <option>Family Function</option>
            <option>Guest Transportation</option>
            <option>Other Special Occasion</option>
          </select>
        </div>
        <div>
          <label htmlFor="mf-date" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Event Date
          </label>
          <input
            id="mf-date"
            type="date"
            min={getTodayISO()}
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>

        <div>
          <label htmlFor="mf-pickup" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Pickup Location
          </label>
          <input
            id="mf-pickup"
            type="text"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder="Vijayawada"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>
        <div>
          <label htmlFor="mf-dest" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Destination / Venue Area
          </label>
          <input
            id="mf-dest"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Vijayawada / Guntur / Venue"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>

        <div>
          <label htmlFor="mf-count" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Number of Vehicles Required
          </label>
          <input
            id="mf-count"
            type="number"
            min={1}
            max={25}
            value={vehicleCount}
            onChange={(e) => setVehicleCount(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D] tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="mf-vehicle" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Preferred Vehicle
          </label>
          <select
            id="mf-vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          >
            {FLEET_CATEGORIES.map((f) => (
              <option key={f.key} value={f.name}>
                {f.name}
              </option>
            ))}
            <option value="Multiple / Mixed Vehicles">Multiple / Mixed Vehicles</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mf-duration" className="mb-1 block text-xs font-semibold text-[#172B4D]">
            Number of Hours or Days
          </label>
          <input
            id="mf-duration"
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g., 1 Day, 2 Days, 8 Hours"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3 text-sm text-[#172B4D]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="mf-notes" className="mb-1 block text-xs font-semibold text-[#172B4D]">
          Additional Requirements (Optional)
        </label>
        <textarea
          id="mf-notes"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Flower decoration request, guest pickup schedule, reporting time..."
          className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] p-3 text-sm text-[#172B4D]"
        />
      </div>

      <div className="pt-1 space-y-2">
        <div className="text-xs font-semibold text-[#073B80]">
          Discuss Your Function Package on WhatsApp:
        </div>
        <DualWhatsAppButtons message={message} labelPrefix="WhatsApp" />
      </div>
    </form>
  );
}
