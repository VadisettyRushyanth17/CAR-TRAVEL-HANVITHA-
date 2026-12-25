import {
  ArrowRight,
  CarFront,
  Clock,
  HeartHandshake,
  MapPin,
  Plane,
  Repeat2,
  Route,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FLEET_CATEGORIES, SERVICE_MEDIA } from '../data/pricing';
import { SEOHead } from '../components/SEOHead';
import { FleetVehicleCard } from '../components/FleetVehicleCard';
import {
  AirportTransfersGrid,
  LocalPackagesGrid,
  OneWayPricingTable,
} from '../components/PricingTables';
import {
  MarriageFunctionEnquiryForm,
  RoundTripEnquiryForm,
} from '../components/EnquiryForms';
import {
  DualCallButtons,
  DualWhatsAppButtons,
  WhatsAppButton,
} from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

export function HomePage() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: siteConfig.brandName,
    description:
      'Hanvitha Car Travels offers local car rentals, outstation one-way trips, round-trip travel, airport transfers, and marriage function car packages from Vijayawada.',
    areaServed: ['Vijayawada', 'Guntur', 'Gannavaram', 'Andhra Pradesh', 'Telangana', 'Chennai'],
    telephone: [siteConfig.contacts[0].e164, siteConfig.contacts[1].e164],
  };

  const FIVE_SERVICES = [
    {
      id: 'local-rentals',
      icon: Clock,
      number: '01',
      title: 'Local Rental Packages',
      description:
        'Explore Vijayawada and nearby places with flexible 4-hour and 8-hour rental packages.',
      highlights: ['4 Hours / 40 KM', '8 Hours / 80 KM'],
      cta: 'View Local Prices',
      accent: 'text-[#0755A4] bg-[#0755A4]/10',
    },
    {
      id: 'one-way',
      icon: Route,
      number: '02',
      title: 'Outstation One-Way',
      description:
        'Travel from Vijayawada to popular destinations with clear vehicle-wise fixed one-way fares.',
      highlights: [
        'Guntur · Eluru · Rajahmundry · Vizag · Tirupati · Hyderabad · Chennai & more',
      ],
      cta: 'View One-Way Fares',
      accent: 'text-[#073B80] bg-[#073B80]/10',
    },
    {
      id: 'round-trips',
      icon: Repeat2,
      number: '03',
      title: 'Outstation Round Trips',
      description:
        'Planning a family trip, temple visit, or multi-day journey? Choose your preferred car and discuss a customized round-trip quotation.',
      highlights: [
        'Sedan · Ertiga · Innova · Crysta',
        'Round-trip fares are negotiable. Contact us for a customized quotation.',
      ],
      cta: 'Get Round-Trip Quote',
      accent: 'text-[#1476C8] bg-[#1476C8]/10',
    },
    {
      id: 'airport-transfers',
      icon: Plane,
      number: '04',
      title: 'Airport Transfers',
      description:
        'Convenient airport pickup and drop services for Vijayawada and nearby destinations.',
      highlights: [
        'Vijayawada near Gannavaram Airport – Drop Only',
        'Gannavaram Airport to Guntur',
      ],
      cta: 'View Airport Prices',
      accent: 'text-[#D62828] bg-[#D62828]/10',
    },
    {
      id: 'marriage-functions',
      icon: HeartHandshake,
      number: '05',
      title: 'Marriage & Function Packages',
      description:
        'Comfortable cars for weddings, family functions, special occasions, and guest transportation.',
      highlights: [
        'Sedan · Ertiga · Innova · Crysta',
        'Special occasion packages are negotiable. Contact us to discuss your requirements and pricing.',
      ],
      cta: 'Enquire for Functions',
      accent: 'text-[#168B43] bg-[#168B43]/10',
    },
  ];

  return (
    <>
      <SEOHead
        title="Hanvitha Car Travels Vijayawada | Car Rentals & Travel Packages"
        description="Hanvitha Car Travels offers local car rentals, outstation one-way trips, round-trip travel, airport transfers, and marriage function car packages from Vijayawada."
        path="/"
        structuredData={homeSchema}
      />

      {/* SECTION B: Hero Section */}
      <section className="relative overflow-hidden bg-[#073B80]">
        <img
          src={SERVICE_MEDIA.hero}
          alt="Modern white car travelling on a scenic green highway from Vijayawada"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(7,59,128,0.94) 0%, rgba(7,59,128,0.82) 48%, rgba(7,59,128,0.34) 100%)',
          }}
        />
        <div className="container-page relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-100">
              <MapPin className="h-4 w-4 text-[#F5B400] shrink-0" />
              <span>
                {siteConfig.teluguName} · {siteConfig.brandName} · Vijayawada
              </span>
            </p>

            <h1 className="mt-3 text-[34px] font-bold leading-[1.15] text-white sm:text-[46px] lg:text-[54px]">
              {siteConfig.heroHeadline}
            </h1>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-blue-50 sm:text-[17px]">
              {siteConfig.heroSubtext}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#D62828] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#B81F1F] cursor-pointer whitespace-nowrap"
              >
                Explore Our Packages
                <ArrowRight className="h-4 w-4" />
              </button>
              <WhatsAppButton
                message={buildGeneralWhatsAppMessage()}
                label="Contact on WhatsApp"
                variant="solid"
                className="min-h-[48px] px-6 text-[15px]"
              />
            </div>

            {/* Dual phone numbers clearly displayed in hero */}
            <div className="mt-8 border-t border-white/20 pt-5 max-w-lg">
              <div className="mb-2 text-xs font-medium text-blue-100">
                Direct Booking &amp; Fare Discussion · Vijayawada
              </div>
              <DualCallButtons variant="onDark" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Our Five Main Services */}
      <section id="services" className="section-pad scroll-mt-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D62828]">Our Five Main Services</p>
            <h2 className="mt-1.5 text-[26px] font-bold text-[#073B80] sm:text-[34px]">
              Complete Car Travel Services from Vijayawada
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#64748B]">
              Compare local packages, fixed one-way fares, airport transfers, negotiable round trips,
              and marriage &amp; function arrangements — then call or WhatsApp directly.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FIVE_SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.id}
                  className={`surface-card flex flex-col p-6 ${
                    idx === 1 ? 'md:col-span-1 lg:col-span-2 bg-white' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${svc.accent}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[var(--font-heading)] text-sm font-bold text-[#CBD5E1] tabular-nums">
                      {svc.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[19px] font-bold text-[#073B80]">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{svc.description}</p>

                  <ul className="mt-3.5 space-y-1.5 text-xs font-medium text-[#172B4D]">
                    {svc.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        · {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => scrollTo(svc.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0755A4] hover:text-[#D62828] transition cursor-pointer"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VEHICLES SHOWCASE (Strictly 4 Categories) */}
      <section id="vehicles" className="section-pad bg-white border-y border-[#E2E8F0] scroll-mt-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0755A4]">Our Fleet</p>
              <h2 className="mt-1.5 text-[26px] font-bold text-[#073B80] sm:text-[34px]">
                Choose Your Preferred Vehicle
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                We offer four clean, reliable vehicle categories: Sedan, Ertiga, Innova, and Innova Crysta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollTo('one-way')}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-[10px] border border-[#0755A4]/35 px-4 text-sm font-semibold text-[#0755A4] hover:bg-[#0755A4] hover:text-white transition cursor-pointer whitespace-nowrap"
            >
              <CarFront className="h-4 w-4" />
              Compare All Prices
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CATEGORIES.map((fleet) => (
              <FleetVehicleCard
                key={fleet.key}
                fleet={fleet}
                onViewPricing={() => scrollTo('pricing')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* COMPLETE PRICING SECTION */}
      <div id="pricing" className="scroll-mt-24">
        {/* A. Outstation One-Way Pricing */}
        <section id="one-way" className="section-pad scroll-mt-24">
          <div className="container-page space-y-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0755A4]">Fixed One-Way Tariff</p>
              <h2 className="mt-1.5 text-[26px] font-bold text-[#073B80] sm:text-[34px]">
                Outstation One-Way Fares from Vijayawada
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                Compare exact one-way fares across Sedan, Ertiga, Innova, and Crysta. Select any fare
                to send a pre-filled WhatsApp enquiry instantly.
              </p>
            </div>

            <OneWayPricingTable />
          </div>
        </section>

        {/* B. Local Rental Packages */}
        <section
          id="local-rentals"
          className="section-pad bg-white border-y border-[#E2E8F0] scroll-mt-24"
        >
          <div className="container-page space-y-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0755A4]">City &amp; Nearby Travel</p>
              <h2 className="mt-1.5 text-[26px] font-bold text-[#073B80] sm:text-[34px]">
                Local Rental Packages
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                Simple 4 Hours / 40 KM and 8 Hours / 80 KM local packages in Vijayawada for all four
                vehicle categories.
              </p>
            </div>

            <LocalPackagesGrid />
          </div>
        </section>

        {/* C. Airport Transfers */}
        <section id="airport-transfers" className="section-pad scroll-mt-24">
          <div className="container-page space-y-7">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-2">
                <p className="text-xs font-semibold text-[#D62828]">Gannavaram Airport</p>
                <h2 className="text-[26px] font-bold text-[#073B80] sm:text-[34px]">
                  Airport Transfers
                </h2>
                <p className="text-[15px] leading-relaxed text-[#64748B]">
                  Please review the two separate airport services carefully. The Vijayawada – Gannavaram
                  Airport package rate applies to <strong className="text-[#D62828]">Airport Drop Only</strong>.
                </p>
              </div>
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white aspect-[16/9] lg:aspect-[21/9]">
                <img
                  src={SERVICE_MEDIA.airport}
                  alt="White sedan arriving at a sunlit regional airport departure drop-off canopy"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <AirportTransfersGrid />
          </div>
        </section>

        {/* D. Outstation Round Trips (Negotiable) */}
        <section
          id="round-trips"
          className="section-pad bg-white border-y border-[#E2E8F0] scroll-mt-24"
        >
          <div className="container-page grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#0755A4]">Negotiable Quotation</p>
              <h2 className="text-[26px] font-bold text-[#073B80] sm:text-[34px]">
                Planning a Return Journey?
              </h2>
              <p className="text-[15px] leading-relaxed text-[#475569]">
                Choose your preferred vehicle and contact us for a customized round-trip quotation.
                Prices are negotiable based on your destination, travel duration, and requirements.
              </p>

              <div className="border-t border-[#E2E8F0] pt-4">
                <div className="text-xs font-semibold text-[#64748B]">Available Vehicles</div>
                <p className="mt-1.5 text-sm font-semibold text-[#073B80]">
                  Sedan · Ertiga · Innova · Crysta
                </p>
              </div>

              <div className="pt-2">
                <div className="mb-2 text-xs font-medium text-[#64748B]">
                  Prefer to discuss on a quick call?
                </div>
                <DualCallButtons variant="outline" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <RoundTripEnquiryForm />
            </div>
          </div>
        </section>

        {/* E. Marriage & Function Packages (Negotiable) */}
        <section id="marriage-functions" className="section-pad scroll-mt-24">
          <div className="container-page space-y-8">
            {/* Wide Wedding Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-[#073B80]">
              <img
                src={SERVICE_MEDIA.wedding}
                alt="Decorated white wedding cars with jasmine and rose garlands outside a warmly lit South Indian marriage venue"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-96"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(7,59,128,0.92) 0%, rgba(7,59,128,0.45) 55%, rgba(7,59,128,0.12) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-white">
                <p className="text-xs font-semibold text-[#F5B400]">Marriage &amp; Function Packages</p>
                <h2 className="mt-1 text-[24px] font-bold text-white sm:text-[34px]">
                  Make Every Special Occasion More Comfortable.
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-50">
                  Car travel arrangements for weddings, family functions, special occasions, and guest
                  transportation across Vijayawada and nearby destinations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xl font-bold text-[#073B80]">
                  Flexible Event Car Arrangements
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Function and marriage packages are negotiable. Contact us for pricing based on your
                  event date, vehicle count, duration, and travel requirements.
                </p>
                <div className="border-t border-[#E2E8F0] pt-4 space-y-2 text-sm text-[#172B4D]">
                  <div className="font-semibold text-[#073B80]">Available Vehicles</div>
                  <p>Sedan · Ertiga · Innova · Crysta</p>
                </div>
                <div className="pt-2">
                  <DualCallButtons variant="outline" />
                </div>
              </div>

              <div className="lg:col-span-7">
                <MarriageFunctionEnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* FINAL DIRECT CONTACT BAND */}
      <section className="bg-[#073B80] py-14 text-white">
        <div className="container-page text-center">
          <h2 className="text-[26px] font-bold text-white sm:text-[34px]">
            Ready to Discuss Your Journey?
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm sm:text-base text-blue-100">
            No online payment required. Call or message either Hanvitha Car Travels number directly to
            confirm vehicle availability and final fare.
          </p>
          <div className="mx-auto mt-7 max-w-2xl space-y-3">
            <DualWhatsAppButtons message={buildGeneralWhatsAppMessage()} labelPrefix="WhatsApp" />
            <DualCallButtons variant="onDark" />
          </div>
        </div>
      </section>
    </>
  );
}
