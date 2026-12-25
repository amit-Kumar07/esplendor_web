import { Project, PillarItem, FaqItem, SocialPost, BlogPost } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'ord',
    title: 'ORD',
    slug: 'ord',
    location: 'North Goa — Parra Valley',
    tagline: 'A sculptural sanctuary of travertine stone and private water bodies',
    description: 'Conceived as an organic dialogue between modern brutalism and tropical landscape, ORD merges monumental cut-limestone volumes with intimate internal gardens. Each private chamber opens directly toward protected palm groves.',
    area: '5,800 sq.ft.',
    bedrooms: 4,
    bathrooms: 5,
    priceGuide: '₹14.5 Cr onwards',
    status: 'Ready to Move',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      '22m Heated private infinity pool',
      'Subterranean climate-controlled wine cellar',
      'Imported Italian travertine and teak finishes',
      'Solar thermal heating and biophilic ventilation'
    ],
    architecturalHighlights: [
      'Cantilevered upper pavilion floating over pool surface',
      'Double-height open atrium with 40-year-old preserved banyan tree',
      'Acoustically isolated private cinema & wellness spa'
    ]
  },
  {
    id: 'palma',
    title: 'Palma',
    slug: 'palma',
    location: 'North Goa — Assagao',
    tagline: 'Quiet elegance enveloped by emerald foliage and sheltered courtyards',
    description: 'Set within the historic lanes of Assagao, Palma honors Portuguese-Goan architectural memory through contemporary restraint. Deep verandas, high lime-plastered ceilings, and central glass lightwells filter the coastal sun.',
    area: '6,400 sq.ft.',
    bedrooms: 5,
    bathrooms: 6,
    priceGuide: '₹18.2 Cr onwards',
    status: 'Under Construction',
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Sunken garden courtyards with native ferns',
      'Private tennis & pickleball court access',
      'Chef-grade show kitchen with integrated Miele appliances',
      'Full home automation by Lutron & Crestron'
    ],
    architecturalHighlights: [
      'Laterite stone masonry blended with seamless micro-cement',
      'Pivoting 3.6-meter floor-to-ceiling acoustic glass walls',
      'Private rooftop stargazing deck overlooking chapel hills'
    ]
  },
  {
    id: 'house-of-floating-gardens',
    title: 'House of Floating Gardens',
    slug: 'house-of-floating-gardens',
    location: 'North Goa — Anjuna Ridges',
    tagline: 'Terraced cantilevered pavilions suspended above lush coastal forest',
    description: 'A daring architectural statement on the gentle slopes of Anjuna. Cascading garden roofs blend the villa into the contours of the hill, creating endless visual transitions between living spaces and dense forest canopy.',
    area: '5,200 sq.ft.',
    bedrooms: 4,
    bathrooms: 5,
    priceGuide: '₹13.8 Cr onwards',
    status: 'Private Commission',
    heroImage: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Triple cantilevered landscaped green roofs',
      'Reflecting pools and natural bio-filtration',
      'Dedicated staff quarters and separate service entry',
      'Private meditation pavilion amidst mature coconut trees'
    ],
    architecturalHighlights: [
      'Thermal mass cooling reducing energy demand by 45%',
      'Rainwater harvesting reservoir integrated with waterfall feature',
      'Continuous terrazzo flooring handcrafted by local artisans'
    ]
  }
];

