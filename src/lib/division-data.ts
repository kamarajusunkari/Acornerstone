export interface DivisionOverview {
  id: 'waterproofing' | 'interior' | 'construction';
  title: string;
  href: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  stats: string;
}

export interface InteriorService {
  id: string;
  num: string;
  tag: string;
  title: string;
  description: string;
  materials: string[];
  moistureProtection: string;
  timeline: string;
}

export interface InteriorSpaceSpec {
  id: string;
  label: string;
  headline: string;
  summary: string;
  finishOptions: string[];
  substratePrep: string;
  keyDeliverables: string[];
  typicalDuration: string;
}

export interface InteriorProject {
  id: string;
  title: string;
  category: 'Residential' | 'Modular Kitchen' | 'Commercial' | 'Renovation';
  location: string;
  areaSqFt: number;
  image: string;
  budgetTag: string;
  scope: string;
  outcome: string;
  status: string;
}

export interface InteriorOffering {
  id: string;
  segment: 'Residential' | 'Commercial';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  startingLabel: string;
}

export interface InteriorInspirationItem {
  id: string;
  title: string;
  room: 'Living Room' | 'Modular Kitchen' | 'Bedroom' | 'Wardrobe' | 'Dining & Pooja' | 'Bathroom' | 'Commercial';
  style: string;
  dimensions: string;
  image: string;
  highlight: string;
}

export interface InteriorTestimonial {
  id: string;
  name: string;
  project: string;
  location: string;
  quote: string;
  rating: number;
}

export interface ConstructionService {
  id: string;
  num: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  standards: string;
  applicationArea: string;
}

export interface ConstructionSpecTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  specs: { label: string; value: string }[];
  qualityChecks: string[];
}

export interface ConstructionProject {
  id: string;
  title: string;
  category: 'Turnkey Build' | 'Concrete Repair' | 'Industrial' | 'Retrofitting';
  location: string;
  areaSqFt: number;
  systemUsed: string;
  outcome: string;
  status: string;
}

