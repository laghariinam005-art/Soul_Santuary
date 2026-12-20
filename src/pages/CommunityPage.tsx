import { ArrowRight, MessageCircle } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { EditorialMaskReveal, FadeReveal } from '../animations/motion';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const OPPORTUNITIES = [
  {
    num: '01',
    title: 'Volunteer',
    description:
      'Support retreats, annual gatherings, hospitality, setup, and welcoming newcomers at Eco Haveli and across city workshops.',
    ctaLabel: 'Volunteer Enquiry',
    message: WHATSAPP_MESSAGES.volunteer,
  },
  {
    num: '02',
    title: 'Community Activities',
    description:
      'Join regular Sunday Follow-up Kriya circles, weekday yoga sessions, shared meals, and seasonal family reunions.',
    ctaLabel: 'Ask About Activities',
    message: WHATSAPP_MESSAGES.general,
  },
  {
    num: '03',
    title: 'Partnerships',
    description:
      'Invite Soul Sanctuary Pakistan to collaborate with your workplace, educational institution, or wellness venue in Islamabad, Lahore, or Karachi.',
    ctaLabel: 'Discuss a Partnership',
    message: WHATSAPP_MESSAGES.partnerships,
  },
  {
    num: '04',
    title: 'Become a Facilitator',
    description:
      'If you feel called to hold grounded spaces for yoga, breathwork, sound, or mindful community learning, reach out to start a conversation.',
    ctaLabel: 'Facilitator Enquiry',
    message: WHATSAPP_MESSAGES.facilitator,
  },
];

export function CommunityPage() {
  useDocumentTitle(
    'Community & Get Involved – Soul Sanctuary Pakistan',
    'Volunteer, join weekly community activities, collaborate through partnerships, or serve humanity and nature with Soul Sanctuary Pakistan.'
  );

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="bg-[#183D32] text-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A7B89F]">
              Community &amp; Service
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.08] font-normal">
              Belonging Built Through Quiet Service.
            </h1>
            <p className="text-[17px] leading-relaxed text-[#F8F6F0]/82 max-w-xl">
              {SITE_CONFIG.serviceMotto} Every course, retreat, and gathering is made possible
              by ordinary people offering care, time, and presence.
            </p>
          </div>
          <EditorialMaskReveal className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-[#244C3C]">
              <SanctuaryImage
                src={SITE_CONFIG.media.lakesideSunset}
                alt="Calm lakeside twilight gathering illuminated by shore lanterns"
                className="w-full h-full object-cover"
              />
            </div>
          </EditorialMaskReveal>
        </div>
      </section>

      {/* Participation Pathways */}
      <section className="bg-[#F8F6F0] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeReveal className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#85845E] mb-3">
              Ways to Participate
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-tight text-[#183D32]">
              Find your place in the sanctuary family.
            </h2>
          </FadeReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OPPORTUNITIES.map((item, idx) => (
              <FadeReveal
                key={item.num}
                delay={idx * 0.06}
                className="bg-[#FFFFFF] border border-[#183D32]/12 p-8 sm:p-10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span className="text-xs tracking-[0.16em] text-[#85845E] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-[30px] leading-tight text-[#183D32]">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.75] text-[#292C28]/82">
                    {item.description}
                  </p>
                </div>
                <div>
                  <a
                    href={buildWhatsAppUrl(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#183D32] nav-link-underline"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service to Humanity & Service to Nature */}
      <section className="bg-[#E9E0D2]/60 border-t border-[#183D32]/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <FadeReveal className="space-y-4">
            <h2 className="font-serif text-3xl text-[#183D32]">Service to Humanity</h2>
            <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
              From making space for honest conversations on stress and grief to welcoming
              newcomers like old friends, service to humanity begins with attentiveness,
              generosity, and showing up wholeheartedly for the people around us.
            </p>
          </FadeReveal>

          <FadeReveal delay={0.1} className="space-y-4">
            <h2 className="font-serif text-3xl text-[#183D32]">Service to Nature</h2>
            <p className="text-[16px] leading-[1.8] text-[#292C28]/85">
              Our care for the earth guides how we gather at Eco Haveli — respecting living
              trees, maintaining peaceful green pathways, and remembering that human
              well-being is inseparable from the health of the natural world.
            </p>
          </FadeReveal>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.volunteer)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-7 py-3.5 text-sm font-medium hover:bg-[#244C3C] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Reach Out on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
