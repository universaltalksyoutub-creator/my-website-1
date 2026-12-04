export type CollectionId = 'signature' | 'noir' | 'eclat' | 'heritage' | 'azure';

export type EyewearCategory = 'sunglasses' | 'optical';

export type FaceShapeId = 'oval' | 'square' | 'round' | 'heart' | 'diamond';

export type FrameSilhouette =
  | 'square-architect'
  | 'round-panto'
  | 'cat-eye'
  | 'navigator-double'
  | 'browline-classic'
  | 'geometric-hex'
  | 'soft-butterfly'
  | 'oval-minimal';

export interface Colorway {
  id: string;
  name: string;
  frameColor: string;
  frameSecondary?: string;
  lensColor: string;
  lensOpacity: number;
  isTortoise?: boolean;
  isMetal?: boolean;
  metalColor?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: CollectionId;
  collectionLabel: string;
  category: EyewearCategory;
  price: number;
  isNew?: boolean;
  bestsellerRank?: number;
  popularityScore: number;
  silhouette: FrameSilhouette;
  primaryPhoto?: string;
  colorways: Colorway[];
  material: string;
  lensSpec: string;
  dimensions: {
    lensWidth: number;
    bridge: number;
    temple: number;
  };
  faceShapes: FaceShapeId[];
  subtitle: string;
  description: string;
  craftNotes: string[];
}

export interface CollectionMeta {
  id: CollectionId;
  title: string;
  subtitle: string;
  description: string;
  photo?: string;
  silhouette: FrameSilhouette;
  defaultColorway: Colorway;
}

