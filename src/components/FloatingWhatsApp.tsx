import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general, 'general')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Soul Sanctuary Pakistan on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] border border-[#F8F6F0]/25 px-4 py-3 shadow-lg hover:bg-[#244C3C] transition-colors"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline text-[13px] font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
