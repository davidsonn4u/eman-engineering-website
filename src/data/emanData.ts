export const COMPANY_INFO = {
  name: 'EMAN ENGINEERING & CONSTRUCTION COMPANY LTD',
  shortName: 'EMAN Engineering',
  rcNumber: 'RC1324736',
  incorporatedDate: 'March 24, 2016',
  phone: '+2348122229819',
  phoneDisplay: '+2348122229819',
  email: 'info@eman-engineering.com',
  address: '10, Ogor, Igwetakpere Interlock Street, Off Eclat Hotel, Ughelli, Delta State, Nigeria',
  addressWithNumber:
    'Number 10, Ogor, Igwetakpere Interlock Street, Off Eclat Hotel, Ughelli, Delta State, Nigeria',
  hqNote: 'Headquartered in Warri & Ughelli, Delta State, in the Niger Delta region of Nigeria',
  coordinates: { lat: 5.4952, lng: 6.0042 },
  safetyStatement:
    'Driven by a culture that entrenches Safety as its utmost priority, EMAN Engineering and her partners have to date achieved over 6,273,740 Lost Time injury (LTI) free man hours, with zero fatality, and all zero record on its lagging indicators with 100% compliance with legal requirement.',
  socials: [
    { name: 'Facebook', href: 'https://facebook.com', id: 'facebook' },
    { name: 'X (Twitter)', href: 'https://twitter.com', id: 'twitter' },
    { name: 'LinkedIn', href: 'https://linkedin.com', id: 'linkedin' },
    { name: 'Instagram', href: 'https://instagram.com', id: 'instagram' },
  ],
};

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  image: string;
  summary: string;
  capabilities: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'civil-structural',
    slug: 'civil-and-structural',
    title: 'CIVIL AND STRUCTURAL',
    shortTitle: 'Civil and Structural',
    image: '/eman-assets/service-civil.jpg',
    summary:
      'Complete site preparation, deep pile foundations, industrial concrete structures, drainage networks, and reinforced control room construction.',
    capabilities: [
      'Earthworks and site preparation',
      'Reinforced concrete foundations',
      'Pile foundations (CFA & cased piles)',
      'Roads, drains, and culverts',
      'Interlockings',
      'Truss boring',
      'Reinforced buildings and control rooms',
      'Bondwalls construction',
    ],
  },
  {
    id: 'mechanical-piping',
    slug: 'mechanical-and-piping',
    title: 'MECHANICAL & PIPING',
    shortTitle: 'Mechanical & Piping',
    image: '/eman-assets/service-mechanical.jpg',
    summary:
      'Pipeline welding, structural steel and process piping fabrication, tank erection, firewater systems, and precision hydro & nitrogen testing.',
    capabilities: [
      'Pipeline welding',
      'Fire water systems (GRE & GRP)',
      'Structural Fabrication',
      'Piping Fabrication',
      'Tank fabrication, Erection, and Testing',
      'Hydrotest, nitrogen leak testing, air leak testing, and bolt Flange',
      'Re-Facing and Torquing',
      'Anchor Bolts Fabrication',
      'Hot Dip Galvanisation',
    ],
  },
  {
    id: 'electrical-instrumentation',
    slug: 'electrical-and-instrumentation',
    title: 'ELECTRICAL & INSTRUMENTATION',
    shortTitle: 'Electrical & Instrumentation',
    image: '/eman-assets/service-electrical.jpg',
    summary:
      'High-voltage line installations, substation switchgears, DCS/ICSS integration, field instrument calibration, and Fire & Gas automation systems.',
    capabilities: [
      '400V, 3.3KV, 11KV, 33KV Line Installations',
      'Transformers, switchgears, DCS, ICSS installations',
      'Calibration of field instruments and bench calibration',
      'Hook-up of instrument transmitters, recorders, and Control Valves',
      'Facility safety control systems design and upgrade',
      'Electrical and control panel design and fabrication',
      'Cable pulling, installation, and hook-up',
      'Fire and Gas System and Automation',
    ],
  },
  {
    id: 'operations-maintenance',
    slug: 'operations-and-maintenance',
    title: 'OPERATIONS & MAINTENANCE',
    shortTitle: 'Operations & Maintenance',
    image: '/eman-assets/service-operations.jpg',
    summary:
      'Reliability-centered facility upkeep, preventive and corrective engineering maintenance, and enterprise CMMS/SAP/SCADA asset management setup.',
    capabilities: [
      'Routine Daily Maintenance, Process system and machinery equipment troubleshooting',
      'Reliability Centered Maintenance (RCM)',
      'Predictive, Preventive and Corrective Maintenance',
      'Set Up Maintenance Management System in SAP, CMMS & SCADA',
    ],
  },
  {
    id: 'equipment-leasing',
    slug: 'equipment-leasing-and-logistics',
    title: 'EQUIPMENT LEASING & LOGISTICS',
    shortTitle: 'Equipment Leasing & Logistics',
    image: '/eman-assets/service-leasing.jpg',
    summary:
      'Certified heavy-lift cranes up to 400 tons, earthmoving machinery, concrete batching equipment, welding rigs, and field logistics.',
    capabilities: [
      'Cranes (40, 60, 80, 120T, 150T & 400 Tons)',
      'Telescopic Forklifts',
      'Payloader (5Ton)',
      '5Cubic Concrete Mixers',
      'Man-lift',
      'TIG/ SMAW Welding machine',
      'Air compressor & Excavator',
      'Tippers',
    ],
  },
  {
    id: 'lathe-workshop',
    slug: 'lathe-machine-workshop',
    title: 'LATHE MACHINE WORKSHOP',
    shortTitle: 'Lathe Machine Workshop',
    image: '/eman-assets/service-lathe.jpg',
    summary:
      'In-house precision machining, flange re-facing, custom stud and anchor bolt threading, shaft turning, and mechanical component refurbishment.',
    capabilities: [
      'Precision CNC & conventional lathe turning and boring',
      'Custom anchor bolt, stud, and mechanical bushing fabrication',
      'Flange re-facing and heavy valve component refurbishment',
      'In-house dimensional inspection and QA/QC tolerance testing',
    ],
  },
];