export const GENERATED_ASSETS = {
  heroCampaign: '/src/assets/images/hero_maison_elora_1795890816081.jpg',
  summerCampaign: '/src/assets/images/mediterranean_summer_campaign_1795890818608.jpg',
  studioNoir: '/src/assets/images/sunglasses_signature_noir_1795890817572.jpg',
  studioEclat: '/src/assets/images/sunglasses_eclat_tortoise_1795890818240.jpg',
  studioAzure: '/src/assets/images/sunglasses_azure_navigator_1795890822555.jpg',
  atelierJournal: '/src/assets/images/editorial_atelier_journal_1795890820532.jpg',
} as const;

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'signature',
    title: 'SIGNATURE',
    subtitle: 'Architectural Icons',
    description:
      'Sculpted silhouettes defined by hand-beveled Italian acetate and understated gold temple inlays.',
    photo: GENERATED_ASSETS.studioNoir,
    silhouette: 'square-architect',
    defaultColorway: {
      id: 'obsidian-gold',
      name: 'Obsidian & Brushed Gold',
      frameColor: '#161616',
      lensColor: '#2B2B2B',
      lensOpacity: 0.88,
      metalColor: '#C5A872',
    },
  },
  {
    id: 'noir',
    title: 'NOIR',
    subtitle: 'Monochrome Edition',
    description:
      'Deep ebony proportions engineered for crisp definition and effortless evening-to-daylight poise.',
    silhouette: 'cat-eye',
    defaultColorway: {
      id: 'piano-noir',
      name: 'Piano Noir',
      frameColor: '#121212',
      lensColor: '#1E1E1E',
      lensOpacity: 0.9,
      metalColor: '#B69A68',
    },
  },
  {
    id: 'eclat',
    title: 'ÉCLAT',
    subtitle: 'Warm Tortoise',
    description:
      'Translucent amber and honey cellulose acetate catching afternoon sunlight with organic warmth.',
    photo: GENERATED_ASSETS.studioEclat,
    silhouette: 'round-panto',
    defaultColorway: {
      id: 'honey-tortoise',
      name: 'Honey Tortoise',
      frameColor: '#7A4820',
      frameSecondary: '#C8853A',
      lensColor: '#5B3F22',
      lensOpacity: 0.82,
      isTortoise: true,
      metalColor: '#C9AE7A',
    },
  },
  {
    id: 'heritage',
    title: 'HERITAGE',
    subtitle: 'Timeless Optical',
    description:
      'Refined panto and browline proportions inspired by archival European ateliers and precision optics.',
    silhouette: 'browline-classic',
    defaultColorway: {
      id: 'espresso-champagne',
      name: 'Espresso & Champagne',
      frameColor: '#3D2719',
      lensColor: '#EAE4D9',
      lensOpacity: 0.25,
      isMetal: true,
      metalColor: '#B69A68',
    },
  },
  {
    id: 'azure',
    title: 'AZURE',
    subtitle: 'Coastal Titanium',
    description:
      'Featherlight Japanese titanium bridges paired with mineral coastal slate and sea-glass lens tints.',
    photo: GENERATED_ASSETS.studioAzure,
    silhouette: 'navigator-double',
    defaultColorway: {
      id: 'champagne-slate',
      name: 'Champagne Gold & Slate',
      frameColor: '#B89B67',
      lensColor: '#374B5B',
      lensOpacity: 0.84,
      isMetal: true,
      metalColor: '#B89B67',
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'elora-no-01',
    slug: 'elora-no-01',
    name: 'ELORA NO. 01',
    collection: 'signature',
    collectionLabel: 'SIGNATURE',
    category: 'sunglasses',
    price: 395,
    isNew: true,
    bestsellerRank: 1,
    popularityScore: 99,
    silhouette: 'square-architect',
    primaryPhoto: GENERATED_ASSETS.studioNoir,
    colorways: [
      {
        id: 'obsidian-gold',
        name: 'Obsidian & Brushed Gold',
        frameColor: '#141414',
        lensColor: '#2B2B2B',
        lensOpacity: 0.88,
        metalColor: '#C5A872',
      },
      {
        id: 'warm-havana',
        name: 'Warm Havana',
        frameColor: '#5A341B',
        frameSecondary: '#A86730',
        lensColor: '#3D2F24',
        lensOpacity: 0.85,
        isTortoise: true,
        metalColor: '#C5A872',
      },
      {
        id: 'ivory-horn',
        name: 'Champagne Horn',
        frameColor: '#CFC0A7',
        lensColor: '#4A433B',
        lensOpacity: 0.8,
        metalColor: '#B69A68',
      },
    ],
    material: '8mm Hand-Beveled Mazzucchelli Acetate',
    lensSpec: 'CR-39 Polarized · 100% UVA/UVB · Inner Anti-Reflective',
    dimensions: { lensWidth: 52, bridge: 20, temple: 145 },
    faceShapes: ['oval', 'round', 'heart'],
    subtitle: 'Architectural Square Frame',
    description:
      'Our defining house silhouette. Sculpted from 8mm cured Italian cellulose acetate with crisp bevels along the brow and custom five-barrel champagne-gold hinges.',
    craftNotes: [
      'Hand-tumbled in beechwood chips for 72 hours for a liquid-glass polish',
      'Custom engraved wire core visible through inner temples',
      'Balanced weight distribution for all-day bridge comfort',
    ],
  },
  {
    id: 'verite',
    slug: 'verite',
    name: 'VÉRITÉ',
    collection: 'eclat',
    collectionLabel: 'ÉCLAT',
    category: 'sunglasses',
    price: 370,
    isNew: true,
    popularityScore: 93,
    silhouette: 'round-panto',
    primaryPhoto: GENERATED_ASSETS.studioEclat,
    colorways: [
      {
        id: 'honey-tortoise',
        name: 'Honey Tortoise',
        frameColor: '#7A4820',
        frameSecondary: '#C8853A',
        lensColor: '#5B3F22',
        lensOpacity: 0.82,
        isTortoise: true,
        metalColor: '#C9AE7A',
      },
      {
        id: 'obsidian-smoke',
        name: 'Obsidian Smoke',
        frameColor: '#191919',
        lensColor: '#363636',
        lensOpacity: 0.84,
        metalColor: '#C9AE7A',
      },
      {
        id: 'olive-amber',
        name: 'Sage Amber',
        frameColor: '#585A42',
        lensColor: '#474A38',
        lensOpacity: 0.8,
        metalColor: '#C9AE7A',
      },
    ],
    material: 'Italian Bio-Acetate & Titanium Bridge',
    lensSpec: 'Warm Amber Mineral Tint · 100% UV · Hydrophobic Coat',
    dimensions: { lensWidth: 49, bridge: 21, temple: 145 },
    faceShapes: ['square', 'diamond', 'oval'],
    subtitle: 'Luminous Panto Silhouette',
    description:
      'Softly rounded panto rims bridged with a whisper-thin champagne titanium arch. Vérité softens angular contours while offering effortless Mediterranean warmth.',
    craftNotes: [
      'Micro-adjustable titanium nose pads for tailored elevation',
      'Diamond-shaped front rivets pinned by hand',
      'Anti-smudge oleophobic lens treatment on front and back surfaces',
    ],
  },
  {
    id: 'solenne',
    slug: 'solenne',
    name: 'SOLENNE',
    collection: 'noir',
    collectionLabel: 'NOIR',
    category: 'sunglasses',
    price: 390,
    isNew: true,
    popularityScore: 91,
    silhouette: 'cat-eye',
    colorways: [
      {
        id: 'ebony-noir',
        name: 'Ebony Noir',
        frameColor: '#151515',
        lensColor: '#252525',
        lensOpacity: 0.88,
        metalColor: '#C5A872',
      },
      {
        id: 'espresso-tortoise',
        name: 'Espresso Tortoise',
        frameColor: '#462916',
        frameSecondary: '#8B562B',
        lensColor: '#3F2D20',
        lensOpacity: 0.84,
        isTortoise: true,
        metalColor: '#C5A872',
      },
    ],
    material: 'Sculpted High-Density Acetate',
    lensSpec: 'Nylon Sun Lens · 100% UVA/UVB · Scratch-Resistant',
    dimensions: { lensWidth: 53, bridge: 18, temple: 142 },
    faceShapes: ['oval', 'square', 'diamond'],
    subtitle: 'Refined Uplifted Cat-Eye',
    description:
      'A poised architectural lift at the outer brow gives Solenne timeless feminine authority without theatrical excess. Crafted for bright boulevards and coastal terraces.',
    craftNotes: [
      'Hand-carved upper rim bevel catches natural daylight',
      'Tapered temple tips calibrated for gentle behind-ear balance',
      'Includes structured vegan-calfskin Maison Élora travel case',
    ],
  },
  {
    id: 'monte-carlo',
    slug: 'monte-carlo',
    name: 'MONTE CARLO',
    collection: 'azure',
    collectionLabel: 'AZURE',
    category: 'sunglasses',
    price: 365,
    isNew: true,
    popularityScore: 94,
    silhouette: 'navigator-double',
    primaryPhoto: GENERATED_ASSETS.studioAzure,
    colorways: [
      {
        id: 'champagne-slate',
        name: 'Champagne Gold & Slate',
        frameColor: '#B89B67',
        lensColor: '#374B5B',
        lensOpacity: 0.84,
        isMetal: true,
        metalColor: '#B89B67',
      },
      {
        id: 'gunmetal-forest',
        name: 'Brushed Pewter & Olive',
        frameColor: '#5B5E60',
        lensColor: '#334237',
        lensOpacity: 0.85,
        isMetal: true,
        metalColor: '#5B5E60',
      },
    ],
    material: 'Japanese Beta-Titanium & Acetate Tips',
    lensSpec: 'Coastal Slate Mineral Glass · Anti-Reflective Back Coat',
    dimensions: { lensWidth: 54, bridge: 17, temple: 145 },
    faceShapes: ['oval', 'round', 'heart', 'square'],
    subtitle: 'Double-Bridge Titanium Navigator',
    description:
      'Ultra-lightweight Japanese titanium sculpted into a disciplined double-bridge navigator. Fitted with coastal slate lenses that preserve natural color fidelity.',
    craftNotes: [
      'Weighs just 19 grams for barely-there summer wear',
      'Hypoallergenic beta-titanium frame with hand-wrapped tortoise tips',
      'Precision-milled double brow bar for structural rigidity',
    ],
  },
  {
    id: 'saint-germain',
    slug: 'saint-germain',
    name: 'SAINT-GERMAIN',
    collection: 'noir',
    collectionLabel: 'NOIR',
    category: 'sunglasses',
    price: 350,
    bestsellerRank: 2,
    popularityScore: 97,
    silhouette: 'soft-butterfly',
    colorways: [
      {
        id: 'matte-obsidian',
        name: 'Obsidian Gloss',
        frameColor: '#141414',
        lensColor: '#262626',
        lensOpacity: 0.88,
        metalColor: '#B69A68',
      },
      {
        id: 'warm-chestnut',
        name: 'Chestnut Tortoise',
        frameColor: '#5A341A',
        frameSecondary: '#A86730',
        lensColor: '#4B3423',
        lensOpacity: 0.82,
        isTortoise: true,
        metalColor: '#B69A68',
      },
    ],
    material: '6mm Cured Cellulose Acetate',
    lensSpec: 'Carl Zeiss Sun Lens · 100% UVA/UVB · Hard Coat',
    dimensions: { lensWidth: 51, bridge: 19, temple: 145 },
    faceShapes: ['square', 'heart', 'oval'],
    subtitle: 'Softly Contoured Parisian Silhouette',
    description:
      'Named for the Left Bank ateliers, Saint-Germain balances a generous lens profile with subtle outer-wing curvature that flatters effortlessly.',
    craftNotes: [
      'Flush-inlaid champagne brass hinges',
      'Contoured keyhole saddle bridge for comfortable fit',
      'Polished by hand in three sequential stages',
    ],
  },
  {
    id: 'rivoli',
    slug: 'rivoli',
    name: 'RIVOLI',
    collection: 'eclat',
    collectionLabel: 'ÉCLAT',
    category: 'sunglasses',
    price: 370,
    bestsellerRank: 3,
    popularityScore: 95,
    silhouette: 'geometric-hex',
    colorways: [
      {
        id: 'amber-gradient',
        name: 'Amber Gradient',
        frameColor: '#5E381D',
        frameSecondary: '#A66A36',
        lensColor: '#694425',
        lensOpacity: 0.78,
        isTortoise: true,
        metalColor: '#C5A872',
      },
      {
        id: 'noir-gradient',
        name: 'Noir Smoke',
        frameColor: '#1A1A1A',
        lensColor: '#363636',
        lensOpacity: 0.8,
        metalColor: '#C5A872',
      },
    ],
    material: 'Hand-Finished Italian Acetate',
    lensSpec: 'Gradient CR-39 · Anti-Reflective · 100% UV',
    dimensions: { lensWidth: 50, bridge: 20, temple: 145 },
    faceShapes: ['round', 'oval', 'diamond'],
    subtitle: 'Faceted Geometric Frame',
    description:
      'Crisp octagonal outer facets frame a gently rounded lens aperture, creating refined architectural contrast suited to sunlit afternoons.',
    craftNotes: [
      'Faceted upper brow line milled to a 45-degree bevel',
      'Gradient tint transitions smoothly from top sun protection to lower clarity',
      'Reinforced 5-barrel French hinges',
    ],
  },
  {
    id: 'opera',
    slug: 'opera',
    name: 'OPÉRA',
    collection: 'signature',
    collectionLabel: 'SIGNATURE',
    category: 'sunglasses',
    price: 360,
    bestsellerRank: 4,
    popularityScore: 92,
    silhouette: 'oval-minimal',
    colorways: [
      {
        id: 'noir-gold',
        name: 'Noir & Gold Pin',
        frameColor: '#171717',
        lensColor: '#2A2A2A',
        lensOpacity: 0.87,
        metalColor: '#B69A68',
      },
      {
        id: 'champagne-crystal',
        name: 'Warm Crystal Sand',
        frameColor: '#CBB99B',
        lensColor: '#544B3F',
        lensOpacity: 0.78,
        metalColor: '#B69A68',
      },
    ],
    material: 'Lightweight Sculpted Acetate',
    lensSpec: 'CR-39 Optical Grade · 100% UV Protection',
    dimensions: { lensWidth: 51, bridge: 19, temple: 142 },
    faceShapes: ['square', 'heart', 'diamond', 'oval'],
    subtitle: 'Slender Oval Nineties Proportion',
    description:
      'Low-profile oval geometry with refined temple width—an understated silhouette drawn directly from late-century Riviera minimalism.',
    craftNotes: [
      'Slim 4mm rim profile keeps weight exceptionally light',
      'Engraved Maison Élora crest on inner temple',
      'Scratch-resistant dual lens coating',
    ],
  },
  {
    id: 'monaco',
    slug: 'monaco',
    name: 'MONACO',
    collection: 'heritage',
    collectionLabel: 'HERITAGE',
    category: 'sunglasses',
    price: 345,
    bestsellerRank: 5,
    popularityScore: 90,
    silhouette: 'browline-classic',
    colorways: [
      {
        id: 'dark-tortoise-gold',
        name: 'Dark Tortoise & Gold',
        frameColor: '#422818',
        frameSecondary: '#8A5428',
        lensColor: '#2D302D',
        lensOpacity: 0.86,
        isTortoise: true,
        isMetal: true,
        metalColor: '#B69A68',
      },
      {
        id: 'noir-silver',
        name: 'Noir & Brushed Gold',
        frameColor: '#181818',
        lensColor: '#292929',
        lensOpacity: 0.88,
        isMetal: true,
        metalColor: '#B69A68',
      },
    ],
    material: 'Acetate Brow & Champagne Titanium Rim',
    lensSpec: 'Polarized Mineral Lens · 100% UVA/UVB',
    dimensions: { lensWidth: 50, bridge: 21, temple: 145 },
    faceShapes: ['round', 'oval', 'heart'],
    subtitle: 'Classic Riviera Browline',
    description:
      'A disciplined union of warm dark tortoise upper brows and fine champagne-gold rims, echoing timeless Côte d’Azur tailoring.',
    craftNotes: [
      'Micro-knurled titanium rim wire',
      'Custom silicone-core nose pads for lasting poise',
      'Individually numbered interior temple stamping',
    ],
  },
  {
    id: 'celeste-optical',
    slug: 'celeste-optical',
    name: 'CÉLESTE OPTICAL',
    collection: 'heritage',
    collectionLabel: 'HERITAGE',
    category: 'optical',
    price: 340,
    popularityScore: 87,
    silhouette: 'round-panto',
    colorways: [
      {
        id: 'champagne-gold',
        name: 'Champagne Gold & Tortoise',
        frameColor: '#693D1E',
        frameSecondary: '#B37336',
        lensColor: '#EDE6DA',
        lensOpacity: 0.24,
        isTortoise: true,
        metalColor: '#B69A68',
      },
      {
        id: 'obsidian-clear',
        name: 'Obsidian Optical',
        frameColor: '#191919',
        lensColor: '#EDE6DA',
        lensOpacity: 0.22,
        metalColor: '#B69A68',
      },
    ],
    material: 'Featherlight Acetate & Titanium Bridge',
    lensSpec: 'Blue-Light Filter Optical Demo Lens · Rx-Ready',
    dimensions: { lensWidth: 48, bridge: 20, temple: 145 },
    faceShapes: ['square', 'heart', 'oval'],
    subtitle: 'Prescription-Ready Panto Optical',
    description:
      'Engineered for all-day studio and reading clarity. Delivered with zero-power anti-reflective blue-light lenses and ready for custom prescription glazing.',
    craftNotes: [
      'Precision optical groove accepts single-vision or progressive lenses',
      'Featherweight titanium bridge reduces nasal pressure',
      'Anti-reflective inner coating eliminates screen glare',
    ],
  },
  {
    id: 'archiviste-optical',
    slug: 'archiviste-optical',
    name: 'ARCHIVISTE OPTICAL',
    collection: 'signature',
    collectionLabel: 'SIGNATURE',
    category: 'optical',
    price: 355,
    popularityScore: 85,
    silhouette: 'geometric-hex',
    colorways: [
      {
        id: 'brushed-gold-optical',
        name: 'Brushed Champagne Gold',
        frameColor: '#B59866',
        lensColor: '#EFEAE0',
        lensOpacity: 0.22,
        isMetal: true,
        metalColor: '#B59866',
      },
      {
        id: 'espresso-optical',
        name: 'Deep Espresso Rim',
        frameColor: '#3A2518',
        lensColor: '#EFEAE0',
        lensOpacity: 0.22,
        isMetal: true,
        metalColor: '#B59866',
      },
    ],
    material: 'Japanese Beta-Titanium',
    lensSpec: 'Anti-Reflective Optical Lens · Rx-Ready',
    dimensions: { lensWidth: 49, bridge: 21, temple: 145 },
    faceShapes: ['round', 'oval', 'diamond'],
    subtitle: 'Architectural Hexagonal Optical',
    description:
      'Delicate faceted beta-titanium rims bring crisp intellectual geometry to daily prescription eyewear without visual heaviness.',
    craftNotes: [
      'Fine 1.6mm titanium profile milled in Sabae',
      'Ergonomic temple ends counterweighted for stability',
      'Lifetime screw & hinge adjustment at Maison Élora',
    ],
  },
  {
    id: 'bellecour-optical',
    slug: 'bellecour-optical',
    name: 'BELLECOUR OPTICAL',
    collection: 'noir',
    collectionLabel: 'NOIR',
    category: 'optical',
    price: 350,
    popularityScore: 84,
    silhouette: 'square-architect',
    colorways: [
      {
        id: 'noir-optical',
        name: 'Noir Acetate',
        frameColor: '#161616',
        lensColor: '#ECE6DC',
        lensOpacity: 0.24,
        metalColor: '#B69A68',
      },
      {
        id: 'warm-horn-optical',
        name: 'Warm Horn',
        frameColor: '#8B6847',
        lensColor: '#ECE6DC',
        lensOpacity: 0.24,
        metalColor: '#B69A68',
      },
    ],
    material: '6mm Italian Cellulose Acetate',
    lensSpec: 'Blue-Light Anti-Reflective Lens · Rx-Ready',
    dimensions: { lensWidth: 51, bridge: 19, temple: 145 },
    faceShapes: ['round', 'oval', 'heart'],
    subtitle: 'Tailored Square Optical Frame',
    description:
      'Strong architectural lines softened by an ergonomic saddle bridge. Designed for effortless clarity from morning studio briefs to evening dinners.',
    craftNotes: [
      'Keyhole nose bridge crafted for natural poise',
      '5-barrel stainless steel hinges with gold-plated rivets',
      'Compatible with high-index prescription lenses',
    ],
  },
  {
    id: 'capri',
    slug: 'capri',
    name: 'CAPRI',
    collection: 'azure',
    collectionLabel: 'AZURE',
    category: 'sunglasses',
    price: 380,
    popularityScore: 89,
    silhouette: 'navigator-double',
    colorways: [
      {
        id: 'gold-amber-sky',
        name: 'Gold & Coastal Mist',
        frameColor: '#B89B67',
        lensColor: '#4E616E',
        lensOpacity: 0.76,
        isMetal: true,
        metalColor: '#B89B67',
      },
      {
        id: 'rose-bronze',
        name: 'Warm Bronze & Sepia',
        frameColor: '#8A6748',
        lensColor: '#5E4632',
        lensOpacity: 0.8,
        isMetal: true,
        metalColor: '#8A6748',
      },
    ],
    material: 'Brushed Titanium & Windsor Rim Detail',
    lensSpec: 'Mineral Polarized · 100% UVA/UVB · Hydrophobic',
    dimensions: { lensWidth: 53, bridge: 18, temple: 145 },
    faceShapes: ['oval', 'square', 'diamond'],
    subtitle: 'Sunlit Coastal Frame',
    description:
      'Inspired by limestone cliffs and open sea glare, Capri pairs mineral polarized optics with a slender champagne-gold chassis.',
    craftNotes: [
      'Eliminates horizontal water and pavement glare',
      'Soft sculpted acetate temple tips in translucent tortoise',
      'Individually inspected for optical distortion',
    ],
  },
];
