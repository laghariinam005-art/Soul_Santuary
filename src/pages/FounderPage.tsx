import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { FOUNDER_DATA } from '../data/founder';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function FounderPage() {
  useDocumentTitle(
    'Shahnaz Minallah – Founder & CEO | Soul Sanctuary Pakistan',
    'Read the verified biography, Art of Living journey, teaching experience, and philosophy of Shahnaz Minallah, Founder & CEO of Soul Sanctuary Pakistan.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Portrait Hero */}
      <section className="bg-[#F8F6F0] py-16 sm:py-24 border-b border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <EditorialMaskReveal className="lg:col-span-5">
            <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden bg-[#E9E0D2]">
              <SanctuaryImage
                src={FOUNDER_DATA.portrait}
                alt="Portrait of Shahnaz Minallah, Founder & CEO of Soul Sanctuary Pakistan"
                className="w-full h-full object-cover object-top"
                loading="eager"
              />
            </div>
          </EditorialMaskReveal>

          <FadeReveal className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#85845E]">
              {FOUNDER_DATA.role} · {SITE_CONFIG.brandName}
            </p>
            <h1 className="font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.04] font-normal text-[#183D32]">
              {FOUNDER_DATA.name}
            </h1>
            <p className="text-[18px] leading-[1.7] text-[#292C28]/85 max-w-xl">
              {FOUNDER_DATA.introduction}
            </p>
            <div className="pt-6 border-t border-[#183D32]/15 max-w-xl">
              <blockquote className="font-serif italic text-[28px] sm:text-[32px] leading-snug text-[#183D32]">
                “{FOUNDER_DATA.quote}”
              </blockquote>
              <p className="mt-2 text-xs text-[#85845E]">{FOUNDER_DATA.quoteAttribution}</p>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* Biography & Art of Living Journey */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <FadeReveal className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
              Biography &amp; Journey
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
              From corporate leadership to guiding stillness across Pakistan.
            </h2>
            <div className="space-y-5 text-[16px] leading-[1.82] text-[#292C28]/85">
              {FOUNDER_DATA.biographyParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </FadeReveal>

          <FadeReveal delay={0.12} className="lg:col-span-5">
            <div className="bg-[#F8F6F0] border border-[#183D32]/12 p-8 space-y-6">
              <h3 className="font-serif text-2xl text-[#183D32]">Verified Milestones</h3>
              <dl className="divide-y divide-[#183D32]/12">
                {FOUNDER_DATA.verifiedMilestones.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#85845E]">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292C28]">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-[12px] leading-relaxed text-[#85845E] pt-2">
                Only verified organizational and public-speaking records are listed here.
              </p>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* Personal Philosophy */}
      <section className="bg-[#E9E0D2]/55 border-y border-[#183D32]/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Personal Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
              Themes at the heart of her teaching.
            </h2>
          </FadeReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {FOUNDER_DATA.philosophyPoints.map((pt, idx) => (
              <FadeReveal
                key={pt.title}
                delay={idx * 0.08}
                className="pt-6 border-t border-[#183D32]/20 space-y-3"
              >
                <h3 className="font-serif text-[25px] text-[#183D32]">{pt.title}</h3>
                <p className="text-[15px] leading-[1.72] text-[#292C28]/82">{pt.description}</p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact & CTA */}
      <section className="bg-[#183D32] text-[#F8F6F0] py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <FadeReveal>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A7B89F] mb-3">
              Community Impact
            </p>
            <p className="font-serif text-[clamp(1.6rem,2.8vw,2.35rem)] leading-[1.35] text-[#F8F6F0]">
              {FOUNDER_DATA.communityImpact}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 bg-[#F8F6F0] text-[#183D32] px-6 py-3 text-sm font-medium hover:bg-[#E9E0D2] transition-colors"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F8F6F0]/40 text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#F8F6F0]/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Our Team</span>
              </a>
            </div>
          </FadeReveal>
        </div>
      </section>
    </div>
  );
}
