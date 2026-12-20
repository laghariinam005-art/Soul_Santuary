import { SITE_CONFIG } from '../config/siteConfig';

export interface EventItem {
  id: string;
  title: string;
  subtitle?: string;
  dates: string;
  monthIndex: number; // 0-11
  year: number;
  startDay: number;
  endDay: number;
  city: string;
  venue: string;
  category: 'Festival' | 'Happiness Program' | 'Retreat' | 'Workshop';
  description: string;
  highlights: string[];
  posterImage: string;
  posterAlt: string;
  posterNote?: string;
  whatsappChannel: 'tickets' | 'general';
  featured?: boolean;
}

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'annual-soul-fest-2026',
    title: 'The Annual Soul Fest',
    subtitle: 'The Soul Family Reunion',
    dates: '11–13 December 2026',
    monthIndex: 11,
    year: 2026,
    startDay: 11,
    endDay: 13,
    city: 'Islamabad',
    venue: 'Eco Haveli, Banigala',
    category: 'Festival',
    description:
      'Our flagship annual gathering bringing together practitioners, families, facilitators, and newcomers for three days of breathwork, yoga, sound, shared meals, heartfelt conversation, and sunset contemplation at Eco Haveli.',
    highlights: [
      'Three-day reunion across garden courtyards and the hilltop terrace',
      'Group meditation, yoga sessions, music, and community dining',
      'Open to returning alumni, families, and first-time guests',
    ],
    posterImage: SITE_CONFIG.media.lakesideSunset,
    posterAlt: 'Sunset gathering atmosphere representing The Annual Soul Fest in Islamabad',
    posterNote: 'Official event poster to be attached upon release.',
    whatsappChannel: 'tickets',
    featured: true,
  },
  {
    id: 'lahore-happiness-programme-jan-2027',
    title: 'Lahore Happiness Programme',
    subtitle: 'Breathwork, Yoga & Conscious Living',
    dates: '2–6 January 2027',
    monthIndex: 0,
    year: 2027,
    startDay: 2,
    endDay: 6,
    city: 'Lahore',
    venue: 'Partner Venue, Lahore (confirmed upon enquiry)',
    category: 'Happiness Program',
    description:
      'Start the new year grounded in clarity and ease. Join our five-day Happiness Programme in Lahore featuring guided yoga, practical wisdom sessions, and SKY Breath Meditation (Sudarshan Kriya).',
    highlights: [
      'Guided multi-day foundational breathwork and meditation course',
      'Practical stress-relief tools for work, home, and personal well-being',
      'Exact Lahore venue address shared directly upon registration enquiry',
    ],
    posterImage: SITE_CONFIG.media.outdoorYoga,
    posterAlt: 'Morning outdoor meditation representing the Lahore Happiness Programme',
    posterNote: 'Official event poster to be attached upon release.',
    whatsappChannel: 'tickets',
  },
  {
    id: 'winter-silence-retreat-jan-2027',
    title: 'Winter Silence Retreat',
    subtitle: 'Four Days of Rest, Nature & Stillness',
    dates: '21–24 January 2027',
    monthIndex: 0,
    year: 2027,
    startDay: 21,
    endDay: 24,
    city: 'Islamabad',
    venue: 'Eco Haveli, Banigala, Islamabad',
    category: 'Retreat',
    description:
      'A gentle mid-winter pause surrounded by the quiet hills of Banigala. Step away from digital noise and daily urgency into guided meditations, unhurried yoga, noble silence, and restorative rest.',
    highlights: [
      'Immersive silence practice framed by morning and evening sessions',
      'Peaceful natural setting at Eco Haveli during winter stillness',
      'Enquire for eligibility and accommodation availability',
    ],
    posterImage: SITE_CONFIG.media.ecoHaveli,
    posterAlt: 'Eco Haveli sanctuary courtyard framed by greenery and stone pathways',
    posterNote: 'Official event poster to be attached upon release.',
    whatsappChannel: 'tickets',
  },
];

export interface WeeklyActivity {
  id: string;
  title: string;
  days: string;
  time: string;
  facilitator: string;
  location: string;
  description: string;
}

export const WEEKLY_ACTIVITIES: WeeklyActivity[] = [
  {
    id: 'yoga-mwf',
    title: 'Classical Hatha Yoga',
    days: 'Monday, Wednesday & Friday',
    time: '3:00 – 5:00 PM',
    facilitator: 'With Shakeel',
    location: 'Eco Haveli, Banigala, Islamabad',
    description:
      'Steady, attentive posture work, natural breathing, and deep relaxation to anchor the rhythm of your week.',
  },
  {
    id: 'yoga-tt',
    title: 'Classical Hatha Yoga',
    days: 'Tuesday & Thursday',
    time: '3:00 – 5:00 PM',
    facilitator: 'With Saby',
    location: 'Eco Haveli, Banigala, Islamabad',
    description:
      'A mindful blend of strength, mobility, breath awareness, and quiet settling welcoming all experience levels.',
  },
  {
    id: 'sunday-kriya',
    title: 'Sunday Follow-up Kriya',
    days: 'Every Sunday',
    time: '3:00 – 5:00 PM',
    facilitator: 'Community Gathering',
    location: 'Eco Haveli, Banigala, Islamabad',
    description:
      'Our weekly shared practice of Sudarshan Kriya and silent reflection to sustain lightness and connection into the week ahead.',
  },
];

export interface PastEventItem {
  id: string;
  title: string;
  city: string;
  season: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const PAST_EVENTS: PastEventItem[] = [
  {
    id: 'islamabad-nov-happiness',
    title: 'Islamabad November Happiness Programme',
    city: 'Islamabad',
    season: 'November',
    category: 'Happiness Program',
    summary:
      'An intimate autumn cohort at Eco Haveli introducing participants to daily breathwork, yoga, and present-moment living.',
    image: SITE_CONFIG.media.outdoorYoga,
    imageAlt: 'Outdoor terrace gathering during Islamabad Happiness Programme',
  },
  {
    id: 'fall-retreat-2026',
    title: 'Fall Retreat 2026',
    city: 'Islamabad',
    season: 'Autumn 2026',
    category: 'Retreat',
    summary:
      'Days of crisp hillside air, candlelit reflection, silent walks, and community meals beneath the trees of Banigala.',
    image: SITE_CONFIG.media.ecoHaveli,
    imageAlt: 'Autumn courtyard retreat setting at Eco Haveli',
  },
  {
    id: 'lahore-happiness-past',
    title: 'Lahore Happiness Programme',
    city: 'Lahore',
    season: 'Previous Cohort',
    category: 'Happiness Program',
    summary:
      'Bringing the core breathwork and mindfulness curriculum to participants at partner venues in Lahore.',
    image: SITE_CONFIG.media.meditationHall,
    imageAlt: 'Candlelit meditation space prepared for a Happiness Programme',
  },
  {
    id: 'mega-summer-happiness',
    title: 'Mega Summer Happiness Programme',
    city: 'Pakistan',
    season: 'Summer Gathering',
    category: 'Community Cohort',
    summary:
      'A larger seasonal workshop welcoming seekers across the community to learn Sudarshan Kriya and reconnect together.',
    image: SITE_CONFIG.media.lakesideSunset,
    imageAlt: 'Golden dusk sky over calm water representing the summer gathering',
  },
];
