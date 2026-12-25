import { useNavigate } from 'react-router-dom';
import { FLEET_CATEGORIES } from '../data/pricing';
import { FleetVehicleCard } from '../components/FleetVehicleCard';
import { LocalPackagesGrid, OneWayPricingTable } from '../components/PricingTables';
import { SEOHead } from '../components/SEOHead';
import { DualCallButtons } from '../components/WhatsAppAction';

export function VehiclesPage() {
  const navigate = useNavigate();

  return (
    <>
      <SEOHead
        title="Vehicles & Pricing | Hanvitha Car Travels Vijayawada"
        description="Compare Sedan, Ertiga, Innova, and Innova Crysta rentals from Hanvitha Car Travels Vijayawada with exact one-way and local rental fares."
        path="/vehicles"
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Four Vehicle Categories</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Our Vehicles &amp; Pricing
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            Sedan, Ertiga, Innova, and Innova Crysta available for local travel, one-way outstation
            drops, airport transfers, round trips, and marriage or function bookings from Vijayawada.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CATEGORIES.map((fleet) => (
              <FleetVehicleCard
                key={fleet.key}
                fleet={fleet}
                onViewPricing={() => {
                  const el = document.getElementById('vehicles-one-way');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            ))}
          </div>

          <div id="vehicles-one-way" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-[#073B80]">
              Outstation One-Way Fares from Vijayawada
            </h2>
            <OneWayPricingTable />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">Local Rental Packages</h2>
            <LocalPackagesGrid />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center space-y-4">
            <h3 className="text-lg font-bold text-[#073B80]">
              Need a Round-Trip or Marriage Function Quote?
            </h3>
            <div className="mx-auto max-w-xl">
              <DualCallButtons variant="outline" />
            </div>
            <button
              type="button"
              onClick={() => navigate('/#round-trips')}
              className="text-sm font-semibold text-[#0755A4] hover:underline cursor-pointer"
            >
              Go to Negotiable Enquiry Forms
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
