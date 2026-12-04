import { FaceShapeId, GENERATED_ASSETS } from './catalog';

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  imagePosition?: string;
  pullQuote: string;
  paragraphs: string[];
  featuredProductIds: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  frameName: string;
}

export interface FaceShapeProfile {
  id: FaceShapeId;
  label: string;
  tagline: string;
  description: string;
  recommendedShapes: string;
  tip: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'style-guide',
    slug: 'choosing-frames-that-complement-your-style',
    category: 'STYLE GUIDE',
    title: 'Choosing Frames That Complement Your Style',
    excerpt:
      'Proportion, bridge balance, and subtle contrast—how to select an architectural frame that harmonizes with your natural features.',
    readTime: '4 min read',
    date: 'Autumn Issue',
    author: 'Claire Beaumont, Creative Director',
    image: GENERATED_ASSETS.heroCampaign,
    imagePosition: 'left center',
    pullQuote:
      'The finest frame never announces itself before the wearer; it completes a silhouette the way good tailoring completes posture.',
    paragraphs: [
      'Selecting luxury eyewear begins with contrast rather than imitation. Soft, rounded facial contours gain poise from structured square or geometric lines, while strong angular jawlines soften effortlessly behind curved panto or oval silhouettes.',
      'Pay close attention to the bridge—the quietest millimeter in eyewear design. When the bridge rests naturally without pinching or sliding, the upper rim aligns gracefully just beneath the natural brow line.',
      'Color should echo warmth or coolness in your complexion and wardrobe. Honey tortoiseshell and brushed champagne gold bring luminous depth to camel wool and ivory linen, while sculpted obsidian acetate anchors minimalist monochrome tailoring.',
    ],
    featuredProductIds: ['elora-no-01', 'verite', 'solenne'],
  },
  {
    id: 'craftsmanship',
    slug: 'the-details-behind-exceptional-eyewear',
    category: 'CRAFTSMANSHIP',
    title: 'The Details Behind Exceptional Eyewear',
    excerpt:
      'Inside the seventy-two-hour tumbling, hand-riveted hinge work, and mineral lens calibration behind every Maison Élora silhouette.',
    readTime: '5 min read',
    date: 'Atelier Notes',
    author: 'Matteo Bellini, Master Frame Maker',
    image: GENERATED_ASSETS.atelierJournal,
    imagePosition: 'center center',
    pullQuote:
      'True permanence lives in the unseen: a five-barrel hinge, a tempered wire core, and an edge beveled by hand.',
    paragraphs: [
      'Every Maison Élora acetate frame begins as seasoned blocks of cotton-derived cellulose acetate cured for months so it resists warping across climates and decades of wear.',
      'After CNC milling establishes optical symmetry to a tenth of a millimeter, artisans tumble each frame in beechwood chips and pumice for seventy-two hours before hand-buffing every bevel to a deep, warm luster.',
      'Paired with custom five-barrel hinges pinned directly through the front rim and mineral or CR-39 lenses coated against glare and micro-scratches, the finished object feels substantial yet effortlessly balanced.',
    ],
    featuredProductIds: ['elora-no-01', 'monaco', 'celeste-optical'],
  },
  {
    id: 'design-stories',
    slug: 'a-new-perspective-on-timeless-design',
    category: 'DESIGN STORIES',
    title: 'A New Perspective on Timeless Design',
    excerpt:
      'Why restraint, warm Mediterranean light, and architectural proportions outlast seasonal ornament.',
    readTime: '4 min read',
    date: 'Design Essay',
    author: 'Élise Moreau, Head of Design',
    image: GENERATED_ASSETS.summerCampaign,
    imagePosition: 'right center',
    pullQuote:
      'When you remove everything superfluous from a frame, only proportion, light, and material honesty remain.',
    paragraphs: [
      'Modern eyewear often confuses noise with identity. At Maison Élora, our studio begins every sketch by subtracting overt logos and seasonal gimmicks until the silhouette stands purely on line weight and negative space.',
      'Drawing from mid-century European stonework and coastal horizon lines, our palettes stay rooted in warm ivory, espresso tortoise, obsidian, and brushed champagne gold—tones designed to age alongside a thoughtful wardrobe.',
      'Whether worn on a sunlit terrace or across an architect’s drafting table, each pair is built to feel as relevant ten summers from now as it does today.',
    ],
    featuredProductIds: ['monte-carlo', 'rivoli', 'opera'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Every detail feels considered. From the beautifully crafted frames to the packaging, the entire experience feels exceptional.',
    author: 'Camille Laurent',
    location: 'Paris, France',
    frameName: 'Elora No. 01',
  },
  {
    id: 't2',
    quote:
      'The weight and balance of the Monte Carlo navigator are extraordinary—I wore them through an entire Amalfi summer without noticing them on the bridge.',
    author: 'Henrik Lindqvist',
    location: 'Stockholm, Sweden',
    frameName: 'Monte Carlo',
  },
  {
    id: 't3',
    quote:
      'Finally an independent eyewear house whose optical frames carry the same architectural restraint as fine Italian tailoring.',
    author: 'Sofia Conti',
    location: 'Milan, Italy',
    frameName: 'Vérité',
  },
];

