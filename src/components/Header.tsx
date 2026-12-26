import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

interface NavEntry {
  label: string;
  sectionId?: string;
  to?: string;
}

const NAV_ITEMS: NavEntry[] = [
  { label: 'Home', to: '/' },
  { label: 'Local Rentals', sectionId: 'local-rentals' },
  { label: 'One-Way Trips', sectionId: 'one-way' },
  { label: 'Round Trips', sectionId: 'round-trips' },
  { label: 'Airport Transfers', sectionId: 'airport-transfers' },
  { label: 'Functions', sectionId: 'marriage-functions' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item: NavEntry) => {
    setMenuOpen(false);
    if (item.to) {
      navigate(item.to);
      if (item.to === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (item.sectionId) {
      if (pathname !== '/') {
        navigate(`/#${item.sectionId}`);
        setTimeout(() => {
          document.getElementById(item.sectionId!)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'border-b border-[#E2E8F0]'
      }`}
    >
      {/* Slim Brand Identity & Direct Phone Bar */}
      <div className="bg-[#073B80] text-white">
        <div className="container-page flex h-8 items-center justify-between gap-3 text-[11.5px] sm:text-xs">
          <span className="truncate font-medium text-blue-100">
            <strong className="font-semibold text-white">HANVITHA CAR TRAVELS</strong>
            <span className="mx-1.5 text-blue-300" aria-hidden="true">·</span>
            Vijayawada
          </span>
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4 tabular-nums">
            {siteConfig.contacts.map((c, idx) => (
              <a
                key={c.id}
                href={c.telHref}
                className="inline-flex items-center gap-1 font-semibold text-white hover:text-blue-200 transition whitespace-nowrap"
              >
                <Phone className="h-3 w-3 text-[#F5B400] shrink-0" />
                <span>{c.display}</span>
                {idx === 0 && (
                  <span className="ml-1.5 text-blue-300 hidden sm:inline" aria-hidden="true">
                    |
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="bg-white/95 backdrop-blur-md">
        <div className="container-page flex h-[62px] lg:h-[68px] items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="shrink-0 rounded-lg focus-visible:outline-2"
            aria-label="Hanvitha Car Travels Home"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo showLocation />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo compact />
            </span>
          </Link>

          {/* Desktop Single-Line Nav */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.to ? pathname === item.to : false;
              const href = item.to ?? `/#${item.sectionId}`;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`px-3 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#0755A4] text-[#073B80]'
                      : 'border-transparent text-[#172B4D] hover:text-[#0755A4] hover:border-[#0755A4]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <Link
              to="/about"
              className="px-2.5 py-2 text-[13.5px] font-medium text-[#64748B] hover:text-[#073B80] whitespace-nowrap shrink-0"
            >
              About Us
            </Link>
            <WhatsAppButton
              message={buildGeneralWhatsAppMessage()}
              label="WhatsApp"
              variant="solid"
              className="min-h-[40px] px-4 py-2 text-xs sm:text-sm"
            />
          </div>

          {/* Tablet & Mobile Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <WhatsAppButton
              message={buildGeneralWhatsAppMessage()}
              label="WhatsApp"
              variant="solid"
              className="min-h-[40px] px-3.5 py-2 text-xs"
            />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-[#E2E8F0] text-[#073B80] hover:bg-[#F5F8FC] cursor-pointer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-[#E2E8F0] bg-white shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="container-page flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.to ?? `/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className="flex min-h-[44px] w-full items-center rounded-xl px-4 text-left text-[15px] font-medium text-[#172B4D] hover:bg-[#F5F8FC] hover:text-[#073B80] cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/about"
              className="flex min-h-[44px] items-center rounded-xl px-4 text-[15px] font-medium text-[#172B4D] hover:bg-[#F5F8FC]"
            >
              About Us
            </Link>
            <Link
              to="/faq"
              className="flex min-h-[44px] items-center rounded-xl px-4 text-[15px] font-medium text-[#172B4D] hover:bg-[#F5F8FC]"
            >
              FAQ
            </Link>

            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
              {siteConfig.contacts.map((c, idx) => (
                <a
                  key={c.id}
                  href={c.telHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#0755A4]/30 bg-[#F5F8FC] px-4 text-sm font-semibold text-[#073B80] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0755A4]" />
                  Call {idx + 1}: {c.display}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
