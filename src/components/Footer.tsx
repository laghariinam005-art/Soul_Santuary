import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { BotanicalMark } from './BotanicalMark';
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#183D32] text-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#F8F6F0]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <BotanicalMark className="w-8 h-8 text-[#A7B89F]" />
              <span className="font-serif text-2xl font-medium tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="font-serif italic text-xl text-[#E9E0D2]">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="text-sm leading-relaxed text-[#F8F6F0]/75 max-w-sm">
              {SITE_CONFIG.identity} Serving seekers through yoga, meditation, breathwork,
              retreats, and service to humanity and nature.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-[#A7B89F] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/founder" className="hover:text-white transition-colors">Founder</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/retreats" className="hover:text-white transition-colors">Retreats</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Gather */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-[#A7B89F] mb-4">
              Gather
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
              <li><Link to="/events" className="hover:text-white transition-colors">Upcoming Events</Link></li>
              <li><Link to="/events#weekly-activities" className="hover:text-white transition-colors">Weekly Activities</Link></li>
              <li><Link to="/locations" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link to="/community" className="hover:text-white transition-colors">Get Involved</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-[#A7B89F] mb-4">
              Reach Out
            </h3>
            <div className="space-y-3 text-sm text-[#F8F6F0]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#A7B89F]" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#A7B89F]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex flex-col gap-1.5 pt-1">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general, 'general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#A7B89F]" />
                  <span>General: {SITE_CONFIG.whatsapp.generalDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general, 'tickets')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#A7B89F]" />
                  <span>Tickets: {SITE_CONFIG.whatsapp.ticketsDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F6F0]/60">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Islamabad</span>
            <span aria-hidden="true">·</span>
            <span>Lahore</span>
            <span aria-hidden="true">·</span>
            <span>Karachi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