export const COMMUNITY_GALLERY = [
  {
    id: 'c1',
    image: GENERATED_ASSETS.heroCampaign,
    objectPos: '12% 22%',
    caption: 'Morning light in Elora No. 01 · Paris',
    productId: 'elora-no-01',
  },
  {
    id: 'c2',
    image: GENERATED_ASSETS.studioEclat,
    objectPos: 'center center',
    caption: 'Éclat Honey Tortoise · Vérité',
    productId: 'verite',
  },
  {
    id: 'c3',
    image: GENERATED_ASSETS.heroCampaign,
    objectPos: '88% 24%',
    caption: 'Tailored silhouette · Monaco',
    productId: 'monaco',
  },
  {
    id: 'c4',
    image: GENERATED_ASSETS.studioAzure,
    objectPos: 'center center',
    caption: 'Coastal Titanium · Monte Carlo',
    productId: 'monte-carlo',
  },
  {
    id: 'c5',
    image: GENERATED_ASSETS.summerCampaign,
    objectPos: '78% 28%',
    caption: 'Golden hour · Capri Terrace',
    productId: 'capri',
  },
];

export const FACE_SHAPE_PROFILES: FaceShapeProfile[] = [
  {
    id: 'oval',
    label: 'Oval',
    tagline: 'Balanced Proportions',
    description:
      'Gently curved cheekbones and balanced width allow nearly any architectural silhouette to sit naturally.',
    recommendedShapes: 'Square, Panto, Cat-Eye & Navigator',
    tip: 'Keep frame width aligned with the broadest part of your temples for effortless symmetry.',
  },
  {
    id: 'square',
    label: 'Square',
    tagline: 'Defined Brow & Jawline',
    description:
      'Strong horizontal angles are softened beautifully by curved apertures, rounded panto rims, and uplifted cat-eyes.',
    recommendedShapes: 'Round Panto, Oval & Soft Cat-Eye',
    tip: 'Look for subtle rounded corners and slender titanium bridges to bring fluid contrast.',
  },
  {
    id: 'round',
    label: 'Round',
    tagline: 'Soft Curved Contours',
    description:
      'Crisp rectangular frames, faceted hexagons, and sculpted browlines introduce sharp architectural structure.',
    recommendedShapes: 'Square Architect, Browline & Geometric Hex',
    tip: 'Select frames slightly wider than your cheekbones with defined upper brow bevels.',
  },
  {
    id: 'heart',
    label: 'Heart',
    tagline: 'Expressive Cheekbones',
    description:
      'Wider upper proportions harmonize with bottom-balanced ovals, light titanium navigators, and warm tortoise panto frames.',
    recommendedShapes: 'Oval, Light Navigator & Keyhole Bridge',
    tip: 'Warm translucent acetates and delicate metal rims keep the upper brow airy and poised.',
  },
  {
    id: 'diamond',
    label: 'Diamond',
    tagline: 'Sculpted Cheekbones',
    description:
      'Prominent cheekbones pair naturally with distinctive cat-eyes, faceted rims, and balanced oval silhouettes.',
    recommendedShapes: 'Cat-Eye, Geometric Hex & Panto',
    tip: 'Frames with subtle upper-rim detail draw attention gracefully toward the eyes.',
  },
];

