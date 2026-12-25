import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import { siteConfig, type BusinessContact } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  className?: string;
  variant?: 'solid' | 'outline' | 'floating' | 'ghost' | 'compact';
  iconOnly?: boolean;
  ariaLabel?: string;
  /** If omitted, opens a clean dual-number picker so customer can choose WhatsApp 1 (8919587083) or WhatsApp 2 (8332996729) */
  contact?: BusinessContact;
}

/**
 * Dual-number WhatsApp enquiry component for Hanvitha Car Travels.
 * - When `contact` is passed, links directly to that exact WhatsApp number via wa.me.
 * - When omitted, opens a quick contact selector allowing the customer to choose
 *   8919587083 (WhatsApp 1 / Call 1) or 8332996729 (WhatsApp 2 / Call 2) with full message preview.
 */
export function WhatsAppButton({
  message,
  label = 'WhatsApp',
  className = '',
  variant = 'solid',
  iconOnly = false,
  ariaLabel,
  contact,
}: WhatsAppButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const baseStyles: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    solid:
      'inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#168B43] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#127337] active:scale-[0.99] min-h-[44px] whitespace-nowrap cursor-pointer',
    outline:
      'inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#168B43]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#168B43] transition hover:bg-[#168B43]/5 active:scale-[0.99] min-h-[44px] whitespace-nowrap cursor-pointer',
    ghost:
      'inline-flex items-center justify-center gap-1.5 rounded-[10px] px-3 py-2 text-sm font-semibold text-[#168B43] transition hover:bg-[#168B43]/8 min-h-[40px] whitespace-nowrap cursor-pointer',
    compact:
      'inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#168B43]/10 px-3 py-1.5 text-xs font-semibold text-[#168B43] transition hover:bg-[#168B43] hover:text-white min-h-[36px] whitespace-nowrap cursor-pointer',
    floating:
      'fixed right-4 bottom-20 lg:bottom-6 lg:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#168B43] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#073B80]/25 transition hover:bg-[#127337] hover:-translate-y-0.5 cursor-pointer min-h-[48px] whitespace-nowrap',
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (contact) {
    return (
      <a
        href={buildWhatsAppUrl(message, contact)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel || `${label} ${contact.display}`}
        className={`${baseStyles[variant]} ${className}`}
      >
        <MessageCircle className={iconOnly ? 'h-5 w-5' : 'h-4 w-4 shrink-0'} />
        {!iconOnly && <span>{label}</span>}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ariaLabel || `${label} ${siteConfig.brandName}`}
        className={`${baseStyles[variant]} ${className}`}
      >
        <MessageCircle className={iconOnly ? 'h-5 w-5' : 'h-4 w-4 shrink-0'} />
        {!iconOnly && <span>{label}</span>}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073B80]/60 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-picker-title"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xl animate-fade-in-up text-left"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <h3 id="wa-picker-title" className="text-lg font-bold text-[#073B80]">
                  Send Enquiry on WhatsApp or Call
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Choose either {siteConfig.brandName} number below to confirm availability.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F5F8FC] hover:text-[#073B80] cursor-pointer"
                aria-label="Close contact chooser"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Dual Number Action Rows */}
            <div className="mt-4 space-y-2.5">
              {siteConfig.contacts.map((c, idx) => (
                <div
                  key={c.id}
                  className="flex flex-col gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="text-xs font-medium text-[#64748B]">
                      Contact {idx + 1} · {siteConfig.shortBrandName}
                    </div>
                    <div className="font-[var(--font-heading)] text-base font-bold text-[#073B80] tabular-nums">
                      {c.display}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={c.telHref}
                      className="inline-flex min-h-[40px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-lg border border-[#0755A4]/30 bg-white px-3.5 text-xs font-semibold text-[#0755A4] hover:bg-[#0755A4]/5 whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {c.label}
                    </a>
                    <a
                      href={buildWhatsAppUrl(message, c)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-lg bg-[#168B43] px-3.5 text-xs font-semibold text-white hover:bg-[#127337] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {c.whatsappLabel}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Preview */}
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#64748B]">Prepared WhatsApp Message</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0755A4] hover:underline cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#168B43]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy text'}
                </button>
              </div>
              <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#F5F8FC] p-3 font-[var(--font-body)] text-xs leading-relaxed text-[#172B4D]">
                {message}
              </pre>
            </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

/**
 * Clean dual WhatsApp button pair shown directly on forms and contact areas.
 */
export function DualWhatsAppButtons({
  message,
  labelPrefix = 'WhatsApp',
  className = '',
}: {
  message: string;
  labelPrefix?: string;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${className}`}>
      {siteConfig.contacts.map((c, idx) => (
        <a
          key={c.id}
          href={buildWhatsAppUrl(message, c)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#168B43] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#127337] active:scale-[0.99] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>
            {labelPrefix} {idx + 1} · {c.display}
          </span>
        </a>
      ))}
    </div>
  );
}

/**
 * Clean dual Call button pair shown directly on Contact and Hero sections.
 */
export function DualCallButtons({
  variant = 'outline',
  className = '',
}: {
  variant?: 'outline' | 'solid' | 'onDark';
  className?: string;
}) {
  const styles: Record<string, string> = {
    outline:
      'border border-[#0755A4]/35 bg-white text-[#073B80] hover:bg-[#0755A4]/5',
    solid: 'bg-[#0755A4] text-white hover:bg-[#073B80]',
    onDark:
      'border border-white/30 bg-white/10 text-white hover:bg-white/20',
  };
  return (
    <div className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${className}`}>
      {siteConfig.contacts.map((c, idx) => (
        <a
          key={c.id}
          href={c.telHref}
          className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition whitespace-nowrap tabular-nums ${styles[variant]}`}
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>
            Call {idx + 1} · {c.display}
          </span>
        </a>
      ))}
    </div>
  );
}
