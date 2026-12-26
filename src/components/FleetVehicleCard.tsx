import { useState } from 'react';
import { CarFront } from 'lucide-react';
import type { FleetCategory } from '../data/pricing';
import { buildVehicleWhatsAppMessage } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppAction';

interface FleetVehicleCardProps {
  fleet: FleetCategory;
  onViewPricing: () => void;
}

/**
 * Clean fleet showcase card restricted to Hanvitha Car Travels' 4 categories:
 * Sedan (with Swift Dzire, Hyundai Aura & Toyota Etios switcher), Ertiga, Innova, and Innova Crysta.
 */
export function FleetVehicleCard({ fleet, onViewPricing }: FleetVehicleCardProps) {
  const [selectedModelIndex, setSelectedModelIndex] = useState(0);
  const models = fleet.models ?? [];
  const activeModel = models[selectedModelIndex];

  const activeImage = activeModel ? activeModel.image : fleet.image;
  const activeAlt = activeModel ? activeModel.imageAlt : fleet.imageAlt;
  const whatsappVehicleLabel = activeModel ? `${fleet.name} (${activeModel.name})` : fleet.name;

  return (
    <article className="surface-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8EFF7]">
        <img
          src={activeImage}
          alt={activeAlt}
          width={1200}
          height={896}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Interactive model selector when category has multiple options (e.g., Sedan: Swift Dzire, Hyundai Aura, Toyota Etios) */}
      {models.length > 0 && (
        <div
          className="flex gap-1 border-b border-[#E2E8F0] bg-[#F5F8FC] p-1.5"
          role="tablist"
          aria-label={`${fleet.name} model options`}
        >
          {models.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              role="tab"
              aria-selected={selectedModelIndex === idx}
              onClick={() => setSelectedModelIndex(idx)}
              className={`min-h-[32px] flex-1 rounded-md px-1.5 text-[11px] font-semibold transition cursor-pointer whitespace-nowrap truncate ${
                selectedModelIndex === idx
                  ? 'bg-[#073B80] text-white shadow-xs'
                  : 'text-[#475569] hover:bg-white hover:text-[#073B80]'
              }`}
            >
              {m.shortLabel ?? m.name}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[20px] font-bold leading-snug text-[#073B80]">{fleet.name}</h3>
            <p className="mt-0.5 text-xs font-medium text-[#64748B]">
              {activeModel ? `Shown: ${activeModel.name}` : fleet.capacityLabel}
            </p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FC] text-[#0755A4]">
            <CarFront className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#475569]">{fleet.description}</p>

        {models.length > 0 && (
          <p className="mt-2.5 text-xs font-medium text-[#0755A4]">
            Options: {models.map((m) => m.name).join(' · ')}
          </p>
        )}

        <div className="mt-4 border-t border-[#E2E8F0] pt-3">
          <div className="text-[11px] font-semibold text-[#64748B]">Available Packages</div>
          <p className="mt-1 text-xs leading-relaxed text-[#172B4D]">
            {fleet.availablePackages.join(' · ')}
          </p>
        </div>

        <div className="mt-auto pt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={onViewPricing}
            className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-[#0755A4]/35 bg-white px-3 text-sm font-semibold text-[#0755A4] transition hover:bg-[#0755A4] hover:text-white cursor-pointer whitespace-nowrap"
          >
            View Pricing
          </button>
          <WhatsAppButton
            message={buildVehicleWhatsAppMessage(whatsappVehicleLabel)}
            label="WhatsApp Enquiry"
            variant="solid"
            className="min-h-[42px] px-3 text-xs sm:text-sm"
          />
        </div>
      </div>
    </article>
  );
}
