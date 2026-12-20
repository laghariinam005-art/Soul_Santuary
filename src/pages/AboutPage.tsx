import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About Us – Soul Sanctuary Pakistan',
    'Discover the story, philosophy, mission, and vision of Soul Sanctuary Pakistan — a center for self mastery, conscious living, and service.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Editorial Hero */}
      <section className="bg-[#183D32] text-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A7B89F]">
              Our Story · About Soul Sanctuary
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.08] font-normal">
              More Than a Place. <span className="italic text-[#E9E0D2]">A Way of Living.</span>
            </h1>
            <p className="text-[17px] leading-relaxed text-[#F8F6F0]/82 max-w-2xl">
              {SITE_CONFIG.identity} Born from a quiet conviction that peace is practical,
              learnable, and meant to be shared in community.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are & Our Beginning */}
      <section className="bg-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <FadeReveal className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">Who We Are</h2>
              <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
                Soul Sanctuary Pakistan is a wellness and mindfulness organization dedicated
                to mental well-being, emotional steadiness, and conscious community living.
                From our home at Eco Haveli in Banigala, Islamabad — and through partner
                venues in Lahore and Karachi — we create welcoming environments for yoga,
                meditation, rhythmic breathwork, and restorative silence.
              </p>
            </div>
            <div className="pt-8 border-t border-[#183D32]/15 space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">Our Beginning</h2>
              <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
                Shaped by Founder Shahnaz Minallah’s own journey through personal loss,
                recovery, and years of teaching with The Art of Living Pakistan chapter,
                the sanctuary began as an answer to a simple human need: a calm place away
                from relentless noise where people could breathe deeply, heal honestly, and
                belong to a grounded community.
              </p>
            </div>
          </FadeReveal>

          <EditorialMaskReveal className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
              <SanctuaryImage
                src={SITE_CONFIG.media.ecoHaveli}
                alt="Courtyard garden cottage at Eco Haveli in Banigala"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#292C28]/65">
              Eco Haveli, Peach St. Eco Lodge — Banigala, Islamabad.
            </p>
          </EditorialMaskReveal>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="bg-[#E9E0D2]/55 border-y border-[#183D32]/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <FadeReveal className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">Our Mission</p>
            <h2 className="font-serif text-3xl sm:text-[38px] leading-tight text-[#183D32]">
              Making inner calm accessible in daily life.
            </h2>
            <p className="text-[16px] leading-[1.78] text-[#292C28]/85">
              To offer honest, grounded practices in breathwork, yoga, meditation, and
              reflective living that help individuals navigate stress, grief, and modern
              demands with greater clarity and warmth.
            </p>
          </FadeReveal>

          <FadeReveal delay={0.1} className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">Our Vision</p>
            <h2 className="font-serif text-3xl sm:text-[38px] leading-tight text-[#183D32]">
              Communities anchored in presence and care.
            </h2>
            <p className="text-[16px] leading-[1.78] text-[#292C28]/85">
              A culture across Pakistan where self-mastery, emotional literacy, gentle
              stewardship of nature, and everyday kindness are practiced naturally across
              homes, campuses, and workplaces.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-2xl mb-16">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Our Philosophy
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] text-[#183D32]">
              Five quiet principles that shape every gathering.
            </h2>
          </FadeReveal>

          <div className="divide-y divide-[#183D32]/12 border-y border-[#183D32]/12">
            {[
              {
                num: '01',
                title: 'Self Mastery',
                text: 'Learning to observe the breath, steady the nervous system, and respond to life’s challenges with composure rather than reactivity.',
              },
              {
                num: '02',
                title: 'Conscious Living',
                text: 'Bringing attentiveness into ordinary routines — rest, nourishment, speech, work, and meaningful relationships.',
              },
              {
                num: '03',
                title: 'Service to Humanity',
                text: 'Listening deeply, welcoming newcomers without judgment, and turning personal stillness into steady compassion for others.',
              },
              {
                num: '04',
                title: 'Service to Nature',
                text: 'Gathering gently within living landscapes, honoring the trees, light, water, and earth that sustain Eco Haveli and our cities.',
              },
              {
                num: '05',
                title: 'Our Community',
                text: 'Sustaining weekly yoga circles, Sunday Follow-up Kriya, seasonal retreats, and annual reunions where strangers become family.',
              },
            ].map((p, idx) => (
              <FadeReveal
                key={p.num}
                delay={idx * 0.04}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <span className="md:col-span-1 text-xs font-medium tracking-[0.15em] text-[#85845E] tabular-nums">
                  {p.num}
                </span>
                <h3 className="md:col-span-4 font-serif text-[28px] text-[#183D32]">{p.title}</h3>
                <p className="md:col-span-7 text-[15.5px] leading-[1.75] text-[#292C28]/82">
                  {p.text}
                </p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Atmospheric Banner & Quote */}
      <section className="relative min-h-[420px] flex items-center bg-[#183D32] text-[#F8F6F0] overflow-hidden">
        <img
          src={SITE_CONFIG.media.lakesideSunset}
          alt="Calm twilight lake reflecting soft amber sky"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center space-y-6">
          <p className="font-serif italic text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.25]">
            “{SITE_CONFIG.serviceMotto}”
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <Link
              to="/founder"
              className="inline-flex items-center gap-2 bg-[#F8F6F0] text-[#183D32] px-6 py-3 text-sm font-medium hover:bg-[#E9E0D2] transition-colors"
            >
              <span>Meet Our Founder</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F8F6F0]/45 text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#F8F6F0]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
