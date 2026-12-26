import { useState } from 'react';
import { Calendar, MessageCircle, Search } from 'lucide-react';
import {
  AIRPORT_PACKAGES,
  FLEET_COLUMN_LABELS,
  FLEET_ORDER,
  LOCAL_PACKAGES,
  ONE_WAY_ROUTES,
  type AirportPackage,
  type FleetKey,
  type LocalPackage,
} from '../data/pricing';
import { siteConfig } from '../config/siteConfig';
import { formatINR } from '../utils/format';
import {
  buildAirportWhatsAppMessage,
  buildLocalPackageWhatsAppMessage,
  buildOneWayWhatsAppMessage,
} from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppAction';

/**
 * Clean, responsive Outstation One-Way Pricing Table + Mobile Cards.
 * Exact vehicle order: Sedan | Ertiga | Innova | Crysta.
 * Clicking any vehicle fare opens a pre-filled WhatsApp enquiry with route, vehicle, fare & optional date.
 */
export function OneWayPricingTable() {
  const [query, setQuery] = useState('');
  const [travelDate, setTravelDate] = useState('');

  const filteredRoutes = ONE_WAY_ROUTES.filter((r) =>
    r.route.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Subtle search + optional travel date bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter route (e.g. Vizag, Guntur)"
            aria-label="Filter one-way routes"
            className="min-h-[42px] w-full rounded-[10px] border border-[#E2E8F0] bg-white pl-9 pr-3 text-sm text-[#172B4D] placeholder:text-[#64748B]"
          />
        </div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="ow-date"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] whitespace-nowrap"
          >
            <Calendar className="h-3.5 w-3.5 text-[#0755A4]" />
            Travel Date (optional):
          </label>
          <input
            id="ow-date"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="min-h-[40px] rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#172B4D]"
          />
        </div>
      </div>

      {/* Desktop & Tablet Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Outstation one-way car rental fares from Vijayawada including Vijayawada to Guntur cab, Vijayawada to Vizag taxi, Tirupati, Hyderabad, and Chennai across Sedan, Ertiga, Innova, and Crysta.
          </caption>
          <thead>
            <tr className="bg-[#073B80] text-white">
              <th className="px-5 py-3.5 font-semibold">Route (One-Way Fare)</th>
              {FLEET_ORDER.map((fk) => (
                <th key={fk} className="px-4 py-3.5 text-right font-semibold whitespace-nowrap">
                  {FLEET_COLUMN_LABELS[fk]}
                </th>
              ))}
              <th className="px-4 py-3.5 text-right font-semibold whitespace-nowrap">Enquiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filteredRoutes.map((route, idx) => (
              <tr
                key={route.id}
                className={idx % 2 === 1 ? 'bg-[#F5F8FC]' : 'bg-white'}
              >
                <td className="px-5 py-3 font-semibold text-[#073B80] whitespace-nowrap">
                  {route.route}
                </td>
                {FLEET_ORDER.map((fk: FleetKey) => {
                  const fare = route.fares[fk];
                  const msg = buildOneWayWhatsAppMessage({
                    route: route.route,
                    vehicle: FLEET_COLUMN_LABELS[fk],
                    fare,
                    travelDate: travelDate || undefined,
                  });
                  return (
                    <td key={fk} className="px-4 py-2 text-right">
                      <WhatsAppButton
                        message={msg}
                        label={formatINR(fare)}
                        variant="ghost"
                        ariaLabel={`Enquire ${route.route} by ${FLEET_COLUMN_LABELS[fk]} at ${formatINR(fare)}`}
                        className="ml-auto inline-flex min-h-[38px] justify-end rounded-lg px-2.5 py-1.5 font-semibold text-[#172B4D] hover:bg-[#168B43]/10 hover:text-[#168B43] tabular-nums"
                      />
                    </td>
                  );
                })}
                <td className="px-4 py-2 text-right">
                  <WhatsAppButton
                    message={buildOneWayWhatsAppMessage({
                      route: route.route,
                      vehicle: 'Sedan / Ertiga / Innova / Crysta',
                      fare: route.fares.sedan,
                      travelDate: travelDate || undefined,
                    })}
                    label="Enquire"
                    variant="compact"
                    ariaLabel={`WhatsApp enquiry for ${route.route}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Responsive Route Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {filteredRoutes.map((route) => (
          <div key={route.id} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
              <div>
                <h3 className="text-[15px] font-bold text-[#073B80]">{route.route}</h3>
                <span className="text-[11px] font-medium text-[#64748B]">One-way fare · Tap price to enquire</span>
              </div>
              <WhatsAppButton
                message={buildOneWayWhatsAppMessage({
                  route: route.route,
                  vehicle: 'Please suggest best option',
                  fare: route.fares.sedan,
                  travelDate: travelDate || undefined,
                })}
                label="Enquire"
                variant="compact"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {FLEET_ORDER.map((fk) => {
                const fare = route.fares[fk];
                return (
                  <WhatsAppButton
                    key={fk}
                    message={buildOneWayWhatsAppMessage({
                      route: route.route,
                      vehicle: FLEET_COLUMN_LABELS[fk],
                      fare,
                      travelDate: travelDate || undefined,
                    })}
                    label={`${FLEET_COLUMN_LABELS[fk]}: ${formatINR(fare)}`}
                    variant="outline"
                    className="min-h-[42px] w-full justify-between px-3 text-xs tabular-nums border-[#E2E8F0] text-[#172B4D] hover:border-[#168B43] hover:text-[#168B43]"
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredRoutes.length === 0 && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 text-center text-sm text-[#64748B]">
          No listed route matches &ldquo;{query}&rdquo;. Call or WhatsApp us for custom destinations.
        </div>
      )}

      <p className="text-xs leading-relaxed text-[#64748B]">
        Click any displayed fare above to open a ready-to-send WhatsApp enquiry for that route and vehicle. All amounts are one-way fares in Indian Rupees (₹).
      </p>
    </div>
  );
}

/**
 * Local Rental Packages: 4 Hours / 40 KM & 8 Hours / 80 KM.
 * Exact supplied pricing, zero invented extra-hour/km charges.
 */
export function LocalPackagesGrid() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {LOCAL_PACKAGES.map((pkg: LocalPackage) => (
          <article key={pkg.id} className="surface-card flex flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#073B80] px-5 py-4 text-white">
              <div>
                <div className="text-xs font-medium text-blue-100">Local Rental Package</div>
                <h3 className="mt-0.5 text-xl font-bold text-white">{pkg.title}</h3>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-lg font-bold text-white">{pkg.hoursLabel}</div>
                <div className="text-xs font-medium text-blue-100">{pkg.kmLabel} limit</div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-sm leading-relaxed text-[#64748B]">{pkg.summary}</p>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#E2E8F0]">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">
                    Local car rentals in Vijayawada {pkg.title} package fares by vehicle type.
                  </caption>
                  <thead className="bg-[#F5F8FC] text-xs font-semibold text-[#073B80]">
                    <tr>
                      <th className="px-4 py-2.5">Vehicle</th>
                      <th className="px-4 py-2.5 text-right">Package Fare</th>
                      <th className="px-4 py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {FLEET_ORDER.map((fk, idx) => {
                      const fare = pkg.fares[fk];
                      return (
                        <tr key={fk} className={idx % 2 === 1 ? 'bg-[#F5F8FC]/60' : 'bg-white'}>
                          <td className="px-4 py-2.5 font-semibold text-[#172B4D]">
                            {FLEET_COLUMN_LABELS[fk]}
                          </td>
                          <td className="px-4 py-2.5 text-right font-bold text-[#073B80] tabular-nums">
                            {formatINR(fare)}
                          </td>
                          <td className="px-4 py-2 text-right">
                            <WhatsAppButton
                              message={buildLocalPackageWhatsAppMessage({
                                packageTitle: pkg.title,
                                vehicle: FLEET_COLUMN_LABELS[fk],
                                fare,
                              })}
                              label="Enquire"
                              variant="compact"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-auto pt-4">
                <WhatsAppButton
                  message={buildLocalPackageWhatsAppMessage({
                    packageTitle: pkg.title,
                    vehicle: 'Please share available vehicle options',
                    fare: pkg.fares.sedan,
                  })}
                  label="Book / Enquire on WhatsApp"
                  variant="solid"
                  className="w-full"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-[#64748B]">
        Need extra hours or extra kilometres beyond 4 Hours / 40 KM or 8 Hours / 80 KM? Please call or WhatsApp{' '}
        <strong className="text-[#073B80] tabular-nums">{siteConfig.contacts[0].display}</strong> or{' '}
        <strong className="text-[#073B80] tabular-nums">{siteConfig.contacts[1].display}</strong> to discuss charges directly.
      </p>
    </div>
  );
}

/**
 * Airport Transfers Grid: strictly separates
 * 1) Gannavaram Airport to Guntur
 * 2) Vijayawada – Gannavaram Airport (Airport Drop Only)
 */
export function AirportTransfersGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {AIRPORT_PACKAGES.map((pkg: AirportPackage) => (
        <article
          key={pkg.id}
          className={`surface-card flex flex-col overflow-hidden ${
            pkg.dropOnly ? 'border-[#D62828]/35' : ''
          }`}
        >
          <div
            className={`px-5 py-4 text-white ${
              pkg.dropOnly ? 'bg-[#D62828]' : 'bg-[#0755A4]'
            }`}
          >
            <div className="text-xs font-semibold text-white/90">{pkg.serviceLabel}</div>
            <h3 className="mt-0.5 text-xl font-bold text-white">{pkg.title}</h3>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <p className="text-sm leading-relaxed text-[#64748B]">{pkg.note}</p>
            {pkg.dropOnly && (
              <p className="mt-2.5 text-xs font-semibold text-[#D62828]">
                Note: This package covers Airport Drop Only — airport pickup is not included under this fare.
              </p>
            )}

            <div className="mt-4 overflow-hidden rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  {pkg.title} ({pkg.serviceLabel}) taxi fares by vehicle type.
                </caption>
                <thead className="bg-[#F5F8FC] text-xs font-semibold text-[#073B80]">
                  <tr>
                    <th className="px-4 py-2.5">Vehicle</th>
                    <th className="px-4 py-2.5 text-right">Fare</th>
                    <th className="px-4 py-2.5 text-right">Enquiry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {FLEET_ORDER.map((fk, idx) => {
                    const fare = pkg.fares[fk];
                    return (
                      <tr key={fk} className={idx % 2 === 1 ? 'bg-[#F5F8FC]/60' : 'bg-white'}>
                        <td className="px-4 py-2.5 font-semibold text-[#172B4D]">
                          {FLEET_COLUMN_LABELS[fk]}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold text-[#073B80] tabular-nums">
                          {formatINR(fare)}
                        </td>
                        <td className="px-4 py-2 text-right">
                          <WhatsAppButton
                            message={buildAirportWhatsAppMessage({
                              title: pkg.title,
                              dropOnly: pkg.dropOnly,
                              vehicle: FLEET_COLUMN_LABELS[fk],
                              fare,
                            })}
                            label="Enquire"
                            variant="compact"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5 text-[#168B43]" />
                Confirm flight time &amp; availability on WhatsApp
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