export interface DivisionFAQ {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_DROPDOWN_OPTIONS = [
  { group: 'Water Proofing', value: 'Roof Waterproofing', label: 'Roof Waterproofing' },
  { group: 'Water Proofing', value: 'Terrace Waterproofing', label: 'Terrace Waterproofing' },
  { group: 'Water Proofing', value: 'Bathroom & Toilet Waterproofing', label: 'Bathroom & Toilet Waterproofing' },
  { group: 'Water Proofing', value: 'Basement Waterproofing', label: 'Basement Waterproofing' },
  { group: 'Water Proofing', value: 'Construction Chemical Solutions', label: 'Construction Chemical Solutions' },
  { group: 'Water Proofing', value: 'Crack Repair & Leakage Treatment', label: 'Crack Repair & Leakage Treatment' },
  { group: 'Water Proofing', value: 'Protective Coatings', label: 'Protective Coatings' },
  { group: 'Interior', value: 'Full Home Interior Design', label: 'Full Home Interior Design' },
  { group: 'Interior', value: 'Modular Kitchen & Wardrobes', label: 'Modular Kitchen & Wardrobes' },
  { group: 'Interior', value: 'False Ceiling & Lighting', label: 'False Ceiling & Lighting' },
  { group: 'Interior', value: 'Wall Finishes & Damp-Proof Painting', label: 'Wall Finishes & Damp-Proof Painting' },
  { group: 'Interior', value: 'Flooring, Tiling & Epoxy Grouting', label: 'Flooring, Tiling & Epoxy Grouting' },
  { group: 'Interior', value: 'Commercial & Office Fit-Out', label: 'Commercial & Office Fit-Out' },
  { group: 'Interior', value: 'Bathroom & Wet-Zone Renovation', label: 'Bathroom & Wet-Zone Renovation' },
  { group: 'Construction Works', value: 'Turnkey Residential Construction', label: 'Turnkey Residential Construction' },
  { group: 'Construction Works', value: 'Commercial Building Construction', label: 'Commercial Building Construction' },
  { group: 'Construction Works', value: 'Concrete Repair & Rehabilitation', label: 'Concrete Repair & Rehabilitation' },
  { group: 'Construction Works', value: 'Foundation & Retaining Wall Works', label: 'Foundation & Retaining Wall Works' },
  { group: 'Construction Works', value: 'Industrial Flooring & Screeds', label: 'Industrial Flooring & Screeds' },
  { group: 'Construction Works', value: 'Structural Retrofitting & Strengthening', label: 'Structural Retrofitting & Strengthening' },
];

export const THREE_DIVISIONS: DivisionOverview[] = [
  {
    id: 'waterproofing',
    title: 'Water Proofing',
    href: '/waterproofing',
    badge: 'Division 01 · Flagship Protection',
    tagline: 'Scientific Leakage Arrest & Chemical Barriers',
    description:
      'Complete terrace, roof, bathroom, basement, and water tank waterproofing using authorized Dr. Fixit, Fosroc, and MYK Arment systems.',
    highlights: [
      '3D Structural Moisture Anatomy & Diagnostic Audit',
      'PU & Epoxy Injection Grouting for Active Seepage',
      'Live Cost & Chemical Material Estimator'
    ],
    stats: '1,200+ Protected Sites'
  },
  {
    id: 'interior',
    title: 'Interior',
    href: '/interior',
    badge: 'Division 02 · Moisture-Safe Design',
    tagline: 'Turnkey Architectural Interiors & Fit-Outs',
    description:
      'Residential and commercial interiors built on damp-proof foundations — modular kitchens, wardrobes, false ceilings, tiling, and luxury finishes.',
    highlights: [
      'BWP Marine-Grade & HDHMR Moisture-Safe Carpentry',
      'Anti-Fungal Wall Finishes & Epoxy Stain-Proof Grouting',
      'Interactive Interior Scope & Budget Calculator'
    ],
    stats: 'End-to-End Turnkey Execution'
  },
  {
    id: 'construction',
    title: 'Construction Works',
    href: '/construction-works',
    badge: 'Division 03 · Civil & Structural',
    tagline: 'Turnkey Builds, RCC & Concrete Rehabilitation',
    description:
      'From deep foundations and new residential/commercial buildings to structural concrete repair, rebar passivation, and industrial flooring.',
    highlights: [
      'IS-Code Compliant RCC & Turnkey Civil Construction',
      'Structural Micro-Concreting & Column Jacketing',
      'Interactive BOQ & Construction Cost Estimator'
    ],
    stats: '15+ Years Civil Expertise'
  }
];

export const INTERIOR_SERVICES: InteriorService[] = [
  {
    id: 'modular-kitchens',
    num: '01',
    tag: 'Moisture-Shielded',
    title: 'Modular Kitchens & Wardrobes',
    description:
      'Precision factory-finished modular cabinetry engineered with BWP marine-grade plywood and HDHMR boards to resist kitchen steam and sink humidity.',
    materials: ['IS:710 BWP Marine Plywood', 'Action Tesa HDHMR', 'Acrylic, PU & Laminate Shutters', 'Hettich / Blum Soft-Close Hardware'],
    moistureProtection: 'Sink-area aluminum foil cladding + anti-seepage wall primer before installation',
    timeline: '3 – 5 Weeks'
  },
  {
    id: 'false-ceilings',
    num: '02',
    tag: 'Architectural Lighting',
    title: 'False Ceilings & Cove Lighting',
    description:
      'Multi-level gypsum, moisture-resistant calcium silicate, and wooden baffle ceilings integrated with warm cove illumination and concealed AC ducting.',
    materials: ['Saint-Gobain Gyproc MR Boards', 'GI Perimeter Channels', 'Concealed LED Profiles', 'Acoustic Mineral Tiles'],
    moistureProtection: 'Mandatory overhead slab leakage inspection prior to ceiling framing',
    timeline: '1 – 2 Weeks'
  },
  {
    id: 'wall-finishes',
    num: '03',
    tag: 'Damp-Proof Finish',
    title: 'Wall Textures, Putty & Painting',
    description:
      'Breathable polymer-modified wall putty, anti-efflorescence undercoats, textured accent walls, fluted PVC/WPC panels, and washable luxury emulsions.',
    materials: ['Polymer Waterproof Wall Putty', 'Damp-Guard Primer', 'Low-VOC Luxury Emulsions', 'Charcoal & WPC Fluted Panels'],
    moistureProtection: 'Salt-neutralizing treatment on damp walls before applying interior paint',
    timeline: '1 – 3 Weeks'
  },
  {
    id: 'flooring-tiling',
    num: '04',
    tag: 'Zero-Stain Joints',
    title: 'Flooring, Marble & Epoxy Grouting',
    description:
      'Large-format vitrified slab laying, Italian marble polishing, SPC/wooden flooring, and waterproof polymer tile adhesives with stain-proof epoxy grouts.',
    materials: ['MYK / Roff Polymer Tile Adhesives', '2-Part Stain-Proof Epoxy Grout', 'GVT / PGVT Slabs & Marble', 'SPC Waterproof Planks'],
    moistureProtection: 'Screed moisture barrier + waterproof epoxy joint sealing',
    timeline: '2 – 4 Weeks'
  },
  {
    id: 'bathroom-interiors',
    num: '05',
    tag: 'Wet-Zone Specialist',
    title: 'Bathroom & Wet-Zone Renovation',
    description:
      'Complete wet-area makeovers combining sunken-slab dual-coat waterproofing with designer wall cladding, toughened glass partitions, and floating vanities.',
    materials: ['2K Elastomeric Wet-Zone Membrane', 'Anti-Skid Porcelain Tiles', '8mm–10mm Toughened Glass', 'Concealed Cisterns & Diverters'],
    moistureProtection: '72-hour flood-tested waterproofing membrane beneath every tile layer',
    timeline: '10 – 18 Days'
  },
  {
    id: 'commercial-fitouts',
    num: '06',
    tag: 'Commercial Turnkey',
    title: 'Office, Clinic & Retail Fit-Outs',
    description:
      'Ergonomic workstations, toughened acoustic glass cabins, reception desks, MEP electrical networking, and brand-aligned retail interiors delivered on schedule.',
    materials: ['Double-Glazed Acoustic Partitions', 'Modular Workstations', 'Fire-Retardant Laminates', 'Commercial Vinyl & Carpet Tiles'],
    moistureProtection: 'Concealed HVAC drain insulation and damp-proof partition plinths',
    timeline: '4 – 8 Weeks'
  }
];

export const INTERIOR_SPACE_SPECS: InteriorSpaceSpec[] = [
  {
    id: 'living',
    label: 'Living & Dining',
    headline: 'Open, Bright & Moisture-Protected Living Spaces',
    summary:
      'Engineered false ceilings, TV console panelling, stone-textured feature walls, and seamless large-format flooring with zero-hollow adhesive bedding.',
    finishOptions: ['Fluted WPC + Veneer Feature Wall', 'Cove-Lit Gypsum Perimeter Ceiling', 'Italian Marble / Large-Format GVT', 'Anti-Fungal Royal Matte Paint'],
    substratePrep: 'Laser-level screed check & damp-proof primer coat on all exterior-facing walls.',
    keyDeliverables: ['3D Perspective Concept', 'Electrical & Lighting Layout', 'Custom TV & Crockery Unit', 'Deep-Cleaned Handover'],
    typicalDuration: '3 – 4 Weeks'
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    headline: 'Steam, Spill & Humidity-Proof Modular Kitchens',
    summary:
      'Built specifically for Indian cooking conditions using boiling-water-proof (BWP) carcasses, quartz countertops, and stain-proof epoxy backsplash grouting.',
    finishOptions: ['High-Gloss Acrylic or Matte PU', 'BWP Marine Plywood Carcass', 'Granite / Quartz Countertop', 'Tall Pantry & Corner Carousels'],
    substratePrep: 'Under-sink waterproof coating and concealed plumbing pressure check before carcass fixing.',
    keyDeliverables: ['Ergonomic Work-Triangle Layout', 'Soft-Close Tandem Drawers', 'Chimney & Appliance Integration', '10-Year Hardware & Ply Warranty'],
    typicalDuration: '3 – 5 Weeks'
  },
  {
    id: 'bedroom',
    label: 'Master Bedroom',
    headline: 'Calm Acoustic Retreats with Full-Height Storage',
    summary:
      'Floor-to-ceiling sliding or hinged wardrobes, upholstered headboards, warm ambient lighting, and breathable low-VOC wall finishes.',
    finishOptions: ['Lacquered Glass / Laminate Wardrobes', 'Acoustic Upholstered Headboard', 'SPC Wooden Flooring', 'Warm 3000K Cove Illumination'],
    substratePrep: 'External wall thermal/moisture barrier behind wardrobe backs to prevent fungal odor.',
    keyDeliverables: ['Custom Wardrobe Internal Organizers', 'Study / Dressing Console', 'Concealed Curtain Pelmets', 'Zero-Dust Site Finishing'],
    typicalDuration: '2 – 4 Weeks'
  },
  {
    id: 'bathroom',
    label: 'Wet Zones & Bath',
    headline: 'Zero-Leak Designer Bathrooms Built from the Slab Up',
    summary:
      'Every bathroom interior starts with Cornerstone’s signature sunken-slab waterproofing and pipe collar sealing before luxury fixtures and tiles are installed.',
    finishOptions: ['Anti-Skid Matte Floor Tiles', 'Walk-In Glass Shower Cubicle', 'HDHMR Floating Vanity', 'Epoxy Stain-Free Tile Grouting'],
    substratePrep: 'Dual-coat 2K cementitious waterproofing + 72-hour ponding verification before tiling.',
    keyDeliverables: ['Plumbing Pressure Audit', 'Slope-Corrected Screeding', 'Concealed Diverter & Niche Lighting', 'Leak-Free Warranty'],
    typicalDuration: '10 – 15 Days'
  },
  {
    id: 'office',
    label: 'Commercial Office',
    headline: 'High-Performance Workspaces & Branded Lobbies',
    summary:
      'Turnkey commercial interiors combining acoustic meeting pods, modular desks, structured LAN/power raceways, and durable high-traffic surfaces.',
    finishOptions: ['Slim-Profile Acoustic Glass', 'Modular Linear Workstations', 'Grid & Open-Plenum Ceilings', 'Heavy-Duty Carpet / Vitrified Tiles'],
    substratePrep: 'Floor leveling, anti-damp wall skimming, and concealed HVAC condensation drainage.',
    keyDeliverables: ['Space Planning & Seating Matrix', 'MEP & Lighting Execution', 'Reception & Conference Cabins', 'On-Time Commercial Handover'],
    typicalDuration: '4 – 8 Weeks'
  }
];

export const INTERIOR_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site & Moisture Audit',
    description: 'Laser measurements plus dampness & plumbing checks so hidden seepage never ruins new woodwork or paint.',
    deliverable: 'As-Built Plan & Moisture Clearance'
  },
  {
    step: '02',
    title: '3D Design & Material Board',
    description: 'Space layouts, lighting plans, laminates, veneers, tiles, and hardware curated to your budget.',
    deliverable: '3D Renders & Approved BOQ'
  },
  {
    step: '03',
    title: 'Civil, Waterproofing & MEP',
    description: 'Core electrical chasing, plumbing pressure tests, wet-zone waterproofing, and false ceiling framing.',
    deliverable: 'Tested Concealed Infrastructure'
  },
  {
    step: '04',
    title: 'Modular Carpentry & Flooring',
    description: 'Factory-pressed modular units installed alongside precision tile/marble laying and epoxy grouting.',
    deliverable: 'Installed Joinery & Surfaces'
  },
  {
    step: '05',
    title: 'Final Finishes & Handover',
    description: 'Final coat painting, fixture commissioning, alignment checks, deep cleaning, and warranty documentation.',
    deliverable: 'Ready-to-Move Handover Kit'
  }
];

