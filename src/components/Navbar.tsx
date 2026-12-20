import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { BotanicalMark } from './BotanicalMark';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/siteConfig';
import { SANCTUARY_EASE } from '../animations/motion';

interface DropdownLink {
  label: string;
  to: string;
  description?: string;
}

interface NavItem {
  label: string;
  to: string;
  dropdown?: DropdownLink[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    dropdown: [
      { label: 'Our Story', to: '/about', description: 'Philosophy, mission & living values' },
      { label: 'Founder', to: '/founder', description: 'Shahnaz Minallah' },
    ],
  },
  {
    label: 'Programs',
    to: '/programs',
    dropdown: [
      { label: 'All Programs', to: '/programs', description: 'Explore our core offerings' },
      { label: 'Happiness Program', to: '/programs/happiness-program', description: 'Breathwork, yoga & wisdom' },
      { label: 'Classical Hatha Yoga', to: '/programs/classical-hatha-yoga', description: 'Mon–Fri weekly practice' },
      { label: 'SKY Breath Meditation', to: '/programs/sky-breath-meditation', description: 'Sudarshan Kriya' },
    ],
  },
  {
    label: 'Experiences',
    to: '/events',
    dropdown: [
      { label: 'Upcoming Events', to: '/events', description: 'Gatherings & workshops' },
      { label: 'Retreats', to: '/retreats', description: 'Silence & nature immersions' },
      { label: 'Past Events', to: '/events#past-events', description: 'Archive of cohorts' },
      { label: 'Weekly Activities', to: '/events#weekly-activities', description: 'Yoga & Sunday Kriya' },
    ],
  },
  {
    label: 'Community',
    to: '/community',
    dropdown: [
      { label: 'Get Involved', to: '/community', description: 'Volunteer & service' },
      { label: 'Locations', to: '/locations', description: 'Islamabad, Lahore & Karachi' },
      { label: 'FAQ', to: '/faq', description: 'Common questions' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const isActive = (item: NavItem) => {
    if (item.to === '/') return pathname === '/';
    if (pathname === item.to || pathname.startsWith(`${item.to}/`)) return true;
    return Boolean(item.dropdown?.some((d) => pathname === d.to.split('#')[0]));
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent text-[#F8F6F0] border-b border-white/15'
          : 'bg-[#F8F6F0]/95 text-[#183D32] border-b border-[#183D32]/12 shadow-[0_1px_0_rgba(24,61,50,0.04)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-current"
          aria-label="Soul Sanctuary Pakistan Home"
        >
          <BotanicalMark className="w-7 h-7 shrink-0" />
          <span className="font-serif text-[21px] sm:text-[23px] font-medium tracking-tight leading-none">
            Soul Sanctuary
          </span>
        </Link>

        {/* Zone 2: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            if (!item.dropdown) {
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  data-active={active}
                  className={`nav-link-underline text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-opacity ${
                    active ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  data-active={active}
                  aria-expanded={isOpen}
                  className={`nav-link-underline inline-flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-opacity ${
                    active ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: SANCTUARY_EASE }}
                      className="absolute left-0 top-full pt-3 w-64"
                    >
                      <div className="bg-[#F8F6F0] text-[#292C28] border border-[#183D32]/12 shadow-lg py-2">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="block px-4 py-2.5 hover:bg-[#E9E0D2]/60 transition-colors"
                          >
                            <span className="block text-[13.5px] font-medium text-[#183D32]">
                              {sub.label}
                            </span>
                            {sub.description && (
                              <span className="block text-[12px] text-[#292C28]/65 mt-0.5">
                                {sub.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              isTransparent
                ? 'bg-[#F8F6F0] text-[#183D32] hover:bg-[#E9E0D2]'
                : 'bg-[#183D32] text-[#F8F6F0] hover:bg-[#244C3C]'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: SANCTUARY_EASE }}
            className="lg:hidden bg-[#F8F6F0] text-[#183D32] border-b border-[#183D32]/15 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav className="px-6 py-5 divide-y divide-[#183D32]/10" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                if (!item.dropdown) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="block py-3.5 font-serif text-xl font-medium text-[#183D32]"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="py-2">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="w-full py-2 flex items-center justify-between font-serif text-xl font-medium text-[#183D32]"
                      aria-expanded={expanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          expanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="pb-2 pl-4 space-y-1"
                        >
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              className="block py-2 text-[14.5px] text-[#292C28]/85 hover:text-[#183D32]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-5">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#183D32] text-[#F8F6F0] text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