export const PILLARS: PillarItem[] = [
  {
    id: 'rooted-in-place',
    tag: 'Topography & Bioclimatic',
    title: 'Rooted in Place',
    subtitle: 'Architecture in conversation with geography',
    description: 'Every residence responds to its surroundings, its light, its landscape, and its rhythm. Rather than imposing artificial forms onto the Goan terrain, we honor the natural contours, winds, and solar azimuths to craft homes that live in deep equilibrium with the earth.',
    image: 'https://i.pinimg.com/1200x/05/72/43/057243b8f7573160f43bc5939461ad3b.jpg',
    coordinates: '15.5898° N, 73.7732° E · ASSAGAO',
    specs: [
      { label: 'Passive Wind Corridors', detail: 'Cross-ventilating lightwells capturing coastal breezes' },
      { label: 'Topographical Grading', detail: 'Zero cut-and-fill disruption of natural laterite contours' },
      { label: 'Solar Azimuth Shading', detail: 'Deep cantilevered eaves mitigating midday solar gain' }
    ]
  },
  {
    id: 'architecture-that-belongs',
    tag: 'Materiality & Craft',
    title: 'Architecture that Belongs',
    subtitle: 'Timeless vernacular reimagined through modern precision',
    description: 'We believe true luxury is quiet, tactile, and durable. Our architectural vocabulary rejects fleeting trends in favor of honest materials—dense Goan laterite, kiln-dried Burma teak, micro-cement, and solid bronze—that age with dignity in the coastal monsoon climate.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    coordinates: 'VERNACULAR ARCHIVE · LOCAL MASONRY',
    specs: [
      { label: 'Hand-Dressed Laterite', detail: 'Sourced from local Goan quarries, aging with deep crimson patina' },
      { label: 'Kiln-Dried Burma Teak', detail: 'Marine-grade millwork engineered against monsoon humidity' },
      { label: 'Thermal Acoustic Glazing', detail: 'Low-E argon double glazing for acoustic calm and thermal insulation' }
    ]
  },
  {
    id: 'life-between-landscapes',
    tag: 'Biophilic Living',
    title: 'Life Between Landscapes',
    subtitle: 'Dissolving the boundary between indoor sanctuary and outdoor forest',
    description: 'Spaces shaped around the cadence of tropical living. High cross-ventilating ceilings, internal lightcourts, flush pool terraces, and deep verandas ensure life flows seamlessly between sheltered interior chambers and the wild canopy of Goa.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    coordinates: 'COASTAL CANOPY · PARRA & ANJUNA',
    specs: [
      { label: 'Flush Threshold Transitions', detail: 'Zero-step continuum between indoor salons and timber pool decks' },
      { label: 'Internal Light Courts', detail: 'Open-to-sky monsoon courtyards with indigenous forest flora' },
      { label: 'Private Mineral Pools', detail: 'Dedicated salt-water purification enveloped by dense bamboo buffers' }
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Portfolio & Locations',
    tag: 'Acquisition & Locations',
    question: 'What architectural typologies and locations define an Esplendor residence in Goa?',
    answer: 'Esplendor curates limited-edition private estates in North Goa’s most coveted village enclaves—principally Assagao, Parra, and Anjuna. Each residence is an original architectural commission set on independent, generous land parcels, featuring seamless transitions between indoor living salons and shaded tropical verandas.',
    highlight: 'Independent freehold parcels across Assagao, Parra & Anjuna'
  },
  {
    id: 'faq-2',
    category: 'Architecture & Pools',
    tag: 'Biophilic Design',
    question: 'Are private swimming pools and biophilic courtyards standard in every estate?',
    answer: 'Yes. Every Esplendor villa is conceived around water and tropical flora. Each home includes an independent swimming pool with customized tanning ledges, automated salt-water/mineral purification, and indigenous landscape buffers ensuring absolute visual seclusion from adjacent properties.',
    highlight: '100% Dedicated private salt-water pools & lush courtyards'
  },
  {
    id: 'faq-3',
    category: 'Architecture & Pools',
    tag: 'Atelier Philosophy',
    question: 'How does Esplendor differ from conventional commercial developers in Goa?',
    answer: 'Unlike high-density commercial developers who deploy repetitive templates, Esplendor operates as a private architectural atelier. We intentionally cap our output to 3 to 4 commissions annually. This ensures relentless on-site supervision by our lead architects, hand-dressed vernacular masonry (indigenous laterite and teak), and advanced bioclimatic passive cooling.',
    highlight: 'Limited to 3–4 bespoke commissions per year for uncompromising rigor'
  },
  {
    id: 'faq-4',
    category: 'Ownership & Title',
    tag: 'Legal Provenance',
    question: 'What legal protections, RERA compliance, and title verifications are provided?',
    answer: 'All Esplendor estates undergo comprehensive 30-year title diligence by senior Goan property advocates. Every project holds clear RERA registration, sanctioned Sanad conversion, clear demarcation certificates, and independent freehold ownership—accommodating both domestic connoisseurs and global NRI/OCI patrons.',
    highlight: 'Comprehensive 30-year chain-of-title & full RERA compliance'
  },
  {
    id: 'faq-5',
    category: 'Private Concierge',
    tag: 'Client Concierge',
    question: 'How are private walkthroughs and confidential site acquisitions arranged?',
    answer: 'We coordinate discreet, private site previews through our dedicated Client Concierge. Prospective patrons are provided private executive transfers, an on-site consultation with the principal architects, and an encrypted portfolio dossier detailing architectural schematics and projected yield metrics.',
    highlight: 'Discreet transfers & walkthroughs led by principal architects'
  },
  {
    id: 'faq-6',
    category: 'Private Concierge',
    tag: 'Turnkey Stewardship',
    question: 'Does Esplendor provide turnkey asset stewardship and estate management post-handover?',
    answer: 'Yes. Through our Private Estate Management division, we offer comprehensive white-glove stewardship—spanning landscape curation, pool maintenance, 24/7 security protocols, and optional luxury rental yield management for patrons who divide their time globally.',
    highlight: 'Turnkey white-glove property maintenance & rental yield stewardship'
  }
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    tag: 'LIGHT STUDY · 18:20',
    location: 'ORD ESTATE · ASSAGAO',
    image: 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80',
    caption: 'Golden hour filtering through the bougainvillea courtyard at ORD. The warmth of laterite stone meeting hand-poured terrazzo.',
    likes: 842,
    url: 'https://instagram.com'
  },
  {
    id: 'post-2',
    tag: 'VERNACULAR ATELIER',
    location: 'PALMA SANCTUARY · PARRA',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    caption: 'An intimate glass lightwell connecting three levels of living space with an indigenous courtyard garden.',
    likes: 1240,
    url: 'https://instagram.com'
  },
  {
    id: 'post-3',
    tag: 'PRIVATE POOLSIDE',
    location: 'CASA TERRA · ANJUNA',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    caption: 'Private poolside pavilion and sheltered veranda at Palma. Moments that slow down time under the Goan canopy.',
    likes: 915,
    url: 'https://instagram.com'
  },
  {
    id: 'post-4',
    tag: 'MATERIALITY ARCHIVE',
    location: 'FIELD STUDY · GOA',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    caption: 'Sunset reflections across the 22-meter travertine lap pool at ORD. Sculpted for silence.',
    likes: 1480,
    url: 'https://instagram.com'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'coastal-materials',
    title: 'Crafting for Permanence: Coastal Materials and the Goan Monsoons',
    slug: 'crafting-for-permanence',
    category: 'Architecture & Engineering',
    readTime: '6 min read',
    date: 'August 14, 2026',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'How thoughtful structural glazing, lime-based plasters, and capillary waterproofing transform coastal residences into generational homes.',
    content: [
      'Building in coastal India requires an intimate respect for humidity, tropical sunlight, and monsoon rains. At Esplendor, we engineer every structural element with multi-tiered moisture barriers and micro-pore breathing envelopes.',
      'We revive the ancient Goan tradition of lime wash, blended with contemporary silicate coatings that resist fungal growth while allowing internal moisture to vaporize naturally without peeling or discoloration.',
      'Generous roof overhangs and deep verandahs provide shading that cools interior ambiances by up to 6 degrees Celsius, drastically reducing HVAC requirements while honoring vernacular wisdom.'
    ]
  },
  {
    id: 'quiet-luxury-concept',
    title: 'The Philosophy of Quiet Luxury in Residential Spaces',
    slug: 'quiet-luxury-in-residential-spaces',
    category: 'Design Philosophy',
    readTime: '4 min read',
    date: 'July 28, 2026',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Moving away from ostentatious displays toward tactile pleasure, acoustic tranquility, and seamless spatial flow.',
    content: [
      'Quiet luxury is not about loud ornamentation or gold trim. It is about how the heavy solid-teak door pivots silently on its German-engineered concealed bearing.',
      'It is the subtle texture of fluted stone under your fingertips and the acoustic isolation that shields your master suite from the world outside, letting only the whisper of palm fronds inside.'
    ]
  },
  {
    id: 'biophilic-living',
    title: 'Biophilic Living: Designing From the Inside Out',
    slug: 'biophilic-living-goa',
    category: 'Sustainable Living',
    readTime: '5 min read',
    date: 'June 19, 2026',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Incorporating natural light shafts, courtyard micro-climates, and indigenous flora into everyday domestic rituals.',
    content: [
      'When you design a home around living trees and natural aquifers, the villa becomes an ecosystem rather than a concrete block.',
      'Every villa at Esplendor retains native trees on site, organizing living pavilions around protected courtyards that act as thermal chimneys for passive fresh air circulation.'
    ]
  }
];
