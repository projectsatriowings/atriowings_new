export const HERO_METRICS = [
  { value: '140+', label: 'Structures Delivered' },
  { value: '2.4M', label: 'Sq. Ft. Engineered' },
  { value: '99.4%', label: 'On-Schedule Delivery' },
  { value: '18', label: 'Global Studios' },
];

export const CAPABILITIES = [
  {
    code: '01',
    title: 'Architectural Geometry',
    description:
      'Cantilevered forms, daylight-tuned glass atriums, and modular facade grids designed to turn complex structural loads into effortless visual clarity.',
    highlights: ['Parametric Facade Modeling', 'Daylight & Thermal Envelope', 'Modular Cladding Systems'],
  },
  {
    code: '02',
    title: 'Structural Engineering',
    description:
      'Precision steel diagrids, long-span trusses, and seismic-resilient cores engineered for longevity, minimal material waste, and rapid site assembly.',
    highlights: ['Long-Span Steel Trusses', 'Seismic & Wind Simulation', 'Prefabricated Core Modules'],
  },
  {
    code: '03',
    title: 'Turnkey Construction',
    description:
      'Unified digital twins from fabrication floor to site commissioning—keeping tolerances sub-millimeter, budgets transparent, and timelines predictable.',
    highlights: ['BIM Digital Twin Control', 'Off-Site Precision Fabrication', 'Zero-Defect Commissioning'],
  },
];

export const PROJECTS = [
  {
    id: 'solstice-atrium',
    title: 'Solstice Civic Atrium',
    category: 'Civic & Cultural',
    location: 'Cleveland, OH',
    year: '2025',
    area: '185,000 sq ft',
    system: 'Inclined Steel & Low-Iron Glass Pyramid',
    summary:
      'A cantilevered white-panel pavilion paired with a six-story triangulated glass atrium that floods public exhibition halls with diffused northern light.',
    metrics: [
      { label: 'Cantilever Span', value: '34 m' },
      { label: 'Glass Panels', value: '1,420' },
      { label: 'Embodied Carbon', value: '-32%' },
    ],
    accent: '#366685',
  },
  {
    id: 'nordic-transit',
    title: 'Vesterbro Mobility Hub',
    category: 'Infrastructure',
    location: 'Copenhagen, DK',
    year: '2025',
    area: '310,000 sq ft',
    system: 'Modular Ceramic-Clad Truss Frame',
    summary:
      'An all-weather intermodal rail and cycle terminal wrapped in self-cleaning geometric porcelain tiles with zero-column passenger concourses.',
    metrics: [
      { label: 'Clear Span', value: '52 m' },
      { label: 'Daily Capacity', value: '95,000' },
      { label: 'Prefab Ratio', value: '88%' },
    ],
    accent: '#4a6b82',
  },
  {
    id: 'kestrel-hq',
    title: 'Kestrel Robotics Campus',
    category: 'Commercial',
    location: 'Zurich, CH',
    year: '2024',
    area: '240,000 sq ft',
    system: 'Hybrid Mass-Timber & Tension Steel',
    summary:
      'Cleanroom-grade engineering labs and stacked glass collaboration wings suspended around a central climate-moderated wintergarden.',
    metrics: [
      { label: 'Lab Vibration', value: '< 1.5 µm/s' },
      { label: 'Net Energy', value: '+14% Positive' },
      { label: 'Build Time', value: '14 Months' },
    ],
    accent: '#2c536d',
  },
  {
    id: 'meridian-tower',
    title: 'Meridian Innovation Annex',
    category: 'Commercial',
    location: 'Toronto, CA',
    year: '2024',
    area: '162,000 sq ft',
    system: 'Faceted Aluminum Rainscreen & Diagrid',
    summary:
      'A sculpted angular addition bridging two heritage brick warehouses with lightweight unitized curtain walls and sky-lit public terraces.',
    metrics: [
      { label: 'Facade Units', value: '980' },
      { label: 'Thermal U-Value', value: '0.68 W/m²K' },
      { label: 'LEED Rating', value: 'Platinum' },
    ],
    accent: '#547a94',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site & Feasibility',
    duration: 'Weeks 1–3',
    summary:
      'We begin with LiDAR terrain scans, solar-path modeling, and structural load studies to establish clear geometry, budget envelopes, and permitting paths.',
    deliverables: ['3D Point-Cloud Survey', 'Wind & Daylight Study', 'Target Cost Model'],
    blueprintStat: '±2mm Survey Accuracy',
  },
  {
    step: '02',
    title: 'Parametric Geometry',
    duration: 'Weeks 4–10',
    summary:
      'Architects and structural engineers co-author a single computational model—optimizing every steel node, glass mullion, and cladding panel before fabrication.',
    deliverables: ['LOD 400 BIM Twin', 'Finite Element Analysis', 'Custom Node Detailing'],
    blueprintStat: '100% Clash-Free Model',
  },
  {
    step: '03',
    title: 'Precision Fabrication',
    duration: 'Weeks 11–24',
    summary:
      'Unitized facade cassettes and structural steel assemblies are CNC-cut and pre-glazed in climate-controlled factories while foundations are poured on site.',
    deliverables: ['CNC Steel Milling', 'Factory Glazing QA', 'Just-in-Time Logistics'],
    blueprintStat: '0.5mm Factory Tolerance',
  },
  {
    step: '04',
    title: 'Assembly & Handover',
    duration: 'Weeks 25–34',
    summary:
      'Rapid crane erection minimizes site disruption, followed by envelope tightness testing, smart building calibration, and a complete digital operations manual.',
    deliverables: ['Blower-Door & Acoustic QA', 'BMS Sensor Calibration', 'As-Built Digital Twin'],
    blueprintStat: '40% Faster Site Erection',
  },
];
