import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Calendar, MapPin, MessageCircle } from 'lucide-react';
import { SanctuaryHero3D } from '../components/SanctuaryHero3D';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { ArchivalBotanicalPlate, BotanicalMark } from '../components/BotanicalMark';
import {
  AnimatedStat,
  EditorialMaskReveal,
  FadeReveal,
  SANCTUARY_EASE,
} from '../animations/motion';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { PROGRAMS } from '../data/programs';
import { PAST_EVENTS, UPCOMING_EVENTS, WEEKLY_ACTIVITIES } from '../data/events';
import { FOUNDER_DATA } from '../data/founder';
import { GALLERY_ITEMS } from '../data/gallery';
import { LOCATIONS } from '../data/locations';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Soul Sanctuary Pakistan – Come Home to Yourself',
    'Soul Sanctuary Pakistan is a center for self mastery and conscious living offering yoga, meditation, SKY breathwork, and retreats at Eco Haveli, Islamabad.'
  );

  const featuredGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. CINEMATIC 3D HERO */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#102921] text-[#F8F6F0] overflow-hidden">
        {/* Background photography with mask reveal & slow zoom */}
        <motion.div
          initial={{ opacity: 0.4, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: SANCTUARY_EASE }}
          className="absolute inset-0 z-0"
        >
          <img
            src={SITE_CONFIG.media.heroForest}
            alt="Sunlit hilltop forest sanctuary overlooking Banigala pines near Islamabad"
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hero-ken-burns"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(16,41,33,0.90) 0%, rgba(24,61,50,0.68) 46%, rgba(16,41,33,0.34) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,41,33,0.45) 0%, rgba(16,41,33,0) 28%, rgba(16,41,33,0.55) 100%)',
            }}
          />
        </motion.div>

        {/* Subtle interactive 3D organic layer (desktop GPU) */}
        <SanctuaryHero3D />

        {/* Spacer for fixed header */}
        <div className="h-20 relative z-20" />

        {/* Asymmetric editorial composition */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 lg:py-16">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: SANCTUARY_EASE }}
              className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#E9E0D2]/90 mb-5"
            >
              Soul Sanctuary Pakistan · {SITE_CONFIG.identity}
            </motion.p>

            <h1 className="font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#F8F6F0]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: SANCTUARY_EASE }}
                  className="block"
                >
                  Find Your Stillness.
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.42, ease: SANCTUARY_EASE }}
                  className="block italic text-[#E9E0D2]"
                >
                  Discover Your Strength.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.62, ease: SANCTUARY_EASE }}
              className="mt-6 text-[16px] sm:text-[17.5px] leading-relaxed text-[#F8F6F0]/86 max-w-xl"
            >
              A space for conscious living, meaningful connection and experiences that bring
              greater balance to everyday life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.8, ease: SANCTUARY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/programs"
                className="inline-flex items-center gap-2.5 bg-[#F8F6F0] text-[#183D32] px-6 py-3.5 text-sm font-medium hover:bg-[#E9E0D2] transition-colors whitespace-nowrap"
              >
                <span>Explore Our Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-[#F8F6F0]/45 text-[#F8F6F0] px-6 py-3.5 text-sm font-medium hover:bg-[#F8F6F0]/10 transition-colors whitespace-nowrap"
              >
                <span>Discover Our Story</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom hero bar: upcoming gathering notice & scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: SANCTUARY_EASE }}
          className="relative z-20 border-t border-[#F8F6F0]/18"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Link
              to="/events"
              className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#F8F6F0]/90 hover:text-white transition-colors"
            >
              <span className="uppercase tracking-[0.16em] text-[#A7B89F] font-medium">
                Upcoming
              </span>
              <span aria-hidden="true" className="text-[#F8F6F0]/40">·</span>
              <span className="font-serif text-[17px] leading-none">
                The Annual Soul Fest — 11–13 December 2026
              </span>
              <span aria-hidden="true" className="text-[#F8F6F0]/40 hidden sm:inline">·</span>
              <span className="text-[#E9E0D2]/85">Eco Haveli, Islamabad</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="#welcome"
              className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F8F6F0]/75 hover:text-white transition-colors shrink-0"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* 2. WELCOME & ORGANIZATION INTRODUCTION */}
      <section id="welcome" className="bg-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeReveal className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
                Welcome · {SITE_CONFIG.tagline}
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.12] font-normal text-[#183D32]">
                A Sanctuary for Body, Breath &amp; Soul.
              </h2>
              <p className="text-[16px] leading-[1.75] text-[#292C28]/85 max-w-xl">
                Soul Sanctuary Pakistan brings together yoga, meditation, rhythmic breathwork,
                and conscious community gatherings for people seeking calm, clarity, and
                emotional steadiness amidst modern life.
              </p>
              <p className="text-[16px] leading-[1.75] text-[#292C28]/85 max-w-xl">
                Rooted at Eco Haveli in the quiet hills of Banigala, Islamabad, our courses
                and gatherings extend across partner venues in Lahore and Karachi — creating
                welcoming spaces to pause, breathe, and reconnect with what matters most.
              </p>
              <div className="pt-5 border-t border-[#183D32]/15">
                <p className="font-serif italic text-[22px] sm:text-[24px] leading-snug text-[#183D32]">
                  “{SITE_CONFIG.serviceMotto}”
                </p>
              </div>
            </FadeReveal>

            <EditorialMaskReveal delay={0.12} className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9E0D2]">
                <SanctuaryImage
                  src={SITE_CONFIG.media.ecoHaveli}
                  alt="Eco Haveli garden courtyard framed by bougainvillea and stone pathways in Banigala"
                  className="w-full h-full object-cover"
                  fallbackTitle="Eco Haveli, Banigala"
                />
              </div>
              <p className="mt-3 text-xs font-serif italic text-[#292C28]/65">
                Eco Haveli, Banigala, Islamabad — our home for weekly yoga, silence retreats, and community gatherings.
              </p>
            </EditorialMaskReveal>
          </div>
        </div>
      </section>

      {/* 3. MISSION & PHILOSOPHY */}
      <section className="bg-[#E9E0D2]/60 border-y border-[#183D32]/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Mission &amp; Philosophy
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.15] text-[#183D32]">
              Simple practices, lived gently and shared widely.
            </h2>
          </FadeReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {[
              {
                num: '01',
                title: 'Self Mastery',
                text: 'Practical tools of breath, posture, and silent awareness that help the nervous system settle and strengthen resilience through ordinary days.',
              },
              {
                num: '02',
                title: 'Conscious Living',
                text: 'Cultivating presence in how we speak, rest, gather, and care for our minds — stepping beyond hurry toward steadier joy and balance.',
              },
              {
                num: '03',
                title: 'Service to Humanity & Nature',
                text: 'Inner stillness naturally overflows into kindness: nurturing welcoming communities, stewarding green spaces, and showing up in sincere service.',
              },
            ].map((item, idx) => (
              <FadeReveal
                key={item.num}
                delay={idx * 0.08}
                className="pt-6 border-t border-[#183D32]/20 space-y-3"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-[#85845E] tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-serif text-[27px] leading-tight text-[#183D32]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#292C28]/80">{item.text}</p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ANIMATED STATISTICS */}
      <section className="bg-[#183D32] text-[#F8F6F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#F8F6F0]/15">
            {SITE_CONFIG.stats.map((stat) => (
              <FadeReveal
                key={stat.label}
                className="pt-8 first:pt-0 md:pt-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center md:text-left"
              >
                <div className="font-serif text-[clamp(2.75rem,4.5vw,4rem)] leading-none font-normal text-[#E9E0D2]">
                  <AnimatedStat
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={'decimals' in stat ? stat.decimals : 0}
                  />
                </div>
                <p className="mt-3 text-[15px] font-medium text-[#F8F6F0]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#A7B89F]">{stat.detail}</p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER PREVIEW */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <EditorialMaskReveal className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden bg-[#E9E0D2]">
                <SanctuaryImage
                  src={FOUNDER_DATA.portrait}
                  alt="Shahnaz Minallah, Founder and CEO of Soul Sanctuary Pakistan"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Shahnaz Minallah"
                />
              </div>
            </EditorialMaskReveal>

            <FadeReveal delay={0.1} className="lg:col-span-7 space-y-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
                Founder &amp; CEO
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.1] text-[#183D32]">
                {FOUNDER_DATA.name}
              </h2>
              <p className="text-[16px] leading-[1.78] text-[#292C28]/85 max-w-2xl">
                {FOUNDER_DATA.introduction} After a corporate career and profound personal loss,
                she discovered the transformative breathwork and meditation practices of The Art
                of Living — going on to serve as co-chairperson and senior teacher for its
                Pakistan chapter and guide over 300 courses nationwide.
              </p>
              <div className="py-5 border-y border-[#183D32]/12 max-w-xl">
                <p className="font-serif italic text-[26px] leading-snug text-[#183D32]">
                  “{FOUNDER_DATA.quote}”
                </p>
                <p className="mt-2 text-xs text-[#85845E]">{FOUNDER_DATA.quoteAttribution}</p>
              </div>
              <div className="pt-1">
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] hover:text-[#244C3C] nav-link-underline"
                >
                  <span>Read full biography</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* 6. PROGRAMS & SERVICES */}
      <section className="bg-[#F8F6F0] py-20 sm:py-28 border-t border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <FadeReveal className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
                Programs &amp; Practices
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[1.12] text-[#183D32]">
                Pathways back to calm, breath, and presence.
              </h2>
            </FadeReveal>
            <FadeReveal delay={0.1}>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] nav-link-underline whitespace-nowrap"
              >
                <span>View all programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {PROGRAMS.map((program, idx) => (
              <FadeReveal key={program.slug} delay={idx * 0.05} className="group flex flex-col">
                <Link to={`/programs/${program.slug}`} className="block overflow-hidden aspect-[4/3] bg-[#E9E0D2]">
                  <SanctuaryImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={program.title}
                  />
                </Link>
                <div className="pt-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#85845E]">
                    <span className="tabular-nums">{program.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.category}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-[26px] leading-snug text-[#183D32] group-hover:text-[#244C3C] transition-colors">
                    <Link to={`/programs/${program.slug}`}>{program.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#292C28]/78 flex-1">
                    {program.shortSubtitle}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#183D32]/10 flex items-center justify-between">
                    <Link
                      to={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#183D32] hover:opacity-75 transition-opacity"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.program(program.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#244C3C] hover:underline"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. UPCOMING EVENTS & WORKSHOPS */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <FadeReveal className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
                Upcoming Gatherings
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[1.12] text-[#183D32]">
                Seasonal festivals, programs &amp; silence retreats.
              </h2>
            </FadeReveal>
            <FadeReveal delay={0.1}>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] nav-link-underline whitespace-nowrap"
              >
                <span>View full calendar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeReveal>
          </div>

          <div className="divide-y divide-[#183D32]/12 border-y border-[#183D32]/12">
            {UPCOMING_EVENTS.map((ev, idx) => (
              <FadeReveal
                key={ev.id}
                delay={idx * 0.06}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
              >
                <div className="lg:col-span-3">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9E0D2]">
                    <SanctuaryImage
                      src={ev.posterImage}
                      alt={ev.posterAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={ev.title}
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#85845E]">
                    <span>{ev.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums text-[#183D32] font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {ev.dates}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {ev.venue}
                    </span>
                  </div>
                  <h3 className="font-serif text-[28px] sm:text-[32px] leading-tight text-[#183D32]">
                    {ev.title}
                    {ev.subtitle && (
                      <span className="block text-[20px] italic text-[#85845E] mt-0.5">
                        {ev.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#292C28]/80 max-w-xl">
                    {ev.description}
                  </p>
                </div>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.event(ev.title, ev.dates),
                      ev.whatsappChannel
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-5 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire &amp; Register</span>
                  </a>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WEEKLY ACTIVITIES */}
      <section className="bg-[#E9E0D2]/55 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-xl mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Weekly Rhythm · Eco Haveli, Islamabad
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.14] text-[#183D32]">
              Consistent spaces to breathe and move together.
            </h2>
          </FadeReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WEEKLY_ACTIVITIES.map((act, idx) => (
              <FadeReveal
                key={act.id}
                delay={idx * 0.08}
                className="bg-[#F8F6F0] border border-[#183D32]/12 p-7 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.15em] text-[#85845E]">
                    {act.facilitator}
                  </p>
                  <h3 className="font-serif text-[26px] leading-snug text-[#183D32]">
                    {act.title}
                  </h3>
                  <div className="text-sm font-medium text-[#244C3C] tabular-nums">
                    {act.days}
                    <span className="block text-[#292C28]/75 font-normal mt-0.5">{act.time}</span>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#292C28]/78 pt-1">
                    {act.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#183D32]/10">
                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.weeklyActivity(`${act.title} (${act.days})`)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#183D32] hover:opacity-75 transition-opacity"
                  >
                    <span>Confirm attendance</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PAST EVENTS */}
      <section className="bg-[#F8F6F0] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <FadeReveal>
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
                Recent Archive
              </p>
              <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] leading-tight text-[#183D32]">
                Past Gatherings
              </h2>
            </FadeReveal>
            <Link
              to="/events#past-events"
              className="text-sm font-medium text-[#183D32] nav-link-underline whitespace-nowrap"
            >
              Explore archive
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PAST_EVENTS.map((ev, idx) => (
              <FadeReveal key={ev.id} delay={idx * 0.05} className="space-y-3">
                <div className="aspect-[4/3] overflow-hidden bg-[#E9E0D2]">
                  <SanctuaryImage
                    src={ev.image}
                    alt={ev.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={ev.title}
                  />
                </div>
                <p className="text-xs text-[#85845E]">
                  {ev.city} <span aria-hidden="true">·</span> {ev.season}
                </p>
                <h3 className="font-serif text-[21px] leading-snug text-[#183D32]">
                  {ev.title}
                </h3>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PHOTO GALLERY PREVIEW */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeReveal>
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
                Visual Journal
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-tight text-[#183D32]">
                Glimpses of Stillness &amp; Community
              </h2>
            </FadeReveal>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] nav-link-underline whitespace-nowrap"
            >
              <span>Open full gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredGallery.map((item, idx) => (
              <FadeReveal key={item.id} delay={idx * 0.05}>
                <Link
                  to="/gallery"
                  className="group block overflow-hidden bg-[#E9E0D2] aspect-[4/3] relative"
                >
                  {item.image ? (
                    <SanctuaryImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      fallbackTitle={item.title}
                    />
                  ) : (
                    <ArchivalBotanicalPlate motif={item.archivalMotif} title={item.title} />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102921]/82 via-[#102921]/30 to-transparent p-5 text-[#F8F6F0]">
                    <p className="text-[11px] uppercase tracking-[0.15em] text-[#E9E0D2]/85">
                      {item.category}
                    </p>
                    <p className="font-serif text-xl mt-0.5">{item.title}</p>
                  </div>
                </Link>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LOCATIONS */}
      <section className="bg-[#F8F6F0] py-20 sm:py-24 border-t border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-xl mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Where We Gather
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-tight text-[#183D32]">
              Rooted in Islamabad, reaching across Pakistan.
            </h2>
          </FadeReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOCATIONS.map((loc, idx) => (
              <FadeReveal
                key={loc.id}
                delay={idx * 0.08}
                className="flex flex-col border-t border-[#183D32]/20 pt-6 space-y-3"
              >
                <p className="text-xs text-[#85845E]">{loc.type}</p>
                <h3 className="font-serif text-[28px] leading-tight text-[#183D32]">
                  {loc.city}
                </h3>
                <p className="text-sm font-medium text-[#244C3C]">{loc.venueName}</p>
                <p className="text-[14.5px] leading-relaxed text-[#292C28]/80 flex-1">
                  {loc.description}
                </p>
                <div className="pt-3 flex items-center gap-5 text-sm font-medium">
                  <Link
                    to="/locations"
                    className="text-[#183D32] nav-link-underline"
                  >
                    Details
                  </Link>
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.location(loc.city))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#244C3C] hover:underline"
                  >
                    Enquire
                  </a>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. COMMUNITY PARTICIPATION */}
      <section className="bg-[#244C3C] text-[#F8F6F0] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeReveal className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A7B89F]">
              Community &amp; Service
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,3.1rem)] leading-[1.13]">
              Walk with us in service to humanity and nature.
            </h2>
            <p className="text-[16px] leading-relaxed text-[#F8F6F0]/82 max-w-xl">
              Soul Sanctuary grows through volunteers, welcoming hosts, wellness partners,
              and practitioners who want to offer their time, care, and steadiness to the
              community.
            </p>
          </FadeReveal>

          <FadeReveal delay={0.12} className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/community"
              className="inline-flex items-center gap-2 bg-[#F8F6F0] text-[#183D32] px-6 py-3.5 text-sm font-medium hover:bg-[#E9E0D2] transition-colors"
            >
              <span>Get Involved</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.volunteer)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F8F6F0]/40 text-[#F8F6F0] px-6 py-3.5 text-sm font-medium hover:bg-[#F8F6F0]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Volunteer Enquiry</span>
            </a>
          </FadeReveal>
        </div>
      </section>

      {/* 13. VOICES & REFLECTIONS */}
      <section className="bg-[#F8F6F0] py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <FadeReveal className="space-y-6">
            <BotanicalMark className="w-8 h-8 mx-auto text-[#85845E]" />
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E]">
              Reflections from the Sanctuary
            </p>
            <blockquote className="font-serif italic text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.3] text-[#183D32]">
              “{FOUNDER_DATA.quote}”
            </blockquote>
            <p className="text-sm text-[#292C28]/70">
              {FOUNDER_DATA.name} · {FOUNDER_DATA.role}, {SITE_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#85845E] max-w-md mx-auto pt-3 border-t border-[#183D32]/10">
              Verified participant testimonials will be added here directly from authorized
              community submissions.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* 14. FINAL CALL TO ACTION */}
      <section className="bg-[#E9E0D2] py-20 sm:py-24 border-t border-[#183D32]/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <FadeReveal>
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Begin When You Are Ready
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] leading-[1.1] text-[#183D32]">
              Come Home to Yourself.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#292C28]/80 max-w-xl mx-auto">
              Whether you are stepping onto a yoga mat for the first time or looking for a
              few quiet days in nature, our doors and conversations are warmly open.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-7 py-3.5 text-sm font-medium hover:bg-[#244C3C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start a Conversation</span>
              </a>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 border border-[#183D32]/30 text-[#183D32] px-7 py-3.5 text-sm font-medium hover:bg-[#183D32]/5 transition-colors"
              >
                <span>Explore Programs</span>
              </Link>
            </div>
          </FadeReveal>
        </div>
      </section>
    </div>
  );
}
