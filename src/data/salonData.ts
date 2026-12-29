export interface SalonService {
  id: string;
  name: string;
  shortTitle: string;
  price: string;
  duration: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
  category: 'Extensions' | 'Art & Bridal' | 'Natural Care' | 'Lashes';
}

export interface HairShade {
  id: string;
  name: string;
  shortName: string;
  shortNote: string;
  note: string;
  swatchColor: string;
  image: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  specialty: string;
  image: string;
  imageAlt: string;
}

export const SALON_INFO = {
  brand: 'Beyond Nails',
  fullName: 'Beyond Nails Mysore',
  locationBadge: 'Vijayanagar 3rd Stage · Mysuru',
  shortLocation: 'Vijayanagar 3rd Stage',
  ratingText: '5.0 ★ · 487 Google Reviews',
  ratingShort: '5.0 ★ (487 Reviews)',
  addressShort: '#359, 13th Main Rd, C Block, Vijayanagar 3rd Stage · Appt. Recommended',
  addressFull:
    '#359, Sri Venkatadri, 13th Main Road, C Block, Vijayanagar 3rd Stage, Mysuru, Karnataka 570026',
  hours: 'Mon–Sat: 9:00 AM – 7:00 PM · Sun: 9:00 AM – 9:00 PM',
  hoursShort: 'Mon–Sat 9–7 · Sun 9–9',
  appointmentNote: 'Appointment required / recommended',
  phoneDisplay: '+91 88846 50199',
  phoneHref: 'tel:+918884650199',
  whatsappNumber: '918884650199',
  instagramHandle: 'Beyond Nails Instagram',
  instagramUrl: 'https://www.instagram.com/explore/tags/beyondnailsmysore/',
  reelsHubUrl: 'https://www.instagram.com/explore/tags/beyondnailsmysuru/',
  whatsappUrl:
    'https://wa.me/918884650199?text=Hi%20Beyond%20Nails%20Mysore!%20I%27d%20like%20to%20book%20an%20appointment.',
  mapsUrl:
    'https://maps.google.com/?q=Beyond+Nails+Mysore+359+Sri+Venkatadri+13th+Main+Road+C+Block+Vijayanagar+3rd+Stage+Mysuru+570026',
};

export const CINEMA_IMAGES = {
  sanctuary: '/src/assets/images/nail_studio_sanctuary_1798530912238.jpg',
  doors: '/src/assets/images/nail_art_bar_1798530914346.jpg',
  gloss: '/src/assets/images/nail_glazed_ribbon_1798530912638.jpg',
};

export const SERVICES: SalonService[] = [
  {
    id: 'gel-acrylic-extensions',
    name: 'Gel & Acrylic Extensions',
    shortTitle: 'Gel & Acrylic Sets',
    price: 'Price on Consultation',
    duration: '90–120 min',
    shortDesc: 'Custom length, lightweight structure & precision shaping.',
    fullDesc:
      'Tailored gel or acrylic extensions sculpted to your natural nail bed and preferred silhouette—almond, coffin, square, or oval—with seamless apex balance and high-gloss finish.',
    image: '/src/assets/images/nail_glazed_ribbon_1798530912638.jpg',
    imageAlt: 'Orchid plum and silver chrome almond gel nail extensions',
    category: 'Extensions',
  },
  {
    id: 'custom-bridal-art',
    name: 'Custom & Bridal Nail Art',
    shortTitle: 'Custom & Bridal Art',
    price: 'Price on Consultation',
    duration: '60–120 min',
    shortDesc: 'Cat-eye, chrome, marble, floral, French & glazed finishes.',
    fullDesc:
      'Bespoke artistry for weddings, engagements, and everyday statements. Choose from magnetic velvet cat-eye, mirror chrome, delicate marble swirls, micro-florals, classic French tips, or glazed pearl finishes.',
    image: '/src/assets/images/nail_bridal_french_1798530913222.jpg',
    imageAlt: 'Bridal pearl glazed French tip nails with delicate floral accents',
    category: 'Art & Bridal',
  },
  {
    id: 'extension-refills',
    name: 'Refills & Maintenance',
    shortTitle: '3–4 Week Refills',
    price: 'Price on Consultation',
    duration: '60–90 min',
    shortDesc: 'Seamless infill every 3–4 weeks to refresh your set.',
    fullDesc:
      'Keep your extensions balanced, crisp, and lifting-free with scheduled infills typically every 3–4 weeks. Includes gentle prep, cuticle detailing, rebalance, and fresh gel colour or finish.',
    image: '/src/assets/images/nail_art_bar_1798530914346.jpg',
    imageAlt: 'Luxury nail art bar with gel polish bottles, fine brushes, and UV lamp',
    category: 'Extensions',
  },
  {
    id: 'natural-gel-polish',
    name: 'Natural-Nail Gel Polish',
    shortTitle: 'Natural Gel Polish',
    price: 'Price on Consultation',
    duration: '45 min',
    shortDesc: 'Chip-resistant high-shine colour on your natural nails.',
    fullDesc:
      'Long-wear gel manicure applied directly over neatly shaped natural nails and groomed cuticles for an effortless mirror gloss that stays vibrant without adding extension length.',
    image: '/src/assets/images/nail_marble_natural_1798530914151.jpg',
    imageAlt: 'Clean natural nails with sheer glossy nude gel polish on lilac marble',
    category: 'Natural Care',
  },
  {
    id: 'safe-removals',
    name: 'Safe Extension Removals',
    shortTitle: 'Safe Removals',
    price: 'Price on Consultation',
    duration: '30–45 min',
    shortDesc: 'Gentle soak-off removal protecting natural nail health.',
    fullDesc:
      'Careful, damage-free removal of gel polish, gel extensions, or acrylic sets followed by gentle buffing, nail hydration, and nourishing cuticle oil treatment.',
    image: '/src/assets/images/nail_marble_natural_1798530914151.jpg',
    imageAlt: 'Natural nail care with nourishing cuticle oil dropper on marble',
    category: 'Natural Care',
  },
  {
    id: 'lash-studio',
    name: 'Lash Studio Services',
    shortTitle: 'Lash Sets & Care',
    price: 'Price on Consultation',
    duration: '60–90 min',
    shortDesc: 'Tailored lash enhancements to pair with your nail set.',
    fullDesc:
      'Complete your look inside our Vijayanagar 3rd Stage nail & lash studio with soft, custom-mapped lash services designed for comfort and effortless definition. Message us for full lash menu options.',
    image: '/src/assets/images/nail_studio_sanctuary_1798530912238.jpg',
    imageAlt: 'Beyond Nails Mysore nail and lash studio interior at twilight',
    category: 'Lashes',
  },
];