export interface PastProject {
  sno: number;
  name: string;
  location: string;
  client: string;
  executionCompany: string;
  manHours: string;
  completedDate: string;
  category: 'Fire & Gas' | 'Electrical & Power' | 'Civil & Housing' | 'Piping & Mechanical';
}

export const PAST_PROJECTS: PastProject[] = [
  {
    sno: 1,
    name: 'PIPELINE DESIGN TIE-IN FROM NGIC TO GLNG PRMS',
    location: 'OGUN STATE, ABEOKUTA, GNLG GAS PLANT',
    client: 'RESAM NIGERIA LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '1,626',
    completedDate: '26/10/2025',
    category: 'Piping & Mechanical',
  },
  {
    sno: 2,
    name: 'AFIESERE FIRE AND GAS SYSTEM UPGRADE PROJECT',
    location: 'AFIESERE FLOWSTATION, OML',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '425,626',
    completedDate: '26/10/2025',
    category: 'Fire & Gas',
  },
  {
    sno: 3,
    name: 'OLOMORO FIRE AND GAS SYSTEM UPGRADE PROJECT',
    location: 'OLOMORO COMPRESSOR STATION, OML 30',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '445,755',
    completedDate: '17/10/2025',
    category: 'Fire & Gas',
  },
  {
    sno: 4,
    name: 'KOKORI FIRE AND GAS SYSTEM UPGRADE PROJECT',
    location: 'KOKORI COMPRESSOR STATION OML 30',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '333,456',
    completedDate: '17/10/2025',
    category: 'Fire & Gas',
  },
  {
    sno: 5,
    name: 'UZERE FIRE AND GAS SYSTEM UPGRADE PROJECT',
    location: 'UZERE COMPRESSOR STATION OML 30',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '301,495',
    completedDate: '26/10/2025',
    category: 'Fire & Gas',
  },
  {
    sno: 6,
    name: 'WARRI REFINERY TANK GAUGING SYSTEM DESIGN',
    location: 'WARRI REFINERY AND PETROCHEMICAL',
    client: 'CEOTI INTERNATIONAL LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '11,711',
    completedDate: '26/10/2025',
    category: 'Electrical & Power',
  },
  {
    sno: 7,
    name: 'FABRICATION OF SINGLE DISTRIBUTION PANEL-DPJ POWER RESTORATION–DOS/PRJ/2024/00089',
    location: 'RENAISSANCE, SEA EAGLE',
    client: 'DOVEWELL ENGINEERING LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '6,850',
    completedDate: '26/08/2025',
    category: 'Electrical & Power',
  },
  {
    sno: 8,
    name: 'CAMP RELOCATION ACTIVITIES – LIFTING, ELECTRICAL AND INTERNET ACTIVITIES',
    location: 'EDO POWER PLANT',
    client: 'AZURA',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '2,830',
    completedDate: '06/11/2025',
    category: 'Electrical & Power',
  },
  {
    sno: 9,
    name: 'ASSET PERMANENT HOUSING, NLNG TRAIN 7 PROJECT',
    location: '75 APARTMENT PROJECT SITE JV CAMP, BONNY ISLAND',
    client: 'FIRST MARINE AND ENGINEERING LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '1,345',
    completedDate: '01/02/2024',
    category: 'Civil & Housing',
  },
  {
    sno: 10,
    name: 'ASSET PERMANENT HOUSING, NLNG TRAIN 7 PROJECT (PHASE II)',
    location: '75 APARTMENT PROJECT SITE JV CAMP, BONNY ISLAND',
    client: 'FIRST MARINE AND ENGINEERING LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '456',
    completedDate: '01/02/2024',
    category: 'Civil & Housing',
  },
  {
    sno: 11,
    name: 'ERIEMU 11KVA SYNCHRONISATION MODULE INSTALLATION PROJECT FOR OML30 ERIEMU LACT UNIT',
    location: 'ERIEMU FLOWSTATION',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '3,320',
    completedDate: '30/04/2024',
    category: 'Electrical & Power',
  },
  {
    sno: 12,
    name: 'OML30 ERIEMU FS/LACT 11KVA POWER UPGRADE',
    location: 'ERIEMU FLOWSTATION, OML 30',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '13,950',
    completedDate: '07/02/2023',
    category: 'Electrical & Power',
  },
  {
    sno: 13,
    name: 'OML30 OLOMORO FS/LACT 11KVA POWER UPGRADE',
    location: 'OLOMORO FLOWSTATION, OML 30',
    client: 'EDGETECH ENGINEERING LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '13,950',
    completedDate: '07/02/2023',
    category: 'Electrical & Power',
  },
  {
    sno: 14,
    name: 'CONSTRUCTION OF BVS 5, 6, 7, 8, 9, 10, 11, 12 BLOCK VALVE STATIONS AKK PROJECT',
    location: 'NNPCL',
    client: 'ENBRIDGE NIGERIA LIMITED',
    executionCompany: 'ENBRIDGE ENGINEERING',
    manHours: '4,567',
    completedDate: 'TBD',
    category: 'Piping & Mechanical',
  },
  {
    sno: 15,
    name: 'PRE-COMMISSIONING AND COMMISSIONING OF GPAL POWER PLANT',
    location: 'OSISIOMA POWER PLANT',
    client: 'OILSERV LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '8,602',
    completedDate: '31/12/2022',
    category: 'Electrical & Power',
  },
  {
    sno: 16,
    name: 'NLNG TRAIN 7 PROJECT — JV CAMP INFRASTRUCTURE',
    location: '75 APARTMENT PROJECT SITE JV CAMP, BONNY ISLAND',
    client: 'FIRST MARINE AND ENGINEERING LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '1,495',
    completedDate: '01/02/2022',
    category: 'Civil & Housing',
  },
  {
    sno: 17,
    name: 'NLNG TRAIN 7 PROJECT — SITE SERVICES & UTILITIES',
    location: '75 APARTMENT PROJECT SITE JV CAMP, BONNY ISLAND',
    client: 'NORTHRIDGE NIGERIA LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '2,458',
    completedDate: '01/03/2022',
    category: 'Civil & Housing',
  },
  {
    sno: 18,
    name: 'ANOH GAS PLANT PROJECT',
    location: 'ASSA NORTH',
    client: 'NORTHRIDGE NIGERIA LIMITED',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '2,345',
    completedDate: '28/07/2022',
    category: 'Piping & Mechanical',
  },
  {
    sno: 19,
    name: 'CCP/CPF GAS PLANT',
    location: 'OBOTOBO ONSHORE',
    client: 'ALCON NIGERIA LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '8,456',
    completedDate: '28/07/2017',
    category: 'Piping & Mechanical',
  },
  {
    sno: 20,
    name: '8" GAS PIPELINE IN CCP/CPF FROM NORTH BANK TO CCP FLOWSTATION',
    location: 'OBOTOBO ONSHORE',
    client: 'ALCON NIGERIA LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '5,476',
    completedDate: '28/05/2017',
    category: 'Piping & Mechanical',
  },
  {
    sno: 21,
    name: 'OML 30, OLOMORO/OLEH FACILITY ACCESS LIGHTING PROJECT',
    location: 'OLOMORO FLOWSTATION',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '4,325',
    completedDate: '29/06/2026',
    category: 'Electrical & Power',
  },
  {
    sno: 22,
    name: 'AZURA WAREHOUSE EXTENDED PLATFORM (MEZZANINE FLOOR)',
    location: 'AZURA-EDO POWER PLANT EDO STATE',
    client: 'AZURA',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '5,657',
    completedDate: '29/06/2026',
    category: 'Civil & Housing',
  },
  {
    sno: 23,
    name: 'OML 30, UPS FACILITY ACCESS LIGHTING PROJECT',
    location: 'OLOMORO FLOWSTATION, OML 30',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '4,225',
    completedDate: '29/06/2026',
    category: 'Electrical & Power',
  },
  {
    sno: 24,
    name: 'OLOMORO FLARE DRAINAGE MAINTENANCE',
    location: 'OLOMORO FLOWSTATION',
    client: 'HERITAGE ENERGY OPERATIONAL SERVICES LTD',
    executionCompany: 'EMAN ENGINEERING',
    manHours: '3,456',
    completedDate: '29/06/2026',
    category: 'Civil & Housing',
  },
];

