import { useMemo, useState } from 'react';
import {
  MarriageFunctionEnquiryForm,
  RoundTripEnquiryForm,
} from '../components/EnquiryForms';
import {
  AirportTransfersGrid,
  LocalPackagesGrid,
  OneWayPricingTable,
} from '../components/PricingTables';
import { DualCallButtons } from '../components/WhatsAppAction';
import { SEOHead } from '../components/SEOHead';
import { buildBookingGraph } from '../utils/seoSchema';

type ServiceTab = 'one-way' | 'local' | 'airport' | 'round-trip' | 'functions';

export function BookingPage() {
  const [tab, setTab] = useState<ServiceTab>('one-way');
  const bookingSchema = useMemo(() => buildBookingGraph(), []);

  const TABS: { id: ServiceTab; label: string }[] = [
    { id: 'one-way', label: 'One-Way Trips' },
    { id: 'local', label: 'Local Rentals' },
    { id: 'airport', label: 'Airport Transfers' },
    { id: 'round-trip', label: 'Round Trips' },
    { id: 'functions', label: 'Marriage & Functions' },
  ];

  return (
    <>
      <SEOHead
        title="Book or Enquire | Hanvitha Car Travels Vijayawada"
        description="Enquire on WhatsApp or call 8919587083 / 8332996729 for Vijayawada local rentals, one-way cabs, airport transfers & wedding cars. No online payment."
        path="/book"
        structuredData={bookingSchema}
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Direct Enquiry</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Enquire for Car Rentals in Vijayawada
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            No online payment or automated booking confirmation. Select your service below, review
            fares, and contact us directly via WhatsApp or phone.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-6">
          {/* Interactive Service Tabs */}
          <div className="flex gap-1.5 overflow-x-auto rounded-xl bg-white p-1.5 border border-[#E2E8F0] no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[42px] shrink-0 rounded-lg px-4 text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-[#073B80] text-white'
                    : 'text-[#475569] hover:bg-[#F5F8FC] hover:text-[#073B80]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'one-way' && <OneWayPricingTable />}
          {tab === 'local' && <LocalPackagesGrid />}
          {tab === 'airport' && <AirportTransfersGrid />}
          {tab === 'round-trip' && <RoundTripEnquiryForm />}
          {tab === 'functions' && <MarriageFunctionEnquiryForm />}

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <div className="mb-3 text-sm font-bold text-[#073B80]">
              Or call us directly for instant discussion:
            </div>
            <DualCallButtons variant="outline" />
          </div>
        </div>
      </section>
    </>
  );
}