export const INTERIOR_PROJECTS: InteriorProject[] = [
  {
    id: 'int-1',
    title: '3BHK Contemporary Villa Turnkey Interior',
    category: 'Residential',
    location: 'Brodipet, Guntur',
    areaSqFt: 2450,
    image: '/images/interior/hero-living.jpg',
    budgetTag: '42-Day Handover',
    scope: 'Damp-proof wall treatment, false ceilings, BWP wardrobes, acrylic modular kitchen & Italian tile epoxy grouting',
    outcome: 'Delivered complete moisture-safe home interior in 42 days with zero wall efflorescence.',
    status: 'Handed Over'
  },
  {
    id: 'int-2',
    title: 'Multi-Specialty Dental & Diagnostic Clinic Fit-Out',
    category: 'Commercial',
    location: 'Lakshmipuram, Guntur',
    areaSqFt: 3100,
    image: '/images/interior/commercial-office.jpg',
    budgetTag: 'Turnkey Commercial',
    scope: 'Acoustic glass cabins, anti-microbial wall coatings, concealed medical plumbing & LED ceiling grids',
    outcome: 'Executed hygienic, low-maintenance clinical workspace ahead of clinic launch schedule.',
    status: 'Handed Over'
  },
  {
    id: 'int-3',
    title: 'L-Shaped Marine-Grade Modular Kitchen & Utility',
    category: 'Modular Kitchen',
    location: 'Vidyanagar, Guntur',
    areaSqFt: 380,
    image: '/images/interior/modular-kitchen.jpg',
    budgetTag: 'IS:710 BWP Ply',
    scope: 'IS:710 BWP carcass, PU matte shutters, quartz countertop & sink-zone waterproofing shield',
    outcome: 'Eliminated recurring under-sink dampness while doubling storage efficiency.',
    status: 'Handed Over'
  },
  {
    id: 'int-4',
    title: 'Luxury Penthouse Wet-Zone & Master Suite Upgrade',
    category: 'Renovation',
    location: 'Pattabhipuram, Guntur',
    areaSqFt: 1650,
    image: '/images/interior/bathroom-spa.jpg',
    budgetTag: 'Zero-Leak Makeover',
    scope: 'Sunken slab 2K waterproofing, walk-in glass shower, fluted wall panels & warm cove lighting',
    outcome: 'Resolved persistent ceiling drip to lower floor and transformed suite aesthetics.',
    status: 'Handed Over'
  }
];

