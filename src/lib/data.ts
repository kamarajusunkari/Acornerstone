import { ServiceItem, BrandProduct, DiagnosticProblem, ProcessStep, ProjectItem, FAQItem } from './types';

export const COMPANY_INFO = {
  name: 'Cornerstone Constructions & Solutions',
  shortName: 'Cornerstone',
  tagline: 'Build. Protect. Enhance.',
  subtagline: 'Waterproofing Today. Safety Tomorrow.',
  description: 'Complete Waterproofing & Construction Chemical Solutions for residential, commercial, and industrial projects.',
  fullAbout: 'At Cornerstone Constructions & Solutions, we provide reliable waterproofing, construction chemical solutions, repair, restoration, and protective treatment services. From roofs and terraces to bathrooms, basements, foundations, and concrete structures, our solutions are engineered to protect your property from water damage, deterioration, and costly repairs.',
  location: 'Guntur, Andhra Pradesh',
  phone: '+91 98480 12345',
  phoneDisplay: '+91 98480 12345',
  email: 'contact@cornerstoneconstructions.in',
  whatsapp: '+919848012345',
  workingHours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
  establishedYear: 2012,
  completedProjects: '1,200+',
  leakFreeGuarantee: '100%',
  satisfactionRate: '99.4%'
};

export const CORE_VALUES = [
  {
    title: 'Quality Products',
    description: 'We work with trusted construction chemical and waterproofing products suitable for different applications.',
    icon: 'ShieldCheck',
    badge: 'Certified'
  },
  {
    title: 'Professional Application',
    description: 'Our trained application team follows appropriate preparation and application methods for better performance.',
    icon: 'HardHat',
    badge: 'Trained Team'
  },
  {
    title: 'Technical Guidance',
    description: 'We help identify the right solution based on the source of leakage, surface condition, and project requirements.',
    icon: 'Compass',
    badge: 'Expert Audits'
  },
  {
    title: 'Long-Term Protection',
    description: 'Our objective is not just to cover the problem, but to provide solutions that help protect the structure over time.',
    icon: 'Clock',
    badge: 'Guaranteed'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'roof-waterproofing',
    num: '01',
    title: 'Roof Waterproofing',
    subtitle: 'High-Performance Rainwater & Crack Defense',
    description: 'Protect your roof from rainwater penetration, dampness, cracks, and leakage with professionally applied waterproofing systems.',
    suitableFor: [
      'Residential roofs',
      'Commercial buildings',
      'RCC roofs',
      'Industrial structures',
      'New and existing buildings'
    ],
    tag: 'Roof & Slab Protection',
    iconName: 'Home'
  },
  {
    id: 'terrace-waterproofing',
    num: '02',
    title: 'Terrace Waterproofing',
    subtitle: 'Thermal & UV Weatherproof Barrier',
    description: 'Terraces are constantly exposed to sunlight, rain, and temperature changes. Our terrace waterproofing solutions help minimize water penetration and protect the underlying structure.',
    solutions: [
      'Terrace waterproofing',
      'Crack treatment',
      'Protective coatings',
      'Joint treatment',
      'Surface preparation'
    ],
    tag: 'Extreme Weather Defense',
    iconName: 'Sun'
  },
  {
    id: 'bathroom-waterproofing',
    num: '03',
    title: 'Bathroom & Toilet Waterproofing',
    subtitle: 'Wet Area & Plumbing Zone Seepage Prevention',
    description: 'Prevent seepage and leakage from bathrooms and toilets before they damage walls, ceilings, and adjacent spaces.',
    applications: [
      'Bathrooms',
      'Toilets',
      'Shower areas',
      'Wet areas',
      'Plumbing zones'
    ],
    tag: 'Interior Wet Areas',
    iconName: 'Droplets'
  },
  {
    id: 'basement-waterproofing',
    num: '04',
    title: 'Basement Waterproofing',
    subtitle: 'Hydrostatic Pressure & Groundwater Seepage Defense',
    description: 'Basements are highly vulnerable to groundwater and water seepage. We provide waterproofing solutions designed to protect basement walls, floors, and structural areas.',
    applications: [
      'Basement walls',
      'Basement floors',
      'Underground structures',
      'Retaining walls',
      'Water seepage treatment'
    ],
    tag: 'Substructure & Retaining',
    iconName: 'Layers'
  },
  {
    id: 'construction-chemicals',
    num: '05',
    title: 'Construction Chemical Solutions',
    subtitle: 'Advanced Polymeric & Bonding Additives',
    description: 'We provide construction chemical products and solutions for a wide range of building applications.',
    productApplications: [
      'Waterproofing',
      'Concrete repair',
      'Bonding',
      'Grouting',
      'Crack treatment',
      'Protective coatings',
      'Construction and repair applications'
    ],
    tag: 'Chemical Technology',
    iconName: 'Beaker'
  },
  {
    id: 'concrete-repair',
    num: '06',
    title: 'Concrete Repair & Rehabilitation',
    subtitle: 'Structural Restoration & Spalling Remediation',
    description: 'Damaged concrete can affect both the appearance and durability of a structure.',
    repairFocus: [
      'Concrete cracks',
      'Spalling',
      'Surface deterioration',
      'Damaged concrete',
      'Structural repair requirements',
      'Restoration work'
    ],
    tag: 'Structural Rehab',
    iconName: 'Wrench'
  },
  {
    id: 'crack-repair',
    num: '07',
    title: 'Crack Repair & Leakage Treatment',
    subtitle: 'Root-Cause Seepage & Expansion Joint Sealing',
    description: 'Every leakage problem has a different source. We inspect the affected area and recommend an appropriate treatment based on the surface and cause of the leakage.',
    solutions: [
      'Wall cracks',
      'Roof cracks',
      'Terrace cracks',
      'Expansion joints',
      'Seepage',
      'Dampness',
      'Water leakage'
    ],
    tag: 'Precision Injection',
    iconName: 'Activity'
  },
  {
    id: 'protective-coatings',
    num: '08',
    title: 'Protective Coatings',
    subtitle: 'Environmental & Chemical Exposure Shields',
    description: 'Protective coatings can help improve resistance against water, moisture, weathering, and environmental exposure.',
    applications: [
      'Concrete surfaces',
      'Roofs',
      'Terraces',
      'Wet areas',
      'External surfaces',
      'Industrial applications'
    ],
    tag: 'Surface Armor',
    iconName: 'Shield'
  }
];