export interface ProjectGalleryPhoto {
  id: number;
  src: string;
  title: string;
  category: string;
}

export const PROJECT_GALLERY: ProjectGalleryPhoto[] = [
  { id: 1, src: '/eman-assets/proj-1.jpg', title: 'OML 30 Flowstation Piping & Structural Installation', category: 'Mechanical & Piping' },
  { id: 2, src: '/eman-assets/proj-2.jpg', title: 'Industrial Control & Switchgear Panel Assembly', category: 'Electrical & Instrumentation' },
  { id: 3, src: '/eman-assets/proj-3.jpg', title: 'Fire and Gas System Field Upgrade Works', category: 'Fire & Gas' },
  { id: 4, src: '/eman-assets/proj-4.jpg', title: 'Pipeline Fabrication & Hydrotest Manifold', category: 'Mechanical & Piping' },
  { id: 5, src: '/eman-engineering-proj-5'.replace('eman-engineering-proj-5', 'eman-assets/proj-5.jpg'), title: 'High-Voltage Distribution & Transformer Hook-up', category: 'Electrical & Instrumentation' },
  { id: 6, src: '/eman-assets/proj-6.jpg', title: 'Civil Foundation & Reinforced Concrete Works', category: 'Civil & Structural' },
  { id: 7, src: '/eman-assets/proj-7.jpg', title: 'Compressor Station Steel Erection', category: 'Civil & Structural' },
  { id: 8, src: '/eman-assets/proj-8.jpg', title: 'LACT Unit Power Synchronization Project', category: 'Electrical & Instrumentation' },
  { id: 9, src: '/eman-assets/proj-9.jpg', title: 'Process Piping Alignment & Bolted Flange Torquing', category: 'Mechanical & Piping' },
  { id: 10, src: '/eman-assets/proj-10.jpg', title: 'Onshore Gas Facility Structural Fabrication', category: 'Civil & Structural' },
  { id: 11, src: '/eman-assets/proj-11.jpeg', title: 'Field Team HSE Briefing & Site Execution', category: 'Operations & Safety' },
  { id: 12, src: '/eman-assets/proj-12.jpeg', title: 'Delta State Flowstation Engineering Deployment', category: 'Operations & Safety' },
  { id: 13, src: '/eman-assets/proj-13.jpg', title: 'Heavy Lifting & Crane Logistics Operation', category: 'Equipment & Logistics' },
  { id: 14, src: '/eman-assets/proj-14.jpg', title: 'Gas Plant Civil & Drainage Infrastructure', category: 'Civil & Structural' },
  { id: 15, src: '/eman-assets/proj-15.jpg', title: 'Process Equipment Installation & Rigging', category: 'Mechanical & Piping' },
  { id: 16, src: '/eman-assets/proj-16.jpg', title: 'Industrial Mezzanine & Warehouse Platform', category: 'Civil & Structural' },
  { id: 17, src: '/eman-assets/proj-17.jpg', title: 'Instrument Calibration & Loop Testing', category: 'Electrical & Instrumentation' },
  { id: 18, src: '/eman-assets/proj-18.jpeg', title: 'Azura Power Plant Lifting & Site Relocation', category: 'Equipment & Logistics' },
  { id: 19, src: '/eman-assets/proj-19.jpeg', title: 'OML 30 Facility Access Lighting & Civil Maintenance', category: 'Electrical & Instrumentation' },
];

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      'EMAN Engineering delivered our pipeline project ahead of schedule and under budget. Their attention to safety and quality was unmatched, and their team was responsive throughout the entire process.',
    author: 'Engr. Musa Danjuma.',
    role: 'Project Manager, Chevron Nigeria',
    avatar: '/eman-assets/avatar-placeholder.jpg',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'We were impressed by EMAN’s professionalism and expertise. From procurement to installation, they handled every stage flawlessly. They’re truly a partner we can count on.',
    author: 'Mrs. Nkechi Okafor.',
    role: 'Operations Lead, NNPC',
    avatar: '/eman-assets/avatar-placeholder.jpg',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'The EMAN team brought innovative solutions to our electrical upgrade project. Their skilled engineers and commitment to excellence made a significant difference in the outcome. Highly recommended.',
    author: 'Engr. Tunde Salami.',
    role: 'Technical Director, Seplat Energy',
    avatar: '/eman-assets/avatar-placeholder.jpg',
    rating: 5,
  },
  {
    id: 4,
    quote:
      'Working with EMAN was a game-changer. They provided not just manpower, but true expertise and guidance that helped us avoid costly delays. We look forward to more collaborations.',
    author: 'Mr. Emeka Obasi.',
    role: 'Facilities Manager, NLNG',
    avatar: '/eman-assets/avatar-placeholder.jpg',
    rating: 5,
  },
];

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'lti-free-safety-culture',
    title: 'Sustaining Over 6,273,740 LTI-Free Man-Hours Across Niger Delta EPC Operations',
    category: 'HSE & Quality',
    date: 'October 2025',
    readTime: '4 min read',
    image: '/eman-assets/proj-11.jpeg',
    excerpt:
      'How ISO 45001:2018 hazard controls, daily toolbox talks, and zero-tolerance lagging indicator audits protect field teams across live flowstations.',
    content: [
      'Across high-hazard oil and gas brownfield upgrades in OML 30 and Bonny Island, safety cannot sit as an administrative checklist. At EMAN Engineering & Construction Company Ltd, our operational model embeds ISO 45001:2018 occupational health and safety protocols into every permit-to-work, crane lift plan, and confined-space entry.',
      'By combining pre-task Job Safety Analyses (JSA), certified third-party lifting gear inspections, and continuous gas monitoring during hot-work tie-ins, EMAN Engineering and our partners have achieved over 6,273,740 Lost Time Injury (LTI) free man-hours with zero fatalities.',
      'Every supervisor and artisan is empowered with Stop Work Authority—ensuring schedule commitments never override safe engineering execution.',
    ],
  },
  {
    id: 'fire-and-gas-upgrades-oml30',
    title: 'Modernizing Fire & Gas Detection Systems Across Live Compressor & Flowstations',
    category: 'Electrical & Instrumentation',
    date: 'September 2025',
    readTime: '5 min read',
    image: '/eman-assets/service-electrical.jpg',
    excerpt:
      'Lessons from executing multi-hundred-thousand man-hour fire and gas automation upgrades at Afiesere, Olomoro, Kokori, and Uzere stations.',
    content: [
      'Upgrading fire and gas (F&G) detection and suppression networks inside active hydrocarbon processing facilities requires meticulous engineering sequencing. Across Afiesere, Olomoro, Kokori, and Uzere in OML 30, EMAN executed end-to-end panel fabrication, instrument hook-ups, bench calibration, and DCS/ICSS integration.',
      'Using redundant cause-and-effect matrices, certified Ex-rated field transmitters, and phased loop cutovers, plant safety availability is elevated without unplanned production shutdowns.',
      'Comprehensive Factory Acceptance Testing (FAT) and Site Acceptance Testing (SAT) verify millisecond response integrity across deluge valves, flame detectors, and control room HMI annunciators.',
    ],
  },
  {
    id: 'pipeline-tie-in-hydrotesting',
    title: 'Pipeline Tie-Ins, Nitrogen Leak Testing & Flange Integrity in Gas Infrastructure',
    category: 'Mechanical & Piping',
    date: 'August 2025',
    readTime: '4 min read',
    image: '/eman-assets/service-mechanical.jpg',
    excerpt:
      'Ensuring leak-free commissioning through ASME-compliant welding, controlled bolt flange torquing, and multi-stage pressure verification.',
    content: [
      'From NGIC to GLNG PRMS pipeline tie-ins in Abeokuta to GRE/GRP firewater networks in the Niger Delta, mechanical integrity depends on strict weld traceability and controlled flange management.',
      'Our mechanical teams pair qualified SMAW/TIG welders with calibrated hydraulic torque wrenches, flange re-facing equipment, and high-pressure hydrotest and nitrogen/helium leak-testing spreads.',
      'Documented torque logs and non-destructive examination (NDE) packages ensure every spool and valve station transitions seamlessly into commissioning.',
    ],
  },
  {
    id: 'heavy-lift-and-civil-foundations',
    title: 'Deep Pile Foundations & Heavy-Lift Logistics for Industrial Power Plants',
    category: 'Civil & Structural',
    date: 'July 2025',
    readTime: '4 min read',
    image: '/eman-assets/service-civil.jpg',
    excerpt:
      'Engineering CFA pile foundations, reinforced control rooms, and 40T–400T crane mobilization in challenging Delta terrain.',
    content: [
      'High water tables and alluvial soils across Delta, Edo, and Rivers states require specialized geotechnical preparation before heavy process skids or power transformers are set.',
      'EMAN integrates CFA and cased pile foundations, reinforced concrete bondwalls, culverts, and heavy crane spreads (40T to 400T) under one EPC roof—eliminating interface delays between civil contractors and mechanical erection crews.',
    ],
  },
];