export const INTERIOR_OFFERINGS: InteriorOffering[] = [
  {
    id: 'modular-interiors',
    segment: 'Residential',
    title: 'Modular Interiors',
    subtitle: 'Kitchens, wardrobes & storage',
    description: 'Factory-finished BWP marine plywood kitchens, sliding wardrobes, TV consoles, and crockery units.',
    image: '/images/interior/modular-kitchen.jpg',
    tag: '10-Yr Warranty',
    startingLabel: 'Starting ₹1.8L'
  },
  {
    id: 'full-home-interiors',
    segment: 'Residential',
    title: 'Full Home Interiors',
    subtitle: 'Turnkey 1–4 BHK & villa solutions',
    description: 'End-to-end design, false ceilings, wall finishes, lighting, and custom carpentry for homes & villas.',
    image: '/images/interior/hero-living.jpg',
    tag: '45-Day Move-In',
    startingLabel: 'Starting ₹4.2L'
  },
  {
    id: 'luxury-interiors',
    segment: 'Residential',
    title: 'Luxury Residences',
    subtitle: 'Bespoke architectural living',
    description: 'Fluted teak paneling, Italian marble, PU matte shutters, pooja rooms, and warm architectural lighting.',
    image: '/images/interior/luxury-wardrobe.jpg',
    tag: 'Bespoke Finishes',
    startingLabel: 'Custom BOQ'
  },
  {
    id: 'renovations',
    segment: 'Residential',
    title: 'Damp-Proof Renovations',
    subtitle: 'Wet-zone & full-home upgrades',
    description: 'Complete damp-proofing, sunken bathroom makeovers, re-tiling with epoxy grout, and home remodeling.',
    image: '/images/interior/bathroom-spa.jpg',
    tag: 'Moisture-Safe',
    startingLabel: 'Site Audit First'
  },
  {
    id: 'office-interiors',
    segment: 'Commercial',
    title: 'Corporate Offices & Workspaces',
    subtitle: 'Executive rooms, cabins & workstations',
    description: 'Acoustic glass conference rooms, ergonomic workstation bays, director cabins, and concealed MEP fit-outs.',
    image: '/images/interior/commercial-office.jpg',
    tag: 'Commercial Office',
    startingLabel: 'Turnkey Fit-Out'
  },
  {
    id: 'showroom-retail',
    segment: 'Commercial',
    title: 'Showrooms & Retail Stores',
    subtitle: 'High-impact brand display environments',
    description: 'Custom display fixtures, feature merchandise walls, spotlighting grids, billing counters, and seamless stone flooring.',
    image: '/images/interior/showroom-retail.jpg',
    tag: 'Showrooms',
    startingLabel: 'Brand-Aligned'
  },
  {
    id: 'shopping-malls',
    segment: 'Commercial',
    title: 'Shopping Malls & Multiplex Zones',
    subtitle: 'Anchor outlets, food courts & lobbies',
    description: 'High-traffic commercial interiors for mall kiosks, fashion outlets, food court seating, and architectural ceilings.',
    image: '/images/interior/shopping-mall.jpg',
    tag: 'Malls & Retail',
    startingLabel: 'High-Traffic Spec'
  },
  {
    id: 'hospitality-clinics',
    segment: 'Commercial',
    title: 'Hotels, Clinics & Commercial Suites',
    subtitle: 'Hospitality, healthcare & institutional',
    description: 'Reception lobbies, boutique hotel rooms, medical clinics, cafés, and lounges engineered for durability and hygiene.',
    image: '/images/interior/hotel-lobby.jpg',
    tag: 'All Commercials',
    startingLabel: 'On-Time Delivery'
  }
];