export const PRODUCTS_DATA: BrandProduct[] = [
  {
    name: 'Dr. Fixit',
    tagline: 'The Waterproofing Pioneer',
    description: 'Waterproofing and construction solutions for residential and commercial applications.',
    badge: 'Authorized Solutions',
    color: '#B83A20',
    applications: [
      'Roof waterproofing',
      'Terrace waterproofing',
      'Bathroom waterproofing',
      'Concrete protection',
      'Repair solutions'
    ],
    popularSystems: ['Raincoat Neo', 'Pidifin 2K', 'Sureseal Polyurethane', 'CrackX Shrinkfree']
  },
  {
    name: 'Fosroc',
    tagline: 'Constructive Solutions Globally',
    description: 'Professional construction chemical solutions for concrete repair, waterproofing, grouting, protection, and construction applications.',
    badge: 'Heavy Industrial & Commercial',
    color: '#0F1012',
    applications: [
      'Repair mortars',
      'Waterproofing',
      'Concrete protection',
      'Grouts',
      'Bonding solutions',
      'Structural repair products'
    ],
    solutions: [
      'Repair mortars',
      'Waterproofing',
      'Concrete protection',
      'Grouts',
      'Bonding solutions',
      'Structural repair products'
    ],
    popularSystems: ['Brushbond FX', 'Renderoc S2', 'Conbextra GP', 'Nitoproof 600']
  },
  {
    name: 'MYK Arment',
    tagline: 'Advanced Building Chemistry',
    description: 'Construction chemical solutions for waterproofing, repairs, protective coatings, tile and stone applications, and other construction requirements.',
    badge: 'Specialist Formulations',
    color: '#B83A20',
    applications: [
      'Waterproofing systems',
      'Flexible coatings',
      'Tile & stone fixing',
      'Repair solutions',
      'Construction chemicals'
    ],
    popularSystems: ['AquArm Coat 2C', 'ArmGrout HSR', 'Latex SBR 45', 'TileFix Superior']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Site Inspection',
    description: 'We understand the property, surface condition, leakage points, and existing problems.',
    keyDeliverable: 'Moisture Mapping & Thermal Visual Survey'
  },
  {
    step: '02',
    title: 'Problem Identification',
    description: 'Our team evaluates the possible source of seepage, leakage, cracks, dampness, or surface deterioration.',
    keyDeliverable: 'Root Cause & Hydrostatic Pressure Audit'
  },
  {
    step: '03',
    title: 'Solution Recommendation',
    description: 'We recommend a suitable waterproofing, repair, or construction chemical solution based on the project requirements.',
    keyDeliverable: 'Tailored System Specification & Cost Breakdown'
  },
  {
    step: '04',
    title: 'Surface Preparation',
    description: 'Proper surface preparation is carried out before application to improve the performance of the treatment.',
    keyDeliverable: 'Pressure Jetting, Crack V-Grooving & Priming'
  },
  {
    step: '05',
    title: 'Professional Application',
    description: 'The selected system is applied according to the required application method and product specifications.',
    keyDeliverable: 'Multi-Coat Membrane & Reinforcement Mesh'
  },
  {
    step: '06',
    title: 'Quality Check',
    description: 'The completed work is inspected to ensure the application has been carried out properly.',
    keyDeliverable: '72-Hour Ponding & Dry Film Thickness Test'
  },
  {
    step: '07',
    title: 'Project Support',
    description: 'We provide guidance and support for maintaining the treated area and addressing future requirements.',
    keyDeliverable: 'Written Warranty & Periodic Inspection Log'
  }
];

