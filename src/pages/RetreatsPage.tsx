import { Calendar, MapPin, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function RetreatsPage() {
  useDocumentTitle(
    'Retreats – Soul Sanctuary Pakistan',
    'Step away from the noise and reconnect with yourself through silence, yoga, meditation, and nature retreats at Eco Haveli, Banigala, Islamabad.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Cinematic Nature Hero */}
      <section className="relative min-h-[70vh] flex items-end bg-[#102921] text-[#F8F6F0] overflow-hidden">
        <img
          src={SITE_CONFIG.media.outdoorYoga}
          alt="Outdoor wooden yoga deck overlooking misty Islamabad hills at dawn"
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,41,33,0.45) 0%, rgba(16,41,33,0.28) 40%, rgba(16,41,33,0.92) 100%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A7B89F] mb-4">
            Retreats · Eco Haveli, Banigala
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.07] font-normal max-w-3xl">
            Step Away From the Noise.{' '}
            <span className="italic text-[#E9E0D2]">Reconnect With Yourself.</span>
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-[#F8F6F0]/86 max-w-xl">
            Unhurried multi-day immersions in nature, silence, yoga, breathwork, and warm
            community at our hillside sanctuary in Islamabad.
          </p>
        </div>
      </section>

      {/* Retreat Philosophy & Eco Haveli */}
      <section className="bg-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <FadeReveal className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
              Retreat Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
              Rest is not an escape — it is how we return clearer.
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
              Modern life asks our attention to scatter across hundreds of signals each day.
              Our seasonal retreats gently remove that friction — trading notifications for
              birdsong, morning breathwork, quiet garden pathways, and honest stillness.
            </p>
            <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
              Held at Eco Haveli in Banigala, every retreat blends classical yoga, guided
              meditations, stretches of noble silence, simple nourishing meals, and evening
              reflections beneath the open sky.
            </p>
          </FadeReveal>

          <EditorialMaskReveal className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
              <SanctuaryImage
                src={SITE_CONFIG.media.ecoHaveli}
                alt="Peaceful garden cottage at Eco Haveli draped in bougainvillea"
                className="w-full h-full object-cover"
              />
            </div>
          </EditorialMaskReveal>
        </div>
      </section>

      {/* Elements Grid */}
      <section className="bg-[#E9E0D2]/55 border-y border-[#183D32]/10 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { title: 'Nature', text: 'Trees, hills, and morning light around Eco Haveli.' },
              { title: 'Yoga', text: 'Gentle morning posture and mobility practice.' },
              { title: 'Meditation', text: 'Guided sittings and breathwork for nervous-system calm.' },
              { title: 'Silence', text: 'Uninterrupted quiet to listen deeply without rushing.' },
              { title: 'Community', text: 'Shared meals and warm, unforced fellowship.' },
            ].map((el, idx) => (
              <FadeReveal
                key={el.title}
                delay={idx * 0.05}
                className="pt-5 border-t border-[#183D32]/20 space-y-2"
              >
                <h3 className="font-serif text-[26px] text-[#183D32]">{el.title}</h3>
                <p className="text-sm leading-relaxed text-[#292C28]/80">{el.text}</p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Upcoming Retreat */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialMaskReveal className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
              <SanctuaryImage
                src={SITE_CONFIG.media.meditationHall}
                alt="Candlelit meditation hall inside the sanctuary at dusk"
                className="w-full h-full object-cover"
              />
            </div>
          </EditorialMaskReveal>

          <FadeReveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
              Upcoming Retreat
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.4vw,3.1rem)] leading-tight text-[#183D32]">
              Winter Silence Retreat
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#244C3C] font-medium">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-4 h-4" />
                21–24 January 2027
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Eco Haveli, Islamabad
              </span>
            </div>
            <p className="text-[16px] leading-[1.78] text-[#292C28]/85">
              Four quiet days in the crisp winter stillness of Banigala. Designed for rest,
              reflection, breathwork, and deeper silence away from screens and daily hurry.
            </p>
            <div className="pt-3">
              <a
                href={buildWhatsAppUrl(
                  WHATSAPP_MESSAGES.event('Winter Silence Retreat', '21–24 January 2027'),
                  'tickets'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3.5 text-sm font-medium hover:bg-[#244C3C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Retreat Enquiry on WhatsApp</span>
              </a>
            </div>
          </FadeReveal>
        </div>
      </section>
    </div>
  );
}
