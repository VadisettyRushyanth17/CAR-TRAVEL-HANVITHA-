import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CarFront, Clock, HeartHandshake, MapPin, Plane, Repeat2, Route } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FLEET_CATEGORIES, SERVICE_MEDIA } from '../data/pricing';
import { SEOHead } from '../components/SEOHead';
import { DualCallButtons, DualWhatsAppButtons } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';
import { buildAboutGraph } from '../utils/seoSchema';

const OFFERED_SERVICES = [
  {
    icon: Clock,
    title: 'Local Rental Packages',
    desc: 'Flexible 4 Hours / 40 KM and 8 Hours / 80 KM local rentals across Vijayawada and nearby places.',
  },
  {
    icon: Route,
    title: 'Outstation One-Way Trips',
    desc: 'Clear vehicle-wise fixed one-way fares from Vijayawada to 12 popular Andhra Pradesh, Telangana, and Chennai destinations.',
  },
  {
    icon: Repeat2,
    title: 'Outstation Round Trips',
    desc: 'Customized multi-day and return journeys with negotiable pricing based on your route and schedule.',
  },
  {
    icon: Plane,
    title: 'Airport Transfers',
    desc: 'Dedicated transfers between Gannavaram Airport and Guntur, plus Vijayawada – Gannavaram Airport (Drop Only).',
  },
  {
    icon: HeartHandshake,
    title: 'Marriage & Function Packages',
    desc: 'Comfortable car arrangements for weddings, receptions, guest transportation, and family events with negotiable pricing.',
  },
];

export function AboutPage() {
  const aboutSchema = useMemo(() => buildAboutGraph(), []);

  return (
    <>
      <SEOHead
        title="About Hanvitha Car Travels | Vijayawada, Andhra Pradesh"
        description="Learn about Hanvitha Car Travels in Vijayawada, Andhra Pradesh—direct phone & WhatsApp car rentals with Sedan, Ertiga, Innova & Innova Crysta."
        path="/about"
        structuredData={aboutSchema}
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">
            {siteConfig.teluguName} · {siteConfig.city}
          </p>
          <h1 className="mt-2 max-w-2xl text-[30px] font-bold text-white sm:text-[40px]">
            Hanvitha Car Travels – Vijayawada
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* About the Business */}
      <section className="section-pad">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[26px] font-bold text-[#073B80] sm:text-[32px]">About Us</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              Hanvitha Car Travels provides convenient car rental and travel services from Vijayawada.
              We offer different vehicle options for local rentals, outstation one-way journeys,
              airport transfers, round trips, and special occasions. Our aim is to help customers
              find a suitable vehicle and discuss travel arrangements directly with our team.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              Instead of forcing online checkouts or hidden fees, we display clear vehicle-wise rates
              upfront and confirm every trip directly by phone or WhatsApp.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#073B80]">
              <MapPin className="h-4 w-4 text-[#D62828]" />
              Service Location: {siteConfig.city}, {siteConfig.state}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white aspect-[4/3]">
            <img
              src={SERVICE_MEDIA.aboutInterior}
              alt="Clean air-conditioned car interior for local and outstation travel in Vijayawada, Andhra Pradesh"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Five Services */}
      <section className="section-pad bg-white border-y border-[#E2E8F0]">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="text-[26px] font-bold text-[#073B80] sm:text-[32px]">Our Services</h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Five clear travel services designed for Vijayawada residents, families, pilgrims, and
              visiting guests.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERED_SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0755A4] border border-[#E2E8F0]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 text-[17px] font-bold text-[#073B80]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Options */}
      <section className="section-pad">
        <div className="container-page space-y-6">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[26px] font-bold text-[#073B80] sm:text-[32px]">
                Our Vehicle Options
              </h2>
              <p className="mt-1.5 text-[15px] text-[#64748B]">
                Choose from Sedan, Ertiga, Innova, and Innova Crysta.
              </p>
            </div>
            <Link
              to="/packages"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-[#0755A4]/35 bg-white px-4 text-sm font-semibold text-[#0755A4] hover:bg-[#0755A4] hover:text-white transition"
            >
              <CarFront className="h-4 w-4" />
              View All Pricing
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CATEGORIES.map((f) => (
              <div key={f.key} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8EFF7]">
                  <img
                    src={f.image}
                    alt={f.imageAlt}
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#073B80]">{f.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Band */}
      <section className="bg-[#073B80] py-14 text-white text-center">
        <div className="container-page max-w-2xl space-y-5">
          <h2 className="text-[26px] font-bold text-white sm:text-[32px]">
            Speak Directly With Our Team
          </h2>
          <p className="text-sm sm:text-base text-blue-100">
            Call or WhatsApp either number below to discuss vehicle availability and trip fares.
          </p>
          <div className="space-y-2.5">
            <DualWhatsAppButtons message={buildGeneralWhatsAppMessage()} labelPrefix="WhatsApp" />
            <DualCallButtons variant="onDark" />
          </div>
        </div>
      </section>
    </>
  );
}
