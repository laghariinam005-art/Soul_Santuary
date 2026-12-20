import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Plus } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { SANCTUARY_EASE } from '../animations/motion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const TOPICS = [
  'All',
  'Organization',
  'Programs',
  'Sessions & Retreats',
  'Registration & Contact',
] as const;

export function FaqPage() {
  useDocumentTitle(
    'FAQ – Soul Sanctuary Pakistan',
    'Verified answers to common questions about Soul Sanctuary Pakistan, programs, beginners, weekly sessions, retreats, and registration.'
  );

  const [activeTopic, setActiveTopic] = useState<(typeof TOPICS)[number]>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const visibleFaqs =
    activeTopic === 'All' ? FAQS : FAQS.filter((f) => f.topic === activeTopic);

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="bg-[#F8F6F0] py-20 sm:py-24 border-b border-[#183D32]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#85845E]">
            Frequently Asked Questions
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.08] font-normal text-[#183D32]">
            Clear Answers Before You Arrive.
          </h1>
          <p className="text-[17px] leading-relaxed text-[#292C28]/82 max-w-2xl">
            Everything you need to know about our programs, weekly schedule, locations, and
            enquiries. Still wondering about something? Message us directly on WhatsApp.
          </p>

          <div className="pt-4 flex flex-wrap gap-2">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap border transition-colors ${
                  activeTopic === topic
                    ? 'bg-[#183D32] text-[#F8F6F0] border-[#183D32]'
                    : 'bg-transparent text-[#183D32] border-[#183D32]/20 hover:bg-[#E9E0D2]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="divide-y divide-[#183D32]/15 border-y border-[#183D32]/15">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-2">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-[#85845E] mb-1">
                        {faq.topic}
                      </span>
                      <span className="font-serif text-[24px] sm:text-[26px] leading-snug text-[#183D32] group-hover:opacity-80 transition-opacity">
                        {faq.question}
                      </span>
                    </div>
                    <Plus
                      className={`w-5 h-5 mt-3 shrink-0 text-[#183D32] transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: SANCTUARY_EASE }}
                        className="pb-6 pr-8 text-[15.5px] leading-[1.78] text-[#292C28]/85"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-[#F8F6F0] border border-[#183D32]/12 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl text-[#183D32]">Have another question?</h2>
              <p className="text-sm text-[#292C28]/78 mt-1">
                Our team replies personally through WhatsApp and email.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#183D32] text-[#F8F6F0] px-6 py-3 text-sm font-medium hover:bg-[#244C3C] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