export const INTERIOR_INSPIRATIONS: InteriorInspirationItem[] = [
  {
    id: 'insp-1',
    title: 'Warm Fluted Oak Living & Dining Suite',
    room: 'Living Room',
    style: 'Modern Minimalist',
    dimensions: '18 x 14 ft',
    image: '/images/interior/hero-living.jpg',
    highlight: 'Cove-lit ceiling + damp-proof putty'
  },
  {
    id: 'insp-2',
    title: 'Walnut & Marble Floating TV Console Wall',
    room: 'Living Room',
    style: 'Contemporary Luxe',
    dimensions: '14 x 11 ft',
    image: '/images/interior/living-tv.jpg',
    highlight: 'Concealed wire routing & LED profile'
  },
  {
    id: 'insp-3',
    title: 'Handleless Matte Taupe L-Shaped Kitchen',
    room: 'Modular Kitchen',
    style: 'Warm Modern',
    dimensions: '12 x 10 ft',
    image: '/images/interior/modular-kitchen.jpg',
    highlight: 'IS:710 BWP carcass + quartz top'
  },
  {
    id: 'insp-4',
    title: 'Master Suite with Smoked Glass Wardrobe',
    room: 'Bedroom',
    style: 'Contemporary Calm',
    dimensions: '15 x 13 ft',
    image: '/images/interior/master-bedroom.jpg',
    highlight: 'Acoustic headboard + cove ceiling'
  },
  {
    id: 'insp-5',
    title: 'Fluted Walnut Wardrobe & Marble Dresser',
    room: 'Wardrobe',
    style: 'Luxury Bespoke',
    dimensions: '10 x 9 ft',
    image: '/images/interior/luxury-wardrobe.jpg',
    highlight: 'Sensor LED strips + soft-close'
  },
  {
    id: 'insp-6',
    title: 'Teakwood Jaali Pooja & Marble Dining',
    room: 'Dining & Pooja',
    style: 'Modern Indian Fusion',
    dimensions: '14 x 12 ft',
    image: '/images/interior/dining-pooja.jpg',
    highlight: 'Backlit CNC jaali + solid wood trim'
  },
  {
    id: 'insp-7',
    title: 'Zero-Leak Spa Bathroom & Floating Vanity',
    room: 'Bathroom',
    style: 'Minimalist Spa',
    dimensions: '9 x 6 ft',
    image: '/images/interior/bathroom-spa.jpg',
    highlight: '72-hr flood-tested 2K waterproofing'
  },
  {
    id: 'insp-8',
    title: 'Acoustic Glass & Wood Studio Office',
    room: 'Commercial',
    style: 'Corporate Modern',
    dimensions: '2,200 Sq.Ft.',
    image: '/images/interior/commercial-office.jpg',
    highlight: 'Turnkey MEP, glass & reception'
  }
];

