import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { ADDITIONAL_PROGRAMS_NOTE, PROGRAMS } from '../data/programs';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProgramsPage() {
  useDocumentTitle(
    'Programs – Soul Sanctuary Pakistan',
    'Explore the Happiness Program, Classical Hatha Yoga, Meditation Sessions, SKY Breath Meditation, Retreats, and Sound Bath Meditation.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Header */}
      <section className="bg-[#F8F6F0] py-20 sm:py-24 border-b border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#85845E]">
              Programs &amp; Offerings
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.08] font-normal text-[#183D32]">
              Experiences designed to quiet the mind and steady the heart.
            </h1>
            <p className="text-[17px] leading-relaxed text-[#292C28]/82 max-w-2xl">
              From foundational breathwork courses to unhurried weekly yoga and multi-day
              silence retreats, explore pathways suited to every stage of practice.
            </p>
          </div>
        </div>
      </section>

      {/* Varied Alternating Editorial Program Rows */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#183D32]/12">
          {PROGRAMS.map((program, idx) => {
            const reversed = idx % 2 === 1;
            const isHeroFeature = idx === 0;

            return (
              <article
                key={program.slug}
                className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <EditorialMaskReveal
                  className={`${
                    isHeroFeature ? 'lg:col-span-7' : 'lg:col-span-6'
                  } ${reversed ? 'lg:order-2' : ''}`}
                >
                  <Link
                    to={`/programs/${program.slug}`}
                    className={`group block overflow-hidden bg-[#E9E0D2] ${
                      isHeroFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SanctuaryImage
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={program.title}
                    />
                  </Link>
                </EditorialMaskReveal>

                <FadeReveal
                  delay={0.08}
                  className={`${
                    isHeroFeature ? 'lg:col-span-5' : 'lg:col-span-6'
                  } ${reversed ? 'lg:order-1' : ''} space-y-5`}
                >
                  <div className="flex items-center gap-2.5 text-xs text-[#85845E]">
                    <span className="tabular-nums">{program.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.category}</span>
                  </div>
                  <h2 className="font-serif text-[clamp(2rem,3vw,2.85rem)] leading-[1.12] text-[#183D32]">
                    <Link to={`/programs/${program.slug}`} className="hover:opacity-80 transition-opacity">
                      {program.title}
                    </Link>
                  </h2>
                  <p className="text-[15.5px] leading-[1.75] text-[#292C28]/82">
                    {program.introduction}
                  </p>
                  <div className="text-sm text-[#292C28]/72 pt-2 border-t border-[#183D32]/10 space-y-1">
                    <p><span className="font-medium text-[#183D32]">Format:</span> {program.sessionInfo.format}</p>
                    <p><span className="font-medium text-[#183D32]">Who can join:</span> {program.whoCanJoin}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <Link
                      to={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-5 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors"
                    >
                      <span>View Program Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.program(program.whatsappNote))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#183D32] nav-link-underline"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </FadeReveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Preservation Note for Full 9-Program Listing */}
      <section className="bg-[#E9E0D2]/60 border-t border-[#183D32]/10 py-14">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#85845E]">
            Official Listing Note
          </p>
          <p className="text-[15px] leading-relaxed text-[#292C28]/82">
            {ADDITIONAL_PROGRAMS_NOTE}
          </p>
          <div className="pt-2">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] nav-link-underline"
            >
              <span>Ask about upcoming sessions on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
