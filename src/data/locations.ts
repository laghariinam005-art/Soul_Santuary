import { SITE_CONFIG } from '../config/siteConfig';

export interface LocationItem {
  id: string;
  city: string;
  venueName: string;
  type: 'Primary Sanctuary' | 'Partner Venues';
  addressSummary: string;
  description: string;
  activities: string[];
  image: string;
  imageAlt: string;
  note?: string;
}

export const LOCATIONS: LocationItem[] = [
  {
    id: 'islamabad',
    city: 'Islamabad',
    venueName: 'Eco Haveli, Banigala',
    type: 'Primary Sanctuary',
    addressSummary: SITE_CONFIG.address.full,
    description:
      'Nestled amidst greenery near the hills of Banigala, Eco Haveli serves as the spiritual and physical home of Soul Sanctuary Pakistan. Its quiet courtyards, natural plaster walls, candlelit meditation hall, and garden pathways invite unhurried rest away from urban rush.',
    activities: [
      'Weekly Classical Hatha Yoga (Mon–Fri, 3–5 PM)',
      'Sunday Follow-up Kriya (3–5 PM)',
      'Seasonal Happiness Programs',
      'Silence Retreats & The Annual Soul Fest',
      'Sound Bath & Community Gatherings',
    ],
    image: SITE_CONFIG.media.ecoHaveli,
    imageAlt: 'Eco Haveli eco-lodge courtyard in Banigala Islamabad',
    note: 'Exact arrival pin is shared on WhatsApp when you confirm attendance.',
  },
  {
    id: 'lahore',
    city: 'Lahore',
    venueName: 'Partner Venues',
    type: 'Partner Venues',
    addressSummary: 'Selected calm venues across Lahore — confirmed per cohort',
    description:
      'Our Lahore community gathers throughout the year in thoughtfully hosted partner spaces for multi-day Happiness Programmes, breathwork workshops, and follow-up circles.',
    activities: [
      'Lahore Happiness Programme (next: 2–6 January 2027)',
      'Seasonal Meditation & Breathwork Workshops',
      'Community Follow-up Gatherings',
    ],
    image: SITE_CONFIG.media.outdoorYoga,
    imageAlt: 'Serene morning yoga gathering representing Soul Sanctuary Lahore sessions',
    note: 'Message us on WhatsApp for the current Lahore partner venue details.',
  },
  {
    id: 'karachi',
    city: 'Karachi',
    venueName: 'Partner Venues',
    type: 'Partner Venues',
    addressSummary: 'Selected partner spaces across Karachi — confirmed per cohort',
    description:
      'Extending our nationwide community to the coast, Soul Sanctuary Pakistan collaborates with local hosts and partner venues in Karachi to bring practical mindfulness and Happiness Programs to urban seekers.',
    activities: [
      'Happiness Programs & Stress-Relief Workshops',
      'Meditation & Breathwork Introductions',
      'Corporate & Community Wellness Collaborations',
    ],
    image: SITE_CONFIG.media.lakesideSunset,
    imageAlt: 'Calm evening water horizon representing Karachi community programs',
    note: 'Message us on WhatsApp for upcoming Karachi schedule and host location.',
  },
];