export const INTERIOR_TESTIMONIALS: InteriorTestimonial[] = [
  {
    id: 'test-1',
    name: 'Srinivas & Padma Rao',
    project: '3BHK Full Home Interiors',
    location: 'Brodipet, Guntur',
    quote:
      'What stood out was how Cornerstone checked and sealed our bathroom and external wall dampness before starting woodwork. Our kitchen and wardrobes still look brand new.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Dr. Kavitha Reddy',
    project: 'Dental Clinic Turnkey Fit-Out',
    location: 'Lakshmipuram, Guntur',
    quote:
      'From 3D design approvals to acoustic glass partitions and concealed plumbing, the entire clinic was handed over on schedule with zero hidden costs.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Venkatesh Naidu',
    project: 'Modular Kitchen & Master Suite',
    location: 'Vidyanagar, Guntur',
    quote:
      'Their BWP marine ply quality, Hettich fittings, and epoxy tile grouting gave us total peace of mind. Truly a one-stop team for interiors and waterproofing.',
    rating: 5
  }
];

export const INTERIOR_FAQS: DivisionFAQ[] = [
  {
    id: 'int-faq-1',
    question: 'Why does Cornerstone combine waterproofing checks with interior work?',
    answer:
      'Most interior damage—swollen wardrobes, bubbling paint, and mold behind TV units—happens because interiors are installed over untreated damp walls or leaky bathrooms. We audit and seal moisture sources first so your interior lasts for decades.'
  },
  {
    id: 'int-faq-2',
    question: 'What plywood and board grades do you use for kitchens and bathrooms?',
    answer:
      'We strictly use IS:710 Boiling Water Proof (BWP) marine plywood for wet zones and kitchens, paired with high-density moisture-resistant (HDHMR) boards for shutters and wardrobes.'
  },
  {
    id: 'int-faq-3',
    question: 'Do you handle both residential homes and commercial offices?',
    answer:
      'Yes. We execute full turnkey home interiors (apartments and independent villas) as well as commercial offices, clinics, showrooms, and hospitality spaces across Guntur and Andhra Pradesh.'
  },
  {
    id: 'int-faq-4',
    question: 'What is the typical timeline for a full 2BHK or 3BHK interior project?',
    answer:
      'A standard turnkey apartment interior takes 5 to 7 weeks from design sign-off to deep-cleaned handover, depending on custom stonework and carpentry scope.'
  }
];

export const CONSTRUCTION_SERVICES: ConstructionService[] = [
  {
    id: 'turnkey-civil',
    num: '01',
    tag: 'End-to-End Build',
    title: 'Turnkey Residential & Commercial Construction',
    description:
      'Complete civil execution from excavation and RCC framed structure to masonry, plastering, waterproofing, MEP, and architectural finishing.',
    deliverables: ['Structural & Architectural Execution', 'M20–M30 Design Mix Concrete', 'Fe550D TMT Reinforcement', 'Integral Waterproofing Admixtures'],
    standards: 'IS 456:2000 & NBC Compliant Execution',
    applicationArea: 'Independent Houses, Villas, Apartments & Commercial Complexes'
  },
  {
    id: 'concrete-rehab',
    num: '02',
    tag: 'Structural Rescue',
    title: 'Concrete Repair & Structural Rehabilitation',
    description:
      'Restore spalled beams, columns, and slabs affected by rebar corrosion, carbonation, and chloride attack using polymer-modified mortars and micro-concrete.',
    deliverables: ['Loose Spall Removal & Rebar Cleaning', 'Zinc-Rich Anti-Corrosion Primer', 'High-Strength Micro-Concreting', 'Polymer Bonding Slurry'],
    standards: 'Fosroc Renderoc & Dr. Fixit Rehab Specifications',
    applicationArea: 'Aging RCC Buildings, Balconies, Overhead Tanks & Bridges'
  },
  {
    id: 'foundation-substructure',
    num: '03',
    tag: 'Below-Grade Civil',
    title: 'Foundations, Plinths & Retaining Walls',
    description:
      'Precision footing, plinth beam, basement retaining wall, and sump construction engineered with integral crystalline waterproofing and anti-termite protection.',
    deliverables: ['Excavation & PCC Bed', 'Isolated / Raft Footing RCC', 'Retaining Wall Formwork', 'Crystalline Waterstop Integration'],
    standards: 'Soil-Bearing & Hydrostatic Load Calibrated',
    applicationArea: 'Substructures, Basements & Boundary Retaining Walls'
  },
  {
    id: 'industrial-flooring',
    num: '04',
    tag: 'Heavy-Duty Floors',
    title: 'Industrial Flooring, Screeds & Epoxy Coatings',
    description:
      'High-load vacuum-dewatered Tremix concrete slabs, laser-leveled screeds, elastomeric expansion joints, and chemical-resistant epoxy/PU floor toppings.',
    deliverables: ['Tremix Vacuum Dewatered Concrete', 'Surface Hardener Application', 'PU / Epoxy Self-Leveling Top Coat', 'Saw-Cut Control Joint Sealing'],
    standards: 'Abrasion & Forklift Load Rated',
    applicationArea: 'Warehouses, Factories, Workshops & Basement Parking'
  },
  {
    id: 'structural-retrofitting',
    num: '05',
    tag: 'Load Strengthening',
    title: 'Structural Retrofitting & Epoxy Injection',
    description:
      'Increase load-bearing capacity of columns and beams via RCC jacketing, anchor grouting, and low-viscosity epoxy resin crack injection.',
    deliverables: ['Ultrasonic / Rebound Hammer Check', 'Column & Beam RCC Jacketing', 'Low-Viscosity Epoxy Crack Grouting', 'High-Strength Anchor Bolts'],
    standards: 'Non-Destructive Structural Verification',
    applicationArea: 'Additional Floor Extensions & Load-Bearing Upgrades'
  },
  {
    id: 'remodeling-extensions',
    num: '06',
    tag: 'Civil Upgrades',
    title: 'Building Extensions, Compound Walls & Elevation',
    description:
      'Seamless additional floor construction, structural modifications, external façade plastering, parapet upgrades, and rainwater drainage civil works.',
    deliverables: ['Dowel Rebar Chemical Anchoring', 'AAC Block / Brick Masonry', 'Waterproof External Plastering', 'Stormwater & Apron Paving'],
    standards: 'Zero-Cold-Joint Bonding Methodology',
    applicationArea: 'Existing Residences, Institutions & Commercial Yards'
  }
];

