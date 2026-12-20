import { SITE_CONFIG } from '../config/siteConfig';

export type GalleryCategory =
  | 'All'
  | 'Community'
  | 'Yoga'
  | 'Meditation'
  | 'Retreats'
  | 'Events'
  | 'Nature'
  | 'Eco Haveli';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'wide' | 'portrait' | 'square' | 'tall';
  image?: string;
  imageAlt: string;
  caption: string;
  location: string;
  isArchivalPlate?: boolean;
  archivalMotif?: 'lantern' | 'marigold' | 'gather' | 'night' | 'silhouette';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Community',
  'Yoga',
  'Meditation',
  'Retreats',
  'Events',
  'Nature',
  'Eco Haveli',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'lakeside-sunset',
    title: 'Lakeside Sunset',
    category: 'Nature',
    aspect: 'wide',
    image: SITE_CONFIG.media.lakesideSunset,
    imageAlt: 'Calm lakeside sunset with warm lanterns reflecting on still water',
    caption: 'Quiet amber reflections along the water as evening settles over the hills.',
    location: 'Banigala Horizon, Islamabad',
  },
  {
    id: 'meditation-hall',
    title: 'Meditation Hall',
    category: 'Meditation',
    aspect: 'square',
    image: SITE_CONFIG.media.meditationHall,
    imageAlt: 'Candlelit indoor meditation hall with woven mats and brass singing bowl',
    caption: 'Soft beeswax glow and unbleached linen cushions prepared for evening stillness.',
    location: 'Eco Haveli, Islamabad',
  },
  {
    id: 'founder-portrait',
    title: 'Founder Portrait',
    category: 'Community',
    aspect: 'portrait',
    image: SITE_CONFIG.media.founderPortrait,
    imageAlt: 'Portrait of Shahnaz Minallah seated by a sunlit veranda framed by green foliage',
    caption: 'Shahnaz Minallah, Founder & CEO, on the sunlit garden veranda.',
    location: 'Soul Sanctuary Pakistan',
  },
  {
    id: 'outdoor-meditation',
    title: 'Outdoor Meditation',
    category: 'Yoga',
    aspect: 'wide',
    image: SITE_CONFIG.media.outdoorYoga,
    imageAlt: 'Morning outdoor meditation and yoga session on a hillside wooden deck',
    caption: 'Early sunlight piercing the hillside pines during seated morning practice.',
    location: 'Islamabad Hills',
  },
  {
    id: 'bougainvillea-garden-hut',
    title: 'Bougainvillea Garden Hut',
    category: 'Eco Haveli',
    aspect: 'square',
    image: SITE_CONFIG.media.ecoHaveli,
    imageAlt: 'Lime-plaster eco-lodge cottage draped in bougainvillea and lined with marigold petals',
    caption: 'Natural plaster walls, flowering bougainvillea, and the quiet courtyard garden.',
    location: 'Eco Haveli, Banigala',
  },
  {
    id: 'hilltop-sanctuary-view',
    title: 'Morning Sanctuary Terrace',
    category: 'Retreats',
    aspect: 'wide',
    image: SITE_CONFIG.media.heroForest,
    imageAlt: 'Hilltop stone terrace framed by olive trees overlooking misty forest ridges',
    caption: 'Where golden morning light opens across the green canopy toward the valley.',
    location: 'Banigala, Islamabad',
  },
  {
    id: 'sunset-community-gathering',
    title: 'Sunset Community Gathering',
    category: 'Events',
    aspect: 'square',
    imageAlt: 'Archival plate reserved for original sunset community gathering photograph',
    caption: 'Original photograph from the sanctuary archive — awaiting publication confirmation.',
    location: 'Eco Haveli Lawn',
    isArchivalPlate: true,
    archivalMotif: 'gather',
  },
  {
    id: 'candlelit-sanctuary',
    title: 'Candlelit Sanctuary',
    category: 'Meditation',
    aspect: 'portrait',
    imageAlt: 'Archival plate reserved for original candlelit sanctuary photograph',
    caption: 'Quiet evening vigils and gratitude circles — original photo awaiting archive link.',
    location: 'Eco Haveli, Islamabad',
    isArchivalPlate: true,
    archivalMotif: 'lantern',
  },
  {
    id: 'community-food-stall',
    title: 'Community Food Stall',
    category: 'Community',
    aspect: 'square',
    imageAlt: 'Archival plate reserved for original community food stall photograph',
    caption: 'Shared nourishment and warmth during annual gatherings — original photo pending.',
    location: 'The Annual Soul Fest',
    isArchivalPlate: true,
    archivalMotif: 'gather',
  },
  {
    id: 'sunset-silhouette',
    title: 'Sunset Silhouette',
    category: 'Nature',
    aspect: 'portrait',
    imageAlt: 'Archival plate reserved for original sunset silhouette photograph',
    caption: 'Dusk horizons across the northern hills — original archival image to be inserted.',
    location: 'Banigala, Islamabad',
    isArchivalPlate: true,
    archivalMotif: 'silhouette',
  },
  {
    id: 'eco-haveli-night',
    title: 'Eco Haveli at Night',
    category: 'Eco Haveli',
    aspect: 'wide',
    imageAlt: 'Archival plate reserved for original Eco Haveli night photograph',
    caption: 'Lantern-lit paths under clear night skies — original archival image pending.',
    location: 'Peach St., Banigala',
    isArchivalPlate: true,
    archivalMotif: 'night',
  },
  {
    id: 'marigold-pathway',
    title: 'Marigold Pathway',
    category: 'Events',
    aspect: 'square',
    imageAlt: 'Archival plate reserved for original marigold pathway photograph',
    caption: 'Welcoming festival walkways dressed in warm marigolds — original photo pending.',
    location: 'Eco Haveli Courtyard',
    isArchivalPlate: true,
    archivalMotif: 'marigold',
  },
];
