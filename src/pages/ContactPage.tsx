import React, { useMemo, useState } from 'react';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { isValidIndianPhone } from '../utils/format';
import { buildContactWhatsAppMessage } from '../utils/whatsapp';
import { DualCallButtons, DualWhatsAppButtons } from '../components/WhatsAppAction';
import { SEOHead } from '../components/SEOHead';
import { buildContactGraph } from '../utils/seoSchema';

export function ContactPage() {
  const contactSchema = useMemo(() => buildContactGraph(), []);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState('Local Rental Package');
  const [travelDetails, setTravelDetails] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  const composedMessage = buildContactWhatsAppMessage({
    name,
    mobile,
    service,
    travelDetails,
    message,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please enter your name.';
    if (!mobile.trim()) {
      errs.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianPhone(mobile)) {
      errs.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!message.trim()) errs.message = 'Please enter your enquiry message.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setReady(false);
      return;
    }
    setReady(true);
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Hanvitha Car Travels Vijayawada, AP"
        description="Call or WhatsApp Hanvitha Car Travels in Vijayawada, Andhra Pradesh on 8919587083 or 8332996729 for cab availability, fares & wedding cars."
        path="/contact"
        structuredData={contactSchema}
      />

      <section className="bg-[#073B80] py-12 text-white lg:py-16">
        <div className="container-page">
          <p className="text-xs font-semibold text-[#F5B400]">Direct Contact</p>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[40px]">
            Contact {siteConfig.brandName}
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-blue-100">
            Vijayawada, Andhra Pradesh. Reach us directly by phone or WhatsApp on either number
            below to check availability and finalize pricing.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Phone & WhatsApp Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#073B80]">{siteConfig.brandName}</h2>
                <p className="mt-0.5 text-sm font-medium text-[#D62828]">{siteConfig.teluguName}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-[#475569]">
                  <MapPin className="h-4 w-4 text-[#0755A4] shrink-0" />
                  <span>
                    {siteConfig.city}, {siteConfig.state}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4 space-y-3">
                <div className="text-xs font-semibold text-[#64748B]">Direct Phone Numbers</div>
                {siteConfig.contacts.map((c, idx) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#0755A4]" />
                      <span className="font-[var(--font-heading)] text-base font-bold text-[#073B80] tabular-nums">
                        {c.display}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#64748B]">Line {idx + 1}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-semibold text-[#073B80]">Quick Call</div>
                <DualCallButtons variant="outline" />
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-semibold text-[#168B43]">Quick WhatsApp</div>
                <DualWhatsAppButtons message={composedMessage} labelPrefix="WhatsApp" />
              </div>

              <p className="text-xs leading-relaxed text-[#64748B]">
                {siteConfig.negotiationNotice}
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#073B80] sm:text-2xl">Send an Enquiry</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Fill in your requirements below and send the formatted enquiry directly to either
                WhatsApp number.
              </p>

              {ready && (
                <div className="mt-5 rounded-xl border border-[#168B43]/30 bg-[#168B43]/5 p-4 space-y-3">
                  <div className="flex items-start gap-2.5 text-sm font-medium text-[#073B80]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#168B43]" />
                    <span>
                      Your WhatsApp enquiry is ready. Choose WhatsApp 1 or WhatsApp 2 below to send
                      it immediately.
                    </span>
                  </div>
                  <DualWhatsAppButtons message={composedMessage} labelPrefix="WhatsApp" />
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Name *
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#D62828]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-mobile" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Mobile Number *
                    </label>
                    <input
                      id="cf-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm text-[#172B4D] tabular-nums"
                    />
                    {errors.mobile && <p className="mt-1 text-xs text-[#D62828]">{errors.mobile}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-service" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Required Service
                    </label>
                    <select
                      id="cf-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm text-[#172B4D]"
                    >
                      <option>Local Rental Package</option>
                      <option>Outstation One-Way Trip</option>
                      <option>Outstation Round Trip</option>
                      <option>Airport Transfer</option>
                      <option>Marriage &amp; Function Package</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cf-details" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Travel Details (Route / Date / Vehicle)
                    </label>
                    <input
                      id="cf-details"
                      type="text"
                      value={travelDetails}
                      onChange={(e) => setTravelDetails(e.target.value)}
                      placeholder="e.g., Vijayawada to Vizag, Ertiga"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] px-3.5 text-sm text-[#172B4D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                    Message *
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your pickup timing, passengers, preferred car, or questions..."
                    className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F5F8FC] p-3.5 text-sm text-[#172B4D]"
                  />
                  {errors.message && <p className="mt-1 text-xs text-[#D62828]">{errors.message}</p>}
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#073B80] px-6 text-sm font-semibold text-white transition hover:bg-[#0755A4] cursor-pointer"
                  >
                    Prepare WhatsApp Enquiry
                  </button>
                  <DualWhatsAppButtons message={composedMessage} labelPrefix="Send to WhatsApp" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