export const CONSTRUCTION_SPEC_TABS: ConstructionSpecTab[] = [
  {
    id: 'turnkey',
    label: 'New Turnkey Build',
    headline: 'Monolithic RCC Construction with Built-In Waterproofing',
    summary:
      'Unlike ordinary contractors who treat waterproofing as an afterthought, Cornerstone integrates crystalline admixtures, construction joint waterstops, and polymer curing from day one.',
    specs: [
      { label: 'Concrete Grade', value: 'M20 / M25 / M30 Ready-Mix or Site-Batch' },
      { label: 'Reinforcement Steel', value: 'Fe550D Corrosion-Resistant TMT Bars' },
      { label: 'Integral Admixture', value: 'Dr. Fixit LW+ / Fosroc Conplast WL in all RCC' },
      { label: 'Masonry & Plaster', value: 'Red Clay / AAC Blocks with Polymer Mortar' }
    ],
    qualityChecks: [
      'Concrete slump & 7/28-day cube compressive strength tests',
      'Bar-bending schedule (BBS) & cover-block verification before every pour',
      '14-day ponding curing on slabs and waterproof screed slope check'
    ]
  },
  {
    id: 'rehab',
    label: 'Concrete Rehabilitation',
    headline: 'Stop Rebar Corrosion & Rebuild Spalled Structural Concrete',
    summary:
      'When water reaches embedded steel, rust expands up to 6x in volume and cracks concrete from inside. Our rehabilitation restores full structural integrity.',
    specs: [
      { label: 'Rebar Passivation', value: 'Fosroc Nitozinc / Zinc-Rich Epoxy Primer' },
      { label: 'Bonding Agent', value: 'Nitobond EP / SBR Polymer Bonding Coat' },
      { label: 'Structural Mortar', value: 'Renderoc S2 / High-Build Micro-Concrete' },
      { label: 'Protective Barrier', value: 'Anti-Carbonation Elastomeric Top Shield' }
    ],
    qualityChecks: [
      'Mechanical chipping to sound concrete and full rust scale removal',
      'Proper shuttering & pourable micro-concrete compaction for columns/beams',
      'Anti-carbonation coating to prevent future CO2 and moisture ingress'
    ]
  },
  {
    id: 'industrial',
    label: 'Industrial Civil Works',
    headline: 'High-Load Slabs, Retaining Structures & Chemical Floors',
    summary:
      'Engineered for heavy machinery, warehouse racking, and chemical resistance across industrial estates and logistics hubs.',
    specs: [
      { label: 'Slab System', value: 'Fiber-Reinforced Tremix Concrete Floor' },
      { label: 'Floor Topping', value: '2mm–3mm Self-Leveling Epoxy / PU Screed' },
      { label: 'Joint Sealant', value: 'Fosroc Nitoseal PU40 Elastomeric Mastic' },
      { label: 'Grouting', value: 'Conbextra GP2 Non-Shrink Machinery Grout' }
    ],
    qualityChecks: [
      'Laser line-level flatness tolerance across bay pours',
      'Non-shrink precision base-plate grouting for heavy equipment',
      'Pull-off adhesion and abrasion verification on coated floors'
    ]
  },
  {
    id: 'retrofitting',
    label: 'Structural Retrofitting',
    headline: 'Strengthen Existing Buildings for Higher Loads & Safety',
    summary:
      'Planning an additional floor or noticing structural deflection? We strengthen columns, beams, and shear walls with chemical anchoring and jacketing.',
    specs: [
      { label: 'Crack Injection', value: 'Low-Viscosity 2-Part Epoxy Resin Grout' },
      { label: 'Rebar Anchoring', value: 'Hilti / Fosroc Chemical Anchor Studs' },
      { label: 'Jacketing Material', value: 'Free-Flow Non-Shrink Micro-Concrete' },
      { label: 'Shear Bonding', value: 'Epoxy Old-to-New Concrete Bonding Coat' }
    ],
    qualityChecks: [
      'Controlled propping & load transfer before chipping cover concrete',
      'Full port-to-port pressure verification during epoxy crack grouting',
      'Post-cure structural alignment & surface finish inspection'
    ]
  }
];

