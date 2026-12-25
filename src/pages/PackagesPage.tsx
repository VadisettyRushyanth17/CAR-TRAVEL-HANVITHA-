import {
  AirportTransfersGrid,
  LocalPackagesGrid,
  OneWayPricingTable,
} from '../components/PricingTables';
import {
  MarriageFunctionEnquiryForm,
  RoundTripEnquiryForm,
} from '../components/EnquiryForms';
import { SERVICE_MEDIA } from '../data/pricing';
import { SEOHead } from '../components/SEOHead';

export function PackagesPage() {
  return (
    <>
      <SEOHead
        title="Pricing & Travel Packages | Hanvitha Car Travels Vijayawada"
        description="View exact local rental packages, outstation one-way fares, airport transfers, negotiable round-trip enquiries, and marriage function packages from Vijayawada."
        path="/packages"
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Complete Tariff</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Packages &amp; Pricing
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            All supplied one-way, local rental, and airport transfer fares in Indian Rupees (₹).
            Round trips and marriage &amp; function packages are negotiable on call or WhatsApp.
          </p>
        </div>
      </section>

      <div className="section-pad">
        <div className="container-page space-y-14">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">1. Local Rental Packages</h2>
            <LocalPackagesGrid />
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">
              2. Outstation One-Way Fares from Vijayawada
            </h2>
            <OneWayPricingTable />
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">3. Airport Transfers</h2>
            <AirportTransfersGrid />
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#073B80]">
              4. Outstation Round Trips (Negotiable)
            </h2>
            <RoundTripEnquiryForm />
          </section>

          <section className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <img
                src={SERVICE_MEDIA.wedding}
                alt="Decorated white wedding cars outside an Indian marriage venue"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
            <h2 className="text-2xl font-bold text-[#073B80]">
              5. Marriage &amp; Function Packages (Negotiable)
            </h2>
            <MarriageFunctionEnquiryForm />
          </section>
        </div>
      </div>
    </>
  );
}
