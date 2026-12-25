import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { siteConfig } from '../config/siteConfig';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { DualWhatsAppButtons } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

export function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title={`Frequently Asked Questions | ${siteConfig.brandName}`}
        description="Answers about Hanvitha Car Travels Vijayawada: Sedan, Ertiga, Innova, Crysta, local rentals, one-way fares, airport drop only, and direct WhatsApp enquiries."
        path="/faq"
        structuredData={faqSchema}
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Help &amp; Clarity</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            Clear answers about our five services, four vehicle categories, displayed fares, and
            direct phone or WhatsApp booking process.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-10">
          <FAQAccordion items={FAQS} defaultOpenId="faq-1" />

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-[#073B80] sm:text-2xl">
              Still Have Questions?
            </h2>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#64748B]">
              Reach Hanvitha Car Travels directly on either number below for availability and trip
              details.
            </p>
            <DualWhatsAppButtons
              message={buildGeneralWhatsAppMessage('I have a quick question about car rentals.')}
              labelPrefix="WhatsApp"
            />
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0755A4] hover:underline"
              >
                Go to Contact Page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