export const CONSTRUCTION_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Survey & Structural Audit',
    description: 'Topography, soil/structural condition assessment, and drawing coordination.',
    deliverable: 'Site Feasibility & BOQ Estimate'
  },
  {
    step: '02',
    title: 'Foundation & Substructure',
    description: 'Excavation, PCC, footing reinforcement, plinth beams, and anti-damp substructure protection.',
    deliverable: 'Certified Substructure Stage'
  },
  {
    step: '03',
    title: 'RCC Superstructure',
    description: 'Columns, beams, and slabs cast with integral waterproofing admixtures and cover-block QA.',
    deliverable: 'Cured Monolithic RCC Frame'
  },
  {
    step: '04',
    title: 'Masonry, MEP & Plastering',
    description: 'Plumb brickwork/AAC blocks, concealed electrical & plumbing lines, and polymer-fortified plaster.',
    deliverable: 'Pressure-Tested Shell'
  },
  {
    step: '05',
    title: 'Waterproofing & Industrial Finishes',
    description: 'Terrace, wet-zone, and external envelope shielding plus heavy-duty screeds or coatings.',
    deliverable: 'Leak-Tested Envelope'
  },
  {
    step: '06',
    title: 'QA Testing & Handover',
    description: 'Final structural walkthrough, cube/ponding test reports, and warranty documentation.',
    deliverable: 'As-Built Completion Dossier'
  }
];

export const CONSTRUCTION_PROJECTS: ConstructionProject[] = [
  {
    id: 'const-1',
    title: 'G+2 Turnkey Commercial & Office Building',
    category: 'Turnkey Build',
    location: 'Ring Road, Guntur',
    areaSqFt: 6800,
    systemUsed: 'M25 RCC Frame + Integral Conplast WL + Terrace Elastomeric Shield',
    outcome: 'Delivered complete civil structure and envelope ahead of 10-month schedule.',
    status: 'Completed'
  },
  {
    id: 'const-2',
    title: 'Warehouse Tremix Concrete & Epoxy Floor System',
    category: 'Industrial',
    location: 'Autonagar Phase II, Guntur',
    areaSqFt: 18500,
    systemUsed: 'Vacuum Dewatered Concrete + Conbextra Grout + 2mm Epoxy Top Coat',
    outcome: 'Achieved dust-free, forklift-ready high-load flooring with sealed expansion joints.',
    status: 'Completed'
  },
  {
    id: 'const-3',
    title: 'Institutional Campus Beam & Column Rehabilitation',
    category: 'Concrete Repair',
    location: 'Nallapadu Road, Guntur',
    areaSqFt: 4500,
    systemUsed: 'Fosroc Nitozinc Rebar Primer + Renderoc S2 Micro-Concrete',
    outcome: 'Arrested severe rebar spalling across 3 blocks and extended structural service life.',
    status: 'Completed'
  },
  {
    id: 'const-4',
    title: 'Residential Complex Column Jacketing & Additional Floor',
    category: 'Retrofitting',
    location: 'Arundelpet, Guntur',
    areaSqFt: 3200,
    systemUsed: 'Chemical Rebar Anchoring + Epoxy Bonding + Micro-Concrete Jacketing',
    outcome: 'Safely enabled vertical extension of a 14-year-old residential structure.',
    status: 'Completed'
  }
];

export const CONSTRUCTION_FAQS: DivisionFAQ[] = [
  {
    id: 'const-faq-1',
    question: 'Do you undertake both new turnkey building construction and structural repair?',
    answer:
      'Yes. We execute complete new residential, commercial, and industrial civil works as well as specialized structural rehabilitation, micro-concreting, and retrofitting for older buildings.'
  },
  {
    id: 'const-faq-2',
    question: 'How does Cornerstone prevent leakage in newly constructed buildings?',
    answer:
      'We incorporate integral waterproofing admixtures in concrete and plaster, install waterstops at cold joints, and apply specialized sunken-slab and terrace membranes during construction—preventing seepage before it starts.'
  },
  {
    id: 'const-faq-3',
    question: 'Can severely cracked or spalled RCC columns and beams be repaired safely?',
    answer:
      'Yes. After inspecting structural load and rebar section loss, we remove loose concrete, treat exposed steel with zinc-rich anti-corrosion primer, and rebuild the section using high-strength polymer micro-concrete.'
  },
  {
    id: 'const-faq-4',
    question: 'Do you provide itemized BOQ (Bill of Quantities) estimates before starting?',
    answer:
      'Yes. Following a site visit and drawing review, we provide a transparent, stage-wise BOQ specifying steel grades, concrete mix, chemical brands, and milestone schedules.'
  }
];
