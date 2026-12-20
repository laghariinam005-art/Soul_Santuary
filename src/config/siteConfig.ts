export const SITE_CONFIG = {
  brandName: 'Soul Sanctuary Pakistan',
  shortBrandName: 'Soul Sanctuary',
  tagline: 'Come Home to Yourself.',
  identity: 'A Center for Self Mastery & Conscious Living.',
  serviceMotto:
    'The soul of the Soul Sanctuary lies in service — service to humanity, service to nature.',
  email: 'teamsoulsanctuary@gmail.com',
  address: {
    line1: 'Peach St. Eco Lodge (Eco Haveli)',
    line2: 'Banigala, Islamabad 44000, Pakistan',
    full: 'Peach St. Eco Lodge (Eco Haveli), Banigala, Islamabad 44000, Pakistan',
  },
  whatsapp: {
    generalNumber: '923215554803',
    generalDisplay: '+92 321 5554803',
    ticketsNumber: '923218551366',
    ticketsDisplay: '+92 321 8551366',
  },
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    facebookNote: '4.8K Facebook community (confirm official profile URL before publishing)',
  },
  stats: [
    {
      value: 300,
      suffix: '+',
      label: 'Courses taught by founder',
      detail: 'Nationwide & international teaching',
    },
    {
      value: 4.8,
      decimals: 1,
      suffix: 'K',
      label: 'Facebook community',
      detail: 'Seekers & practitioners connected',
    },
    {
      value: 6,
      suffix: '',
      label: 'Cities reached nationwide',
      detail: 'Islamabad, Lahore, Karachi & beyond',
    },
  ],
  media: {
    heroForest: '/src/assets/images/hero_sanctuary_forest_1797772215198.jpg',
    ecoHaveli: '/src/assets/images/eco_haveli_courtyard_1797772216424.jpg',
    founderPortrait: '/src/assets/images/founder_portrait_1797772217311.jpg',
    meditationHall: '/src/assets/images/candlelit_meditation_hall_1797772215518.jpg',
    outdoorYoga: '/src/assets/images/outdoor_yoga_retreat_1797772217079.jpg',
    lakesideSunset: '/src/assets/images/lakeside_sunset_gathering_1797772217134.jpg',
  },
} as const;

export function buildWhatsAppUrl(
  message: string,
  channel: 'general' | 'tickets' = 'general'
): string {
  const number =
    channel === 'tickets'
      ? SITE_CONFIG.whatsapp.ticketsNumber
      : SITE_CONFIG.whatsapp.generalNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hello Soul Sanctuary Pakistan, I would like to learn more about your programs and upcoming gatherings.',
  volunteer:
    'Hello Soul Sanctuary Pakistan, I would like to get involved as a volunteer in your community initiatives.',
  facilitator:
    'Hello Soul Sanctuary Pakistan, I would like to enquire about becoming a facilitator or supporting sessions.',
  partnerships:
    'Hello Soul Sanctuary Pakistan, I would like to discuss a wellness partnership or institutional workshop.',
  retreats:
    'Hello Soul Sanctuary Pakistan, I would like to enquire about upcoming retreats at Eco Haveli.',
  program: (title: string) =>
    `Hello Soul Sanctuary Pakistan, I would like to enquire about the ${title} program and upcoming dates.`,
  event: (title: string, dates: string) =>
    `Hello Soul Sanctuary Pakistan, I would like to enquire about registration and tickets for ${title} (${dates}).`,
  location: (city: string) =>
    `Hello Soul Sanctuary Pakistan, I would like information about upcoming sessions and venues in ${city}.`,
  weeklyActivity: (activity: string) =>
    `Hello Soul Sanctuary Pakistan, I would like to join the weekly ${activity} session. Could you share attendance details?`,
};
