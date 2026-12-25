import { Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

/**
 * Compact sticky mobile action bar (<= 60px high, well under the 15% mobile sticky cap).
 * Provides instant access to Call 1 (8919587083), Call 2 (8332996729), and dual WhatsApp picker.
 */
export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E8F0] bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_-4px_16px_rgba(7,59,128,0.1)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={siteConfig.contacts[0].telHref}
          className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-[10px] border border-[#0755A4]/30 bg-[#F5F8FC] px-2 text-xs font-semibold text-[#073B80] whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#0755A4] shrink-0" />
          Call 1
        </a>
        <a
          href={siteConfig.contacts[1].telHref}
          className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-[10px] border border-[#0755A4]/30 bg-[#F5F8FC] px-2 text-xs font-semibold text-[#073B80] whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#0755A4] shrink-0" />
          Call 2
        </a>
        <WhatsAppButton
          message={buildGeneralWhatsAppMessage()}
          label="WhatsApp"
          variant="solid"
          className="min-h-[42px] w-full px-2 text-xs"
        />
      </div>
    </div>
  );
}
