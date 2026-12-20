import { Mail, MapPin, MessageCircle, Ticket } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { FadeReveal } from '../animations/motion';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact – Soul Sanctuary Pakistan',
    'Connect with Soul Sanctuary Pakistan via WhatsApp, ticket enquiries, email, or visit Eco Haveli, Banigala, Islamabad.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-4.5rem)]">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 relative min-h-[340px] bg-[#183D32] text-[#F8F6F0] flex flex-col justify-end overflow-hidden">
          <SanctuaryImage
            src={SITE_CONFIG.media.ecoHaveli}
            alt="Eco Haveli cottage courtyard in Banigala, Islamabad"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,41,33,0.28) 0%, rgba(16,41,33,0.88) 100%)',
            }}
          />
          <div className="relative z-10 p-8 sm:p-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A7B89F]">
              {SITE_CONFIG.brandName}
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.08] font-normal">
              Reach Out Directly.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#F8F6F0]/85 max-w-sm">
              WhatsApp is our primary communication channel for program details, weekly
              attendance, volunteering, and event registration.
            </p>
          </div>
        </div>

        {/* Right Direct Contact Column */}
        <div className="lg:col-span-7 bg-[#F8F6F0] p-8 sm:p-14 lg:p-16 flex items-center">
          <FadeReveal className="w-full max-w-xl space-y-10">
            <div className="space-y-6">
              <div className="pb-6 border-b border-[#183D32]/15 space-y-3">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#85845E]">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>General WhatsApp</span>
                </p>
                <p className="font-serif text-3xl text-[#183D32] tabular-nums">
                  {SITE_CONFIG.whatsapp.generalDisplay}
                </p>
                <p className="text-sm text-[#292C28]/78">
                  For programs, weekly yoga, Sunday Follow-up Kriya, volunteering, and general questions.
                </p>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general, 'general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors mt-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="pb-6 border-b border-[#183D32]/15 space-y-3">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#85845E]">
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Ticket &amp; Registration Enquiries</span>
                </p>
                <p className="font-serif text-3xl text-[#183D32] tabular-nums">
                  {SITE_CONFIG.whatsapp.ticketsDisplay}
                </p>
                <p className="text-sm text-[#292C28]/78">
                  For The Annual Soul Fest, Lahore Happiness Programme, and Winter Silence Retreat bookings.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Hello, I would like to enquire about event tickets and registration.',
                    'tickets'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#183D32]/30 text-[#183D32] px-6 py-3 text-sm font-medium hover:bg-[#E9E0D2] transition-colors mt-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ticket Enquiry on WhatsApp</span>
                </a>
              </div>

              <div className="pb-6 border-b border-[#183D32]/15 space-y-2">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#85845E]">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="block font-serif text-2xl sm:text-3xl text-[#183D32] hover:opacity-75 transition-opacity break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#85845E]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Sanctuary Address</span>
                </p>
                <p className="text-[16px] leading-relaxed text-[#292C28]">
                  {SITE_CONFIG.address.line1}
                  <br />
                  {SITE_CONFIG.address.line2}
                </p>
                <p className="text-xs italic text-[#85845E]">
                  Also hosting partner-venue cohorts in Lahore &amp; Karachi.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#183D32]/10 text-xs text-[#85845E] space-y-1">
              <p className="font-medium text-[#183D32]">Community Channels</p>
              <p>{SITE_CONFIG.social.facebookNote}</p>
            </div>
          </FadeReveal>
        </div>
      </section>
    </div>
  );
}
