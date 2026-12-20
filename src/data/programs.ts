import { SITE_CONFIG } from '../config/siteConfig';

export interface ProgramItem {
  slug: string;
  index: string;
  title: string;
  category: string;
  shortSubtitle: string;
  image: string;
  imageAlt: string;
  introduction: string;
  experience: string;
  benefits: string[];
  whoCanJoin: string;
  sessionInfo: {
    format: string;
    schedule: string;
    locations: string;
    guidance: string;
  };
  whatsappNote: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'happiness-program',
    index: '01',
    title: 'Happiness Program',
    category: 'Foundational Breathwork & Living',
    shortSubtitle: 'Practical wisdom, yoga, and rhythmic breathwork for everyday clarity.',
    image: SITE_CONFIG.media.outdoorYoga,
    imageAlt: 'Outdoor morning meditation and breathwork deck overlooking misty Islamabad hills',
    introduction:
      'The Happiness Program brings together gentle yoga, interactive wisdom sessions, and guided breathing practices designed to release accumulated stress and restore a quiet, joyful baseline in daily life.',
    experience:
      'Participants gather in small, welcoming cohorts across Islamabad, Lahore, and Karachi. Sessions weave together experiential breathing, quiet reflection, and practical tools for navigating relationships, work pressure, and emotional balance.',
    benefits: [
      'Greater ease in managing daily stress and mental restlessness',
      'Practical breathing tools you can continue practicing independently',
      'Improved emotional steadiness and quality of rest',
      'Connection with a warm, supportive local community',
    ],
    whoCanJoin:
      'Open to adults of all backgrounds. No prior yoga, meditation, or breathwork experience is required.',
    sessionInfo: {
      format: 'Multi-day guided workshop (typically 3–5 days)',
      schedule: 'Scheduled seasonally — next Lahore cohort: 2–6 January 2027',
      locations: 'Eco Haveli (Islamabad) and partner venues in Lahore & Karachi',
      guidance: 'Guided by certified instructors and senior teachers',
    },
    whatsappNote: 'Happiness Program',
  },
  {
    slug: 'classical-hatha-yoga',
    index: '02',
    title: 'Classical Hatha Yoga',
    category: 'Movement & Alignment',
    shortSubtitle: 'Grounded posture, breath awareness, and steady physical vitality.',
    image: SITE_CONFIG.media.heroForest,
    imageAlt: 'Tranquil hilltop forest terrace overlooking pines and soft morning sunlight',
    introduction:
      'Rooted in traditional alignment and unhurried pacing, our Classical Hatha Yoga sessions invite you to inhabit your body with patience, strength, and attentive breathing.',
    experience:
      'Classes move deliberately through warm-ups, traditional asanas, restorative transitions, and brief moments of stillness — offering space to listen to your own capacity rather than chase performance.',
    benefits: [
      'Steady development of flexibility, posture, and functional strength',
      'Deeper coordination between physical movement and natural breath',
      'Gentle release of stiffness carried from desk work and urban life',
      'A consistent weekly rhythm supporting body and mind',
    ],
    whoCanJoin:
      'Suitable for complete beginners as well as continuing practitioners. Movements are adapted respectfully to individual comfort.',
    sessionInfo: {
      format: 'Regular weekly in-person sessions',
      schedule: 'Mon, Wed & Fri (3–5 PM) with Shakeel · Tue & Thu (3–5 PM) with Saby',
      locations: 'Eco Haveli, Banigala, Islamabad',
      guidance: 'Facilitated by Shakeel and Saby',
    },
    whatsappNote: 'Classical Hatha Yoga',
  },
  {
    slug: 'meditation-sessions',
    index: '03',
    title: 'Meditation Sessions',
    category: 'Stillness & Presence',
    shortSubtitle: 'Guided and silent sitting practices for cultivating inner quiet.',
    image: SITE_CONFIG.media.meditationHall,
    imageAlt: 'Candlelit indoor meditation hall with woven mats and unbleached ivory cushions',
    introduction:
      'Meditation at Soul Sanctuary offers an uncluttered refuge to step away from constant stimulation and gently train the mind to rest in the present moment.',
    experience:
      'Held inside our serene candlelit hall or beneath open garden trees, sessions guide participants through settling the body, soft breath observation, and resting in effortless awareness.',
    benefits: [
      'Calmer mental pace and reduced reactivity under pressure',
      'Heightened clarity and presence during daily decisions',
      'Gentle emotional processing in a peaceful collective setting',
      'A sustainable habit of daily quiet reflection',
    ],
    whoCanJoin:
      'Everyone is welcome, whether sitting for the very first time or deepening an established practice.',
    sessionInfo: {
      format: 'Guided group sitting & silent meditation circles',
      schedule: 'Held weekly and integrated across workshops and retreats',
      locations: 'Eco Haveli (Islamabad) and partner venues nationwide',
      guidance: 'Facilitated by Soul Sanctuary teachers',
    },
    whatsappNote: 'Meditation Sessions',
  },
  {
    slug: 'sky-breath-meditation',
    index: '04',
    title: 'SKY Breath Meditation / Sudarshan Kriya',
    category: 'Rhythmic Breathwork',
    shortSubtitle: 'A structured breathing practice central to our Happiness Programs.',
    image: SITE_CONFIG.media.lakesideSunset,
    imageAlt: 'Calm twilight lakeside horizon with glowing shore lanterns and dark forested hills',
    introduction:
      'SKY Breath Meditation (Sudarshan Kriya) uses specific natural rhythms of the breath to harmonize the body, mind, and emotions — bringing the nervous system gently back into equilibrium.',
    experience:
      'Learned step by step during an in-person Happiness Program under trained guidance, participants also gather every Sunday for group follow-up Kriya practice to stay anchored and supported.',
    benefits: [
      'A practical, repeatable rhythmic breath practice for home use',
      'Deep relaxation and renewed sense of lightness after sessions',
      'Sustained community accountability through weekly Sunday follow-ups',
      'Structured support for stress resilience and mental clarity',
    ],
    whoCanJoin:
      'New participants learn Sudarshan Kriya in the Happiness Program. Weekly Sunday follow-ups are open to returning graduates.',
    sessionInfo: {
      format: 'Taught in the Happiness Program with weekly follow-up gatherings',
      schedule: 'Sunday Follow-up Kriya: every Sunday, 3–5 PM',
      locations: 'Eco Haveli, Banigala, Islamabad & partner centers',
      guidance: 'Led by trained Art of Living & Soul Sanctuary teachers',
    },
    whatsappNote: 'SKY Breath Meditation / Sudarshan Kriya',
  },
  {
    slug: 'retreats',
    index: '05',
    title: 'Retreats',
    category: 'Immersive Silence & Renewal',
    shortSubtitle: 'Multi-day sanctuary immersions in nature, silence, yoga, and community.',
    image: SITE_CONFIG.media.ecoHaveli,
    imageAlt: 'Eco Haveli natural lime-plaster cottage surrounded by bougainvillea and marigold pathways',
    introduction:
      'Stepping out of routine for several uninterrupted days allows deeper rest than a single evening class can offer. Our seasonal retreats invite you to slow down amidst the quiet greenery of Banigala.',
    experience:
      'Days unfold with morning yoga, guided breathwork, periods of noble silence, nourishing shared meals, reflective nature walks, and evening gatherings beneath the open sky.',
    benefits: [
      'Uninterrupted space to pause, reset, and hear yourself clearly',
      'Nervous-system recovery through nature, rhythm, and digital rest',
      'Deepened personal meditation and movement practice',
      'Authentic fellowship with like-minded community members',
    ],
    whoCanJoin:
      'Open to seekers seeking restorative time in nature. Specific silence retreats may carry simple prior-program recommendations — enquire on WhatsApp to confirm.',
    sessionInfo: {
      format: 'Residential & non-residential multi-day retreats',
      schedule: 'Seasonal calendar — Winter Silence Retreat: 21–24 January 2027',
      locations: 'Eco Haveli, Banigala, Islamabad',
      guidance: 'Guided by Shahnaz Minallah and visiting facilitators',
    },
    whatsappNote: 'Retreats',
  },
  {
    slug: 'sound-bath-meditation',
    index: '06',
    title: 'Sound Bath Meditation',
    category: 'Restorative Sound & Listening',
    shortSubtitle: 'Gentle acoustic stillness using resonant singing bowls and deep rest.',
    image: SITE_CONFIG.media.meditationHall,
    imageAlt: 'Hammered brass singing bowl beside warm beeswax candles in quiet timber hall',
    introduction:
      'Sound Bath Meditation invites participants to lie back comfortably and rest as steady, gentle tones from resonant bowls fill the room, softening physical tension and quietening mental chatter.',
    experience:
      'No active effort is asked of you. Set inside our candlelit timber sanctuary, each session begins with brief settling breathwork, moves into an unhurried acoustic landscape, and closes in calm silence.',
    benefits: [
      'Effortless physical and sensory relaxation after demanding weeks',
      'Support for restorative rest and quiet emotional release',
      'A gentle entry point into meditation for restless minds',
      'Shared stillness in an intimate, softly lit environment',
    ],
    whoCanJoin:
      'Open to all adults and beginners. Simply arrive in comfortable clothing ready to rest.',
    sessionInfo: {
      format: 'Special evening & festival wellness sessions',
      schedule: 'Offered seasonally and during sanctuary gatherings',
      locations: 'Eco Haveli, Banigala, Islamabad',
      guidance: 'Facilitated by visiting sound practitioners & sanctuary hosts',
    },
    whatsappNote: 'Sound Bath Meditation',
  },
];

export const ADDITIONAL_PROGRAMS_NOTE =
  'Soul Sanctuary Pakistan publishes a complete nine-program offering officially. Six verified core programs are detailed above; the remaining three official program listings are preserved here for confirmation before being added.';
