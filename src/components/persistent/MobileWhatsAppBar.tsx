'use client';

import { getGenericWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppButton';

export default function MobileWhatsAppBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a
        href={getGenericWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-whatsapp text-white h-14 font-semibold text-base"
        style={{ animation: 'whatsapp-pulse 2s ease-in-out infinite' }}
      >
        <WhatsAppIcon className="w-5 h-5" />
        Book on WhatsApp
      </a>
    </div>
  );
}
