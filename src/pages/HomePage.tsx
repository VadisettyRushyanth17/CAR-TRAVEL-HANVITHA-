import { useMemo } from 'react';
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
import { FLEET_CATEGORIES, SEDAN_MODELS, SERVICE_MEDIA } from '../data/pricing';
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
import { buildGeneralWhatsAppMessage, buildVehicleWhatsAppMessage } from '../utils/whatsapp';
import { buildHomeGraph } from '../utils/seoSchema';

export function HomePage() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const homeSchema = useMemo(() => buildHomeGraph(), []);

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
      accent: 'text-[#0755A4] bg-white/90 border border-[#0755A4]/20',
      bgImage: SERVICE_MEDIA.localCard,
      bgAlt: 'White sedan representing local car rentals in Vijayawada near Kanaka Durga Temple and Prakasam Barrage',
      btnClass: 'bg-[#0755A4] text-white hover:bg-[#073B80]',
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
      accent: 'text-[#073B80] bg-white/90 border border-[#073B80]/20',
      bgImage: SERVICE_MEDIA.oneWayCard,
      bgAlt: 'White car on a wide Andhra Pradesh highway for outstation one-way car rental trips from Vijayawada',
      btnClass: 'bg-[#073B80] text-white hover:bg-[#052c61]',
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
      accent: 'text-[#1476C8] bg-white/90 border border-[#1476C8]/25',
      bgImage: SERVICE_MEDIA.roundTripCard,
      bgAlt: 'Family MPV overlooking scenic winding hills for outstation round trips from Vijayawada',
      btnClass: 'bg-[#1476C8] text-white hover:bg-[#0755A4]',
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
      accent: 'text-white bg-[#D62828]',
      bgImage: SERVICE_MEDIA.airportCard,
      bgAlt: 'White sedan at Gannavaram airport terminal for Vijayawada airport transfers and drop service',
      btnClass: 'bg-[#D62828] text-white hover:bg-[#b51f1f]',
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
      accent: 'text-white bg-[#168B43]',
      bgImage: SERVICE_MEDIA.marriageCard,
      bgAlt: 'Floral-decorated white wedding car for marriage and function car rentals in Vijayawada',
      btnClass: 'bg-[#168B43] text-white hover:bg-[#127337]',
    },
  ];

  return (
    <>
      <SEOHead
        title="Hanvitha Car Travels | Car Travels in Vijayawada, Andhra Pradesh"
        description="Book local car rentals in Vijayawada, outstation one-way cabs, Gannavaram airport transfers, round trips & marriage cars. Call 8919587083 / 8332996729."
        path="/"
        structuredData={homeSchema}
      />

      {/* SECTION B: Hero Section */}
      <section className="relative overflow-hidden bg-[#073B80]">
        <img
          src={SERVICE_MEDIA.hero}
          alt="White rental car travelling on a scenic green highway from Vijayawada, Andhra Pradesh"
          width={1344}
          height={756}
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          decoding="async"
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
                {siteConfig.teluguName} · {siteConfig.brandName} · Vijayawada, Andhra Pradesh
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
              Car Travels in Vijayawada — Our Five Services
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
                  className={`group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl bg-[#073B80] shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
                    idx === 1 ? 'md:col-span-1 lg:col-span-2' : ''
                  }`}
                >
                  {/* Full-brightness, ultra-sharp unique photograph matching the card title */}
                  <img
                    src={svc.bgImage}
                    alt={svc.bgAlt}
                    width={1200}
                    height={670}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[1.03] contrast-[1.04] saturate-[1.08] transition duration-500 group-hover:scale-105"
                  />
                  {/* Balanced gradient scrim: bright vibrant top showing image clearly, deep readable bottom for text */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,24,52,0.18) 0%, rgba(6,24,52,0.58) 46%, rgba(6,24,52,0.92) 100%)',
                    }}
                  />

                  <div className="relative z-10 flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-md backdrop-blur-xs ${
                          idx < 3 ? 'bg-white/95 text-[#073B80]' : svc.accent
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-[var(--font-heading)] text-sm font-bold text-white/85 drop-shadow-sm tabular-nums">
                        {svc.number}
                      </span>
                    </div>

                    <div className="mt-auto pt-14">
                      <h3 className="text-[21px] font-bold leading-snug text-white drop-shadow-sm">
                        {svc.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-blue-50/95">
                        {svc.description}
                      </p>

                      <ul className="mt-3 space-y-1 text-xs font-medium text-white/95">
                        {svc.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">
                            · {item}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-5">
                        <button
                          type="button"
                          onClick={() => scrollTo(svc.id)}
                          className={`inline-flex min-h-[42px] items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold shadow-md transition active:scale-[0.98] cursor-pointer whitespace-nowrap ${svc.btnClass}`}
                        >
                          {svc.cta}
                        </button>
                      </div>
                    </div>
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

          {/* Dedicated showcase of the 3 Sedan models */}
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F5F8FC] p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#073B80]">
                  Three Sedan Models Available
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B]">
                  All three models — Swift Dzire, Hyundai Aura, and Toyota Etios Sedan — are available under the Sedan fare category.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0755A4]">
                Same Sedan tariff applies
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SEDAN_MODELS.map((model) => (
                <div
                  key={model.name}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8EFF7]">
                    <img
                      src={model.image}
                      alt={model.imageAlt}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3.5">
                    <div>
                      <div className="text-sm font-bold text-[#073B80]">{model.name}</div>
                      <div className="text-[11px] text-[#64748B]">Sedan Category</div>
                    </div>
                    <WhatsAppButton
                      message={buildVehicleWhatsAppMessage(`Sedan (${model.name})`)}
                      label="Enquire"
                      variant="compact"
                    />
                  </div>
                </div>
              ))}
            </div>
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
                Outstation One-Way Car Rental Fares from Vijayawada
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                Compare fixed fares for popular routes including Vijayawada to Guntur cab, Vijayawada
                to Vizag taxi, Tirupati, Hyderabad, and Chennai across Sedan, Ertiga, Innova, and
                Crysta. Select any fare to send a WhatsApp enquiry.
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
                Local Car Rentals in Vijayawada
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                Simple 4 Hours / 40 KM and 8 Hours / 80 KM local rental packages across Vijayawada,
                Andhra Pradesh for all four vehicle categories.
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
                  Vijayawada Airport Transfers (Gannavaram)
                </h2>
                <p className="text-[15px] leading-relaxed text-[#64748B]">
                  Please review the two separate airport services carefully. The Vijayawada – Gannavaram
                  Airport package rate applies to <strong className="text-[#D62828]">Airport Drop Only</strong>.
                </p>
              </div>
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white aspect-[16/9] lg:aspect-[21/9]">
                <img
                  src={SERVICE_MEDIA.airport}
                  alt="White sedan arriving at Gannavaram airport departure area for Vijayawada airport drop service"
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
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
                alt="Decorated white wedding cars for marriage and function car rentals in Vijayawada, Andhra Pradesh"
                width={1200}
                height={670}
                loading="lazy"
                decoding="async"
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
                  Marriage and Function Car Rentals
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