export interface InfoPageContent {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string }[];
}

export const INFO_PAGES: Record<string, InfoPageContent> = {
  'our-story': {
    id: 'our-story',
    kicker: 'THE HOUSE',
    title: 'Our Story',
    lead: 'Founded on the conviction that eyewear should be crafted with the quiet permanence of architectural design and fine European tailoring.',
    sections: [
      {
        heading: 'An Expression of Timeless Vision',
        body: 'Maison Élora was established to move beyond fleeting seasonal trends. Each collection is conceived in small batches, balancing clean geometric linework with organic materials sourced from family-owned mills in northern Italy and Sabae, Japan.',
      },
      {
        heading: 'Quiet Restraint',
        body: 'You will never find oversized logos on our temples. Instead, our signature resides in the weight of cured cellulose acetate, flush gold pins, and optical clarity calibrated for bright coastal horizons and studio spaces alike.',
      },
    ],
  },
  craftsmanship: {
    id: 'craftsmanship',
    kicker: 'ATELIER STANDARDS',
    title: 'Craftsmanship',
    lead: 'Over two hundred individual operations shape each Maison Élora frame before it reaches its presentation case.',
    sections: [
      {
        heading: 'Cured Italian Acetate & Japanese Titanium',
        body: 'Our acetate frames are milled from 6mm to 8mm blocks of cotton-based cellulose acetate, seasoned to prevent warping and tumbled for seventy-two hours in natural beechwood chips.',
      },
      {
        heading: 'Precision Optics',
        body: 'Every sun lens features 100% UVA/UVB filtration, inner anti-reflective coating to eliminate back-glare, and hydrophobic treatment to repel water and fingerprints.',
      },
    ],
  },
  sustainability: {
    id: 'sustainability',
    kicker: 'RESPONSIBLE ATELIER',
    title: 'Sustainability',
    lead: 'Longevity is the purest form of stewardship—designing frames meant to be adjusted, re-lensed, and worn for decades.',
    sections: [
      {
        heading: 'Plant-Derived Acetate',
        body: 'All Maison Élora acetate silhouettes utilize renewable cotton and wood-pulp cellulose rather than petroleum plastics, paired with recyclable titanium hardware.',
      },
      {
        heading: 'Circular Frame Care',
        body: 'Through our Lifetime Frame Care program, owners may return any pair for complimentary hinge tensioning, ultrasonic polishing, and prescription lens updates.',
      },
    ],
  },
  'size-guide': {
    id: 'size-guide',
    kicker: 'FIT & PROPORTION',
    title: 'Frame Size Guide',
    lead: 'Every Maison Élora frame carries three precision measurements stamped on the inside left temple, measured in millimeters.',
    sections: [
      {
        heading: 'Reading Your Measurements (e.g. 52 □ 20 — 145)',
        body: 'The first number (48–54mm) indicates single lens width. The second number (17–21mm) indicates bridge width across the nose. The third number (142–145mm) indicates temple arm length.',
      },
      {
        heading: 'Selecting Your Fit',
        body: 'Narrow to medium faces generally align with 48–50mm lenses; medium to wider profiles suit 51–54mm lenses. Adjustable titanium nose pads on our Azure and Éclat lines allow tailored height.',
      },
    ],
  },
  shipping: {
    id: 'shipping',
    kicker: 'CLIENT SERVICES',
    title: 'Complimentary Shipping & Returns',
    lead: 'Every Maison Élora order ships complimentary worldwide in protective presentation packaging.',
    sections: [
      {
        heading: 'Dispatch & Delivery',
        body: 'In-stock frames are inspected by an optician and dispatched within 24 business hours via insured express courier with full tracking.',
      },
      {
        heading: '30-Day Home Trial & Returns',
        body: 'Try your frames in natural light at home. Unworn frames in original presentation condition may be returned or exchanged within 30 days at no cost.',
      },
    ],
  },
  warranty: {
    id: 'warranty',
    kicker: 'LIFETIME CARE',
    title: 'Warranty & Frame Care',
    lead: 'Your eyewear is protected by a two-year manufacturing warranty and lifetime complimentary atelier servicing.',
    sections: [
      {
        heading: 'What Is Covered',
        body: 'All hinge alignment, screw replacements, nose-pad refreshes, and ultrasonic acetate polishing are complimentary for the lifetime of the frame.',
      },
      {
        heading: 'Daily Care Guidance',
        body: 'Clean lenses solely with lukewarm water and the included Maison Élora microfiber cloth. Always store frames inside their structured case away from extreme dashboard heat.',
      },
    ],
  },
  faq: {
    id: 'faq',
    kicker: 'ASSISTANCE',
    title: 'Frequently Asked Questions',
    lead: 'Answers regarding prescription glazing, lens coatings, and bespoke frame selection.',
    sections: [
      {
        heading: 'Can Maison Élora frames be fitted with prescription lenses?',
        body: 'Yes. Every optical and acetate sunglass silhouette is engineered with full optical grooves compatible with single-vision, progressive, and tinted prescription lenses.',
      },
      {
        heading: 'Are polarized lenses available across collections?',
        body: 'Our Signature and Azure collections include polarized options calibrated to reduce water and road glare without distorting digital screens.',
      },
    ],
  },
  contact: {
    id: 'contact',
    kicker: 'CONCIERGE',
    title: 'Contact Maison Élora',
    lead: 'Our eyewear specialists are available Monday through Saturday to advise on fit, lens tints, and frame care.',
    sections: [
      {
        heading: 'Client Atelier',
        body: 'Email concierge@maisonelora.example for private styling consultations, prescription guidance, or reservation inquiries. Response within one business day.',
      },
      {
        heading: 'Paris Flagship Showroom',
        body: '24 Rue du Faubourg Saint-Honoré · By private appointment and walk-in consultation, 10:30 – 19:00 CET.',
      },
    ],
  },
  careers: {
    id: 'careers',
    kicker: 'THE ATELIER',
    title: 'Careers at Maison Élora',
    lead: 'We collaborate with opticians, industrial designers, and client advisors who share a devotion to enduring craft.',
    sections: [
      {
        heading: 'Open Disciplines',
        body: 'We welcome portfolios and inquiries across eyewear product design, certified opticianry, editorial direction, and boutique client experience.',
      },
    ],
  },
  terms: {
    id: 'terms',
    kicker: 'LEGAL',
    title: 'Terms & Conditions',
    lead: 'Demonstration boutique reservations and browsing terms for the Maison Élora digital flagship.',
    sections: [
      {
        heading: 'Boutique Reservation Mode',
        body: 'This digital flagship showcases the Maison Élora collection and supports complimentary boutique order reservations without online card charging.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    kicker: 'LEGAL',
    title: 'Privacy Policy',
    lead: 'We treat client correspondence and saved preferences with strict discretion.',
    sections: [
      {
        heading: 'Data Stewardship',
        body: 'Newsletter email addresses and reservation details are stored solely to record your subscription or reservation reference and are never sold or shared with third parties.',
      },
    ],
  },
  cookies: {
    id: 'cookies',
    kicker: 'PREFERENCES',
    title: 'Cookie Preferences',
    lead: 'Essential browser storage keeps your shopping bag, wishlist, and recent frame views intact between visits.',
    sections: [
      {
        heading: 'Essential Storage Only',
        body: 'Maison Élora uses local browser storage solely for cart items, saved wishlist frames, and newsletter dismissal state. No third-party advertising trackers are active.',
      },
    ],
  },
};