export const TRANSFORM_IMAGES = {
  before: '/src/assets/images/nail_marble_natural_1798530914151.jpg',
  after: '/src/assets/images/nail_cateye_orchid_1798530913075.jpg',
};

export const HAIR_SHADES: HairShade[] = [
  {
    id: 'cat-eye',
    name: 'Velvet Cat-Eye',
    shortName: 'Cat-Eye',
    shortNote: 'Magnetic shimmer',
    note: 'Multi-dimensional magnetic plum-orchid shimmer',
    swatchColor: '#A32C81',
    image: '/src/assets/images/nail_cateye_orchid_1798530913075.jpg',
  },
  {
    id: 'glazed-french',
    name: 'Glazed French',
    shortName: 'Glazed',
    shortNote: 'Pearl & floral',
    note: 'Sheer pearl glazed French tips with micro-floral detail',
    swatchColor: '#FFD8EB',
    image: '/src/assets/images/nail_bridal_french_1798530913222.jpg',
  },
  {
    id: 'orchid-chrome',
    name: 'Orchid Chrome',
    shortName: 'Chrome',
    shortNote: 'Liquid mirror',
    note: 'High-reflectance orchid plum & silver mirror chrome',
    swatchColor: '#4B1D4A',
    image: '/src/assets/images/nail_glazed_ribbon_1798530912638.jpg',
  },
  {
    id: 'natural-gel',
    name: 'Sheer Natural Gel',
    shortName: 'Natural',
    shortNote: 'Clean gloss',
    note: 'Minimalist translucent nude gloss on natural nails',
    swatchColor: '#E9DDF2',
    image: '/src/assets/images/nail_marble_natural_1798530914151.jpg',
  },
];

export const STYLISTS: Stylist[] = [
  {
    id: 'bhargavi',
    name: 'Bhargavi',
    role: 'Lead Nail Artist · 5.0★ Review Favourite',
    shortRole: 'Lead Nail Artist',
    specialty:
      'Praised across Google reviews for meticulous shaping, custom cat-eye blends, and bridal nail art that feels truly personal.',
    image: '/src/assets/images/nail_bridal_french_1798530913222.jpg',
    imageAlt: 'Custom bridal pearl glazed nail art curated by Bhargavi',
  },
  {
    id: 'extensions-desk',
    name: 'Extension & Refill Bar',
    role: 'Gel & Acrylic Specialists',
    shortRole: 'Extension Desk',
    specialty:
      'Sculpted lightweight gel and acrylic sets, clean 3–4 week infills, and gentle soak-off removals designed for nail strength.',
    image: '/src/assets/images/nail_glazed_ribbon_1798530912638.jpg',
    imageAlt: 'Sculpted chrome and plum gel nail extensions',
  },
  {
    id: 'art-lash-desk',
    name: 'Art & Lash Studio',
    role: 'Custom Art, Finishes & Lashes',
    shortRole: 'Art & Lash Desk',
    specialty:
      'Chrome, marble, floral, French, and glazed nail finishes alongside tailored lash studio appointments in Vijayanagar 3rd Stage.',
    image: '/src/assets/images/nail_cateye_orchid_1798530913075.jpg',
    imageAlt: 'Velvet magnetic cat-eye custom nail finish',
  },
];

export const TIME_SLOTS = [
  '9:30 AM',
  '11:00 AM',
  '1:00 PM',
  '3:00 PM',
  '5:00 PM',
  '6:30 PM',
  '8:00 PM (Sun Only)',
];

export const LAUNCH_OFFER = {
  kicker: 'Appointments Recommended',
  title: 'Reserve Your Nail & Lash Slot',
  code: 'BEYOND',
  subtitle: 'Call, WhatsApp, or Instagram DM · Mon–Sat 9–7, Sun 9–9 · Vijayanagar 3rd Stage',
};
