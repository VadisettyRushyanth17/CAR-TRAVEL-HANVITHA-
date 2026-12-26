import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../config/siteConfig';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

type PolicyType = 'privacy' | 'terms' | null;

export function Footer() {
  const [policyModal, setPolicyModal] = useState<PolicyType>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const jumpToSection = (sectionId: string) => {
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#073B80] text-blue-100 pb-20 lg:pb-0">
      <div className="container-page py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex">
              <BrandLogo onDark showTelugu showLocation />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/90">
              {siteConfig.footerDescription}
            </p>
          </div>

          {/* Five Services */}
          <div>
            <h3 className="text-sm font-semibold text-white">Our Five Services</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-blue-100">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('local-rentals')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Local Rental Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('one-way')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Outstation One-Way Trips
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('round-trips')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Outstation Round Trips
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('airport-transfers')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Airport Transfers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('marriage-functions')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Marriage &amp; Function Packages
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links & Vehicles */}
          <div>
            <h3 className="text-sm font-semibold text-white">Vehicles &amp; Pages</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-blue-100">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('vehicles')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Sedan · Ertiga · Innova · Crysta
                </button>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-white transition">
                  Vehicles Overview
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-white transition">
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-white transition">
                  Enquire Online
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Phone & WhatsApp Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white">Direct Contact</h3>
            <ul className="mt-3.5 space-y-3 text-sm text-blue-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B400]" />
                <span>
                  {siteConfig.city}, {siteConfig.state}, {siteConfig.country}
                </span>
              </li>
              {siteConfig.contacts.map((c, idx) => (
                <li key={c.id} className="space-y-1.5">
                  <a
                    href={c.telHref}
                    className="flex items-center gap-2 font-semibold text-white hover:text-blue-200 tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F5B400]" />
                    <span>
                      {c.label}: {c.display}
                    </span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(buildGeneralWhatsAppMessage(), c)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#168B43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#127337] transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp {idx + 1} · {c.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-200 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.brandName}, Vijayawada. All fares in Indian Rupees (₹).
            Direct enquiry &amp; confirmation by phone or WhatsApp.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white transition cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B80]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#172B4D] shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <h3 id="policy-modal-title" className="text-lg font-bold text-[#073B80]">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Pricing Notice'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F5F8FC] hover:text-[#073B80] cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              {policyModal === 'privacy' ? (
                <>
                  <p>{siteConfig.policies.privacy}</p>
                  <p>
                    No online card payments or sensitive financial details are collected on this
                    website.
                  </p>
                </>
              ) : (
                <>
                  <p>{siteConfig.pricingNotice}</p>
                  <p>{siteConfig.negotiationNotice}</p>
                  <p>{siteConfig.policies.cancellation}</p>
                  <p>{siteConfig.policies.payment}</p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="min-h-[42px] rounded-[10px] bg-[#073B80] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0755A4] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
