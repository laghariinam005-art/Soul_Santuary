import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { PROGRAMS } from '../data/programs';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = PROGRAMS.find((p) => p.slug === slug);

  useDocumentTitle(
    program
      ? `${program.title} – Soul Sanctuary Pakistan`
      : 'Program Not Found – Soul Sanctuary Pakistan',
    program?.shortSubtitle ?? 'Explore wellness programs at Soul Sanctuary Pakistan.'
  );

  if (!program) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <h1 className="font-serif text-4xl text-[#183D32]">Program not found</h1>
        <p className="text-[#292C28]/80">
          The program you are looking for may have moved. Browse all verified offerings below.
        </p>
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Programs</span>
        </Link>
      </div>
    );
  }

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Hero */}
      <section className="bg-[#F8F6F0] py-14 sm:py-20 border-b border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#85845E] hover:text-[#183D32] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Programs</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
                {program.index} · {program.category}
              </p>
              <h1 className="font-serif text-[clamp(2.35rem,4.2vw,3.85rem)] leading-[1.08] font-normal text-[#183D32]">
                {program.title}
              </h1>
              <p className="text-[17px] leading-relaxed text-[#292C28]/85 max-w-xl">
                {program.introduction}
              </p>
              <div className="pt-3 flex flex-wrap gap-4">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.program(program.whatsappNote))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3.5 text-sm font-medium hover:bg-[#244C3C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 border border-[#183D32]/30 text-[#183D32] px-6 py-3.5 text-sm font-medium hover:bg-[#183D32]/5 transition-colors"
                >
                  <span>Check Dates</span>
                </Link>
              </div>
            </FadeReveal>

            <EditorialMaskReveal className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
                <SanctuaryImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </EditorialMaskReveal>
          </div>
        </div>
      </section>

      {/* Details & Benefits */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <FadeReveal className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-[#183D32]">The Experience</h2>
              <p className="text-[16px] leading-[1.8] text-[#292C28]/85">{program.experience}</p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#183D32]/12">
              <h2 className="font-serif text-3xl text-[#183D32]">Benefits</h2>
              <ul className="space-y-3">
                {program.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15.5px] text-[#292C28]/85">
                    <Check className="w-4 h-4 mt-1 shrink-0 text-[#244C3C]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#183D32]/12">
              <h2 className="font-serif text-3xl text-[#183D32]">Who Can Join</h2>
              <p className="text-[16px] leading-[1.78] text-[#292C28]/85">
                {program.whoCanJoin}
              </p>
            </div>
          </FadeReveal>

          <FadeReveal delay={0.1} className="lg:col-span-5">
            <div className="bg-[#F8F6F0] border border-[#183D32]/12 p-8 space-y-6 lg:sticky lg:top-28">
              <h3 className="font-serif text-2xl text-[#183D32]">Session Information</h3>
              <dl className="divide-y divide-[#183D32]/12 text-sm">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#85845E]">Format</dt>
                  <dd className="mt-1 text-[#292C28]">{program.sessionInfo.format}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#85845E]">Schedule</dt>
                  <dd className="mt-1 text-[#292C28]">{program.sessionInfo.schedule}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#85845E]">Locations</dt>
                  <dd className="mt-1 text-[#292C28]">{program.sessionInfo.locations}</dd>
                </div>
                <div className="py-3.5 last:pb-0">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#85845E]">Guidance</dt>
                  <dd className="mt-1 text-[#292C28]">{program.sessionInfo.guidance}</dd>
                </div>
              </dl>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.program(program.whatsappNote))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#183D32] text-[#F8F6F0] px-5 py-3.5 text-sm font-medium hover:bg-[#244C3C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire via WhatsApp</span>
              </a>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* Related Programs */}
      <section className="bg-[#E9E0D2]/50 border-t border-[#183D32]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-[#183D32] mb-10">Explore Other Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherPrograms.map((p) => (
              <Link
                key={p.slug}
                to={`/programs/${p.slug}`}
                className="group space-y-3 border-t border-[#183D32]/15 pt-5"
              >
                <p className="text-xs text-[#85845E]">{p.category}</p>
                <h3 className="font-serif text-2xl text-[#183D32] group-hover:opacity-75 transition-opacity">
                  {p.title}
                </h3>
                <p className="text-sm text-[#292C28]/78">{p.shortSubtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#183D32] pt-1">
                  <span>View details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
