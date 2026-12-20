import { useState } from 'react';
import { Calendar, Clock, MapPin, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { FadeReveal } from '../animations/motion';
import { PAST_EVENTS, UPCOMING_EVENTS, WEEKLY_ACTIVITIES } from '../data/events';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CITY_FILTERS = ['All', 'Islamabad', 'Lahore'] as const;

export function EventsPage() {
  useDocumentTitle(
    'Events & Weekly Activities – Soul Sanctuary Pakistan',
    'Upcoming festivals, Happiness Programmes, Winter Silence Retreat, weekly yoga classes, Sunday Follow-up Kriya, and past events archive.'
  );

  const [cityFilter, setCityFilter] = useState<(typeof CITY_FILTERS)[number]>('All');

  const filteredUpcoming =
    cityFilter === 'All'
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((e) => e.city === cityFilter);

  return (
    <div className="pt-16 lg:pt-[72px]">
      {/* Hero */}
      <section className="bg-[#183D32] text-[#F8F6F0] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A7B89F]">
              Experiences &amp; Calendar
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.08] font-normal">
              Gatherings, Workshops &amp; <span className="italic text-[#E9E0D2]">Weekly Rhythm.</span>
            </h1>
            <p className="text-[17px] leading-relaxed text-[#F8F6F0]/82 max-w-2xl">
              Join our upcoming cohorts, seasonal festivals, silence retreats, and regular
              weekly sessions. Registration enquiries are handled directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events with City Filter */}
      <section className="bg-[#F8F6F0] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-2">
                Upcoming Calendar
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
                Scheduled Events
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 bg-[#E9E0D2] p-1 self-start">
              {CITY_FILTERS.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    cityFilter === city
                      ? 'bg-[#183D32] text-[#F8F6F0]'
                      : 'text-[#183D32] hover:bg-[#F8F6F0]/60'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {filteredUpcoming.map((ev, idx) => (
              <FadeReveal
                key={ev.id}
                delay={idx * 0.06}
                className="bg-[#FFFFFF] border border-[#183D32]/12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className="lg:col-span-5 bg-[#E9E0D2] relative min-h-[260px]">
                  <SanctuaryImage
                    src={ev.posterImage}
                    alt={ev.posterAlt}
                    className="w-full h-full object-cover"
                  />
                  {ev.posterNote && (
                    <div className="absolute bottom-0 inset-x-0 bg-[#102921]/78 px-4 py-2 text-[11px] text-[#E9E0D2]">
                      {ev.posterNote}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#85845E]">
                      <span>{ev.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#183D32] font-medium tabular-nums">
                        <Calendar className="w-3.5 h-3.5" />
                        {ev.dates}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {ev.venue}
                      </span>
                    </div>

                    <h3 className="font-serif text-[32px] sm:text-[38px] leading-[1.1] text-[#183D32]">
                      {ev.title}
                      {ev.subtitle && (
                        <span className="block italic text-[22px] text-[#85845E] mt-1">
                          {ev.subtitle}
                        </span>
                      )}
                    </h3>

                    <p className="text-[15.5px] leading-[1.75] text-[#292C28]/82">
                      {ev.description}
                    </p>

                    <ul className="space-y-1.5 text-sm text-[#292C28]/78 pt-1">
                      {ev.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#85845E]">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#183D32]/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#85845E]">
                      Ticket &amp; registration enquiries: +92 321 8551366
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        WHATSAPP_MESSAGES.event(ev.title, ev.dates),
                        ev.whatsappChannel
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Registration Enquiry</span>
                    </a>
                  </div>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Activities */}
      <section
        id="weekly-activities"
        className="bg-[#E9E0D2]/55 border-y border-[#183D32]/10 py-20 sm:py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-xl mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-2">
              Weekly Schedule · Eco Haveli
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
              Weekly Activities
            </h2>
          </FadeReveal>

          <div className="divide-y divide-[#183D32]/15 border-y border-[#183D32]/15">
            {WEEKLY_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-4">
                  <p className="font-serif text-[25px] text-[#183D32]">{act.title}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#85845E] mt-1">
                    {act.facilitator}
                  </p>
                </div>
                <div className="md:col-span-3 space-y-1 text-sm text-[#292C28]">
                  <p className="font-medium">{act.days}</p>
                  <p className="inline-flex items-center gap-1.5 text-[#292C28]/75 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {act.time}
                  </p>
                </div>
                <p className="md:col-span-3 text-sm text-[#292C28]/78">{act.location}</p>
                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.weeklyActivity(`${act.title} (${act.days})`)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#183D32] nav-link-underline whitespace-nowrap"
                  >
                    Join session
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Archive */}
      <section id="past-events" className="bg-[#FFFFFF] py-20 sm:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-xl mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-2">
              Archive
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#183D32]">
              Past Events &amp; Cohorts
            </h2>
          </FadeReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {PAST_EVENTS.map((ev, idx) => (
              <FadeReveal key={ev.id} delay={idx * 0.05} className="space-y-3">
                <div className="aspect-[16/10] overflow-hidden bg-[#E9E0D2]">
                  <SanctuaryImage
                    src={ev.image}
                    alt={ev.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#85845E]">
                  {ev.category} <span aria-hidden="true">·</span> {ev.city} <span aria-hidden="true">·</span> {ev.season}
                </p>
                <h3 className="font-serif text-[26px] text-[#183D32]">{ev.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-[#292C28]/78">{ev.summary}</p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
