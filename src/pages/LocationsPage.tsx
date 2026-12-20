import { Check, MapPin, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { LOCATIONS } from '../data/locations';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function LocationsPage() {
  useDocumentTitle(
    'Locations – Soul Sanctuary Pakistan',
    'Visit Eco Haveli in Banigala, Islamabad, and learn about Soul Sanctuary partner venues in Lahore and Karachi.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="bg-[#F8F6F0] py-20 sm:py-24 border-b border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#85845E]">
              Locations &amp; Venues
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.08] font-normal text-[#183D32]">
              Rooted at Eco Haveli. Gathering Across Pakistan.
            </h1>
            <p className="text-[17px] leading-relaxed text-[#292C28]/82 max-w-2xl">
              Our primary sanctuary sits in the quiet greenery of Banigala, Islamabad, while
              seasonal programs and workshops extend through trusted partner venues in Lahore
              and Karachi.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#183D32]/12">
          {LOCATIONS.map((loc, idx) => (
            <article
              key={loc.id}
              className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <EditorialMaskReveal
                className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
                  <SanctuaryImage
                    src={loc.image}
                    alt={loc.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={loc.venueName}
                  />
                </div>
              </EditorialMaskReveal>

              <FadeReveal
                delay={0.08}
                className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[#85845E]">{loc.type}</p>
                <h2 className="font-serif text-[clamp(2.1rem,3.2vw,3rem)] leading-tight text-[#183D32]">
                  {loc.city} — {loc.venueName}
                </h2>
                <p className="inline-flex items-start gap-2 text-sm text-[#244C3C]">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{loc.addressSummary}</span>
                </p>
                <p className="text-[15.5px] leading-[1.78] text-[#292C28]/82">
                  {loc.description}
                </p>

                <div className="pt-2 space-y-2">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#85845E]">
                    Activities Hosted
                  </p>
                  <ul className="space-y-2">
                    {loc.activities.map((a) => (
                      <li key={a} className="flex items-start gap-2.5 text-sm text-[#292C28]/85">
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#244C3C]" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {loc.note && (
                  <p className="text-xs italic text-[#85845E] pt-1">{loc.note}</p>
                )}

                <div className="pt-3">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.location(loc.city))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire About {loc.city}</span>
                  </a>
                </div>
              </FadeReveal>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