export const APPLICATION_AREAS = [
  {
    category: 'Residential Buildings',
    scope: 'Apartments, villas, independent houses, bathrooms, terraces, roofs, and foundations.',
    highlight: 'Zero Disruptive Application',
    icon: 'Home'
  },
  {
    category: 'Commercial Buildings',
    scope: 'Offices, retail spaces, hotels, restaurants, warehouses, and commercial complexes.',
    highlight: 'High Traffic & Heavy Exposure',
    icon: 'Building2'
  },
  {
    category: 'Industrial Projects',
    scope: 'Industrial buildings, concrete structures, utility areas, and infrastructure applications.',
    highlight: 'Chemical & Thermal Resistance',
    icon: 'Factory'
  },
  {
    category: 'New Construction',
    scope: 'Waterproofing and construction chemical solutions during the construction stage.',
    highlight: 'Integral Integral Crystalline & Membranes',
    icon: 'Construction'
  },
  {
    category: 'Existing Buildings',
    scope: 'Repair, rehabilitation, leakage treatment, and protective solutions for older structures.',
    highlight: 'Non-Destructive Restoration',
    icon: 'RefreshCw'
  }
];

export const DIAGNOSTIC_PROBLEMS: DiagnosticProblem[] = [
  {
    id: 'terrace-leakage',
    title: 'Water leakage from terrace',
    shortDesc: 'Ponding water penetrating terrace slab and staining ceilings below.',
    severity: 'Critical',
    commonCauses: ['Failed old membrane', 'Hairline thermal expansion cracks', 'Clogged rainwater drain joints'],
    impactRisk: 'Corrosion of internal slab reinforcement steel leading to spalling and ceiling collapse.',
    recommendedSystem: 'High-Elasticity Acrylic Polymer or Polyurethane Liquid Membrane with Fiber Mesh.',
    chemicalBrands: ['Dr. Fixit Newcoat Ezee', 'Fosroc Brushbond FX', 'MYK Arment AquArm Coat 2C'],
    actionSteps: ['Clean and dry terrace', 'V-groove and seal cracks with polymer mastic', 'Apply 2-3 coats of elastomeric barrier'],
    applicationArea: 'Terraces & Flat Roofs'
  },
  {
    id: 'roof-seepage',
    title: 'Roof seepage',
    shortDesc: 'Water permeation through slopes, parapet joints, and rainwater gutters.',
    severity: 'High',
    commonCauses: ['Parapet wall junction gaps', 'Micro-porosity in RCC', 'Inadequate rainwater runoff slope'],
    impactRisk: 'Dampness spread to upper floor walls, mold growth, and weakened plaster.',
    recommendedSystem: 'Fibre-Reinforced UV-Resistant Roof Waterproof Coating + Parapet Coving.',
    chemicalBrands: ['Dr. Fixit Raincoat Neo', 'Fosroc Nitoproof 600', 'MYK Arment TopCoat'],
    actionSteps: ['Build cementitious angle fillet covings', 'Apply penetrating primer', 'Apply UV reflective waterproofing membrane'],
    applicationArea: 'Sloped & RCC Roofs'
  },
  {
    id: 'bathroom-leakage',
    title: 'Bathroom leakage',
    shortDesc: 'Water trickling down bathroom slab to lower apartment ceilings.',
    severity: 'Critical',
    commonCauses: ['Plumbing line joint leaks', 'Failed sunken slab waterproofing', 'Deteriorated tile grout'],
    impactRisk: 'Damage to false ceilings, electrical shorts, and neighbor disputes in apartments.',
    recommendedSystem: 'Two-Component Flexible Cementitious Membrane + Epoxy Grouting & Pipe Collar Seal.',
    chemicalBrands: ['Dr. Fixit Pidifin 2K', 'Fosroc Brushbond', 'MYK Arment AquArm 2K'],
    actionSteps: ['Pressure test plumbing', 'Seal pipe penetrations with polymer collars', 'Coat sunken slab with 2-layer elastomeric slurry'],
    applicationArea: 'Bathrooms & Wet Areas'
  },
  {
    id: 'damp-walls',
    title: 'Damp walls',
    shortDesc: 'Moisture rising from ground or capillary action creating white efflorescence and moisture patches.',
    severity: 'Moderate',
    commonCauses: ['Absence of DPC (Damp Proof Course)', 'Rainwater splashing', 'High soil moisture near foundation'],
    impactRisk: 'Chalking of paint, peeling wallpaper, respiratory risks from mold spores.',
    recommendedSystem: 'Hydrophobic Damp-Proof Injection Barrier + Salt-Resistant Polymer Plaster.',
    chemicalBrands: ['Dr. Fixit Dampguard', 'Fosroc Renderoc', 'MYK Arment HydroShield'],
    actionSteps: ['Scrape affected plaster to bare brick/block', 'Apply crystalline slurry', 'Replaster with polymer modified mortar'],
    applicationArea: 'Internal & External Walls'
  },
  {
    id: 'basement-seepage',
    title: 'Basement seepage',
    shortDesc: 'Groundwater pushing through retaining walls and floor construction joints under pressure.',
    severity: 'Critical',
    commonCauses: ['High water table', 'Construction joint failure', 'Untreated retaining wall exterior'],
    impactRisk: 'Flooding of basement car parks, structural foundation destabilization, equipment rust.',
    recommendedSystem: 'Crystalline Waterproofing System + PU Injection Grouting for Active Gushers.',
    chemicalBrands: ['Fosroc Renderoc S2', 'Dr. Fixit PU Foam Grout', 'MYK Arment ArmGrout PU'],
    actionSteps: ['Drill and inject expanding PU resin to stop running water', 'Apply deep crystalline penetrating matrix'],
    applicationArea: 'Basements & Underground Slabs'
  },
  {
    id: 'concrete-cracks',
    title: 'Concrete cracks',
    shortDesc: 'Structural and non-structural cracks exceeding 0.3mm across beams, columns, and slabs.',
    severity: 'High',
    commonCauses: ['Concrete shrinkage', 'Structural settling', 'Thermal contraction stresses'],
    impactRisk: 'Moisture ingress accelerating carbonation and concrete spalling.',
    recommendedSystem: 'Low Viscosity Epoxy Resin Injection or Polymer-Modified Repair Mortar.',
    chemicalBrands: ['Fosroc Conbextra EP', 'Dr. Fixit Epoxy Injection Grout', 'MYK Arment EpoxGrout'],
    actionSteps: ['Install injection ports along crack line', 'Seal surface with epoxy paste', 'Inject high-strength epoxy under pressure'],
    applicationArea: 'Beams, Slabs & Columns'
  },
  {
    id: 'ceiling-dampness',
    title: 'Ceiling dampness',
    shortDesc: 'Brown circular water marks, dripping drops, and peeling ceiling plaster.',
    severity: 'High',
    commonCauses: ['Overhead bathroom leak', 'Terrace accumulation', 'Chilled water pipe condensation'],
    impactRisk: 'Ceiling plaster delamination risking occupant safety and electrical hazards.',
    recommendedSystem: 'Negative-Side Hydrophilic Coating + Source Elimination.',
    chemicalBrands: ['Dr. Fixit Sureseal', 'Fosroc Brushbond FLX', 'MYK Arment CeraCoat'],
    actionSteps: ['Audit upstairs water source', 'Apply penetrating barrier to arrest internal moisture'],
    applicationArea: 'Ceilings & Soffits'
  },
  {
    id: 'terrace-cracks',
    title: 'Terrace cracks',
    shortDesc: 'Spiderweb or linear thermal cracks on screed concrete.',
    severity: 'Moderate',
    commonCauses: ['Temperature swings between hot day and cool night', 'Missing expansion joints'],
    impactRisk: 'Direct conduit for torrential rainwater straight into RCC slab.',
    recommendedSystem: 'Elastomeric Polyurethane Sealant + Reinforcement Geotextile Fabric.',
    chemicalBrands: ['Dr. Fixit CrackX Paste', 'Fosroc Nitoseal PU40', 'MYK Arment JointSeal'],
    actionSteps: ['V-cut cracks 6mm x 6mm', 'Prime grooves', 'Fill with UV-stable elastomeric sealant'],
    applicationArea: 'Terraces'
  },
  {
    id: 'water-penetration',
    title: 'Water penetration',
    shortDesc: 'Wind-driven rainwater soaking through exterior masonry.',
    severity: 'Moderate',
    commonCauses: ['Porous external plaster', 'Micro-fissures in paint', 'Unsealed window frame perimeter'],
    impactRisk: 'Internal dampness, paint peeling, degradation of electrical conduit insulation.',
    recommendedSystem: 'Silicone/Silane Water Repellent Impregnation or Elastomeric Exterior Shield.',
    chemicalBrands: ['Dr. Fixit Raincoat Neo', 'Fosroc Dekguard', 'MYK Arment HydroGuard'],
    actionSteps: ['Pressure wash exterior', 'Seal window perimeter joints', 'Apply 2 coats of elastomeric waterproof coating'],
    applicationArea: 'External Façade'
  },
  {
    id: 'paint-peeling',
    title: 'Paint peeling due to moisture',
    shortDesc: 'Blistering, flaking, and bubbling of internal/external paint surfaces.',
    severity: 'Moderate',
    commonCauses: ['Moisture trapped behind paint film', 'Efflorescence salt pushing paint off'],
    impactRisk: 'Unsightly appearance, continuous powdery residue, surface degradation.',
    recommendedSystem: 'Anti-Efflorescence Primer + Breathable Damp-Resistant Polymer Coating.',
    chemicalBrands: ['Dr. Fixit Dampguard Classic', 'Fosroc Nitocote', 'MYK Arment Latex SBR'],
    actionSteps: ['Scrape loose paint and salt deposits', 'Neutralize salts', 'Apply breathable moisture barrier'],
    applicationArea: 'Walls & Façades'
  },
  {
    id: 'concrete-deterioration',
    title: 'Concrete deterioration',
    shortDesc: 'Spalling concrete with exposed rusting rebar and crumbling aggregate.',
    severity: 'Critical',
    commonCauses: ['Chloride attack', 'Carbonation', 'Longstanding water infiltration'],
    impactRisk: 'Severe reduction in building structural load-bearing capacity.',
    recommendedSystem: 'Anti-Corrosion Rebar Primer + High-Build Structural Repair Mortar.',
    chemicalBrands: ['Fosroc Renderoc S2 / Nitozinc Primer', 'Dr. Fixit Rust Guard', 'MYK Arment ArmMortar'],
    actionSteps: ['Chip deteriorated concrete', 'De-rust and prime steel rebar', 'Re-build section with micro-concrete'],
    applicationArea: 'Structural Elements'
  },
  {
    id: 'joint-leakage',
    title: 'Joint leakage',
    shortDesc: 'Seepage through building expansion joints, construction joints, or pipe sleeves.',
    severity: 'High',
    commonCauses: ['Degraded joint backing', 'Thermal movement exceeding joint capacity', 'Improper waterstop placement'],
    impactRisk: 'Continuous leakage along entire structural joint lines.',
    recommendedSystem: 'Hypalon Combiflex Joint Bandage System or High-Movement Polyurethane Sealants.',
    chemicalBrands: ['Fosroc Nitoseal PU / Supercast Waterstops', 'Dr. Fixit GapSeal', 'MYK Arment FlexJoint'],
    actionSteps: ['Clean joint recess', 'Install closed-cell backing rod', 'Apply high-performance elastomeric sealant system'],
    applicationArea: 'Expansion & Construction Joints'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Luxury Residential Villa Terrace & Rooftop Defense',
    category: 'Residential',
    location: 'Amaravati Road, Guntur',
    areaSqFt: 3800,
    systemUsed: 'Dr. Fixit Newcoat Ezee + Fiber Reinforcement',
    problemSolved: 'Repaired 8-year old severe terrace cracking and eliminated bedroom ceiling seepage.',
    status: 'Completed (10-Year Warranty)'
  },
  {
    id: 'proj-2',
    title: 'Commercial Plaza Multi-Tier Basement Waterproofing',
    category: 'Commercial',
    location: 'Lakshmipuram Commercial Hub, Guntur',
    areaSqFt: 14500,
    systemUsed: 'Fosroc Brushbond FX + PU Injection Grouting',
    problemSolved: 'Arrested high groundwater hydrostatic pressure in Double Basement car parking.',
    status: 'Completed'
  },
  {
    id: 'proj-3',
    title: 'Hospital Complex Bathroom & Wet Zone Rehabilitation',
    category: 'Bathroom',
    location: 'Collectorate Junction, Guntur',
    areaSqFt: 6200,
    systemUsed: 'MYK Arment AquArm Coat 2C + Epoxy Grouting',
    problemSolved: 'Executed zero-disruption waterproofing across 48 patient washrooms.',
    status: 'Completed'
  },
  {
    id: 'proj-4',
    title: 'RCC Water Tank & Retaining Wall Protection',
    category: 'Industrial',
    location: 'Autonagar Industrial Zone, Guntur',
    areaSqFt: 8500,
    systemUsed: 'Food-Grade Potable Water Coating & Crystalline Slurry',
    problemSolved: 'Sealed heavy micro-cracking and water loss in 250,000 Liter industrial storage tank.',
    status: 'Completed'
  },
  {
    id: 'proj-5',
    title: 'Institutional Campus Structural Concrete Rehabilitation',
    category: 'Concrete Repair',
    location: 'Nallapadu Road, Guntur',
    areaSqFt: 4100,
    systemUsed: 'Fosroc Renderoc S2 & Nitozinc Rebar Protection',
    problemSolved: 'Restored spalling balcony beams and corroded reinforcement across 3 blocks.',
    status: 'Completed'
  },
  {
    id: 'proj-6',
    title: 'High-Rise Apartment Façade Protective Shield',
    category: 'Protective Coatings',
    location: 'Pattabhipuram, Guntur',
    areaSqFt: 22000,
    systemUsed: 'Elastomeric Raincoat Shield + Silane Impregnation',
    problemSolved: 'Overcame wind-driven monsoon seepage across 10-storey external wall facade.',
    status: 'Completed'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What waterproofing services do you provide?',
    answer: 'We provide roof, terrace, bathroom, basement, and other waterproofing solutions along with leakage treatment, crack repair, protective coatings, and construction chemical solutions for residential, commercial, and industrial structures.'
  },
  {
    id: 'faq-2',
    category: 'Waterproofing',
    question: 'Do you provide waterproofing for existing buildings?',
    answer: 'Yes. We provide tailored solutions for both new construction projects and existing buildings requiring leakage treatment, concrete repair, structural rehabilitation, or protective waterproofing.'
  },
  {
    id: 'faq-3',
    category: 'Execution',
    question: 'How do I know which waterproofing solution I need?',
    answer: 'The appropriate solution depends on the location, surface condition, source of leakage, hydrostatic pressure, existing treatment, and project requirements. A site inspection and moisture audit by our technical team can help determine the exact suitable system.'
  },
  {
    id: 'faq-4',
    category: 'Chemicals',
    question: 'Do you provide construction chemicals?',
    answer: 'Yes. We provide industry-standard construction chemical solutions for waterproofing, concrete repair, structural protection, grouting, bonding, and related applications from top brands like Dr. Fixit, Fosroc, and MYK Arment.'
  },
  {
    id: 'faq-5',
    category: 'Execution',
    question: 'Do you provide professional application services?',
    answer: 'Yes. Along with product solutions, we provide certified professional application, strict quality control inspections, and ongoing technical support based on your project requirements.'
  },
  {
    id: 'faq-6',
    category: 'Waterproofing',
    question: 'Can you help with recurring leakage problems?',
    answer: 'Yes. Recurring leakage often occurs when previous treatments only concealed surface symptoms. We assess the affected area from root cause, inspect expansion joints, and apply high-elasticity chemical systems to ensure permanent long-term protection.'
  },
  {
    id: 'faq-7',
    category: 'General',
    question: 'Do you work on residential and commercial projects?',
    answer: 'Yes. Our solutions are engineered for residential homes, apartment complexes, commercial towers, institutional facilities, and industrial manufacturing plants.'
  }
];
