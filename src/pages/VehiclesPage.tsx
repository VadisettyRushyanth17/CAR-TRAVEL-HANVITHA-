import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FLEET_CATEGORIES, SEDAN_MODELS } from '../data/pricing';
import { FleetVehicleCard } from '../components/FleetVehicleCard';
import { LocalPackagesGrid, OneWayPricingTable } from '../components/PricingTables';
import { SEOHead } from '../components/SEOHead';
import { DualCallButtons, WhatsAppButton } from '../components/WhatsAppAction';
import { buildVehicleWhatsAppMessage } from '../utils/whatsapp';
import { buildVehiclesGraph } from '../utils/seoSchema';

export function VehiclesPage() {
  const navigate = useNavigate();
  const vehiclesSchema = useMemo(() => buildVehiclesGraph(), []);

  return (
    <>
      <SEOHead
        title="Rental Cars & Fleet | Hanvitha Car Travels Vijayawada"
        description="Compare Sedan (Swift Dzire, Hyundai Aura, Toyota Etios), Ertiga, Innova & Innova Crysta rentals in Vijayawada, Andhra Pradesh with fixed fares."
        path="/vehicles"
        structuredData={vehiclesSchema}
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Four Vehicle Categories</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Rental Vehicles &amp; Pricing in Vijayawada
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            Sedan (Swift Dzire, Hyundai Aura, Toyota Etios), Ertiga, Innova, and Innova Crysta
            available for local travel, one-way outstation drops, airport transfers, round trips,
            and marriage or function bookings from Vijayawada.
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

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#073B80]">Sedan Models Available</h2>
                <p className="text-sm text-[#64748B]">
                  Swift Dzire, Hyundai Aura, and Toyota Etios Sedan are all offered under the Sedan tariff.
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SEDAN_MODELS.map((model) => (
                <div
                  key={model.name}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] flex flex-col"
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
                      className="h-full w-full object-cover"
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

          <div id="vehicles-one-way" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-[#073B80]">
              Outstation One-Way Car Rental Fares from Vijayawada
            </h2>
            <OneWayPricingTable />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">
              Local Car Rentals in Vijayawada
            </h2>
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
