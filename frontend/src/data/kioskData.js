// Sample kiosk data — replace with real content later.
// Each project has: id, brand (hyt|safop), country, city, coords {lat, lng},
// client, product, year, description, images (placeholder URLs).

export const COMPANY = {
  hyt: {
    name: "HYT Engineering Company Pvt. Ltd.",
    established: 1977,
    city: "Pune, Maharashtra, India",
    country: "India",
    website: "www.hytengineering.com",
    email: "info@hytengineering.com",
    phone: "+91 20 6741 3200",
    address: "Bhosari MIDC, Pune 411026, Maharashtra, India",
    color: "hyt",
  },
  safop: {
    name: "SAFOP S.p.A.",
    established: 1923,
    city: "Pordenone, Italy",
    country: "Italy",
    website: "www.safop.com",
    email: "safop@safop.com",
    phone: "+39 0434 594411",
    address: "Via dell'Industria, 33170 Pordenone PN, Italy",
    color: "safop",
  },
};

export const CATEGORIES = [
  { id: "wheel-lathes", name: "Wheel Lathes" },
  { id: "axle-lathes", name: "Axle Lathes" },
  { id: "wheelset-presses", name: "Wheelset Presses" },
  { id: "measuring", name: "Measuring & Inspection" },
  { id: "surface", name: "Surface Machining" },
  { id: "custom", name: "Custom Solutions" },
];

// Shared gallery pool used to build per-project image carousels
export const PROJECT_GALLERY_POOL = [
  "https://images.unsplash.com/photo-1581093458791-9d42e04b16b1?w=1400&q=80",
  "https://images.unsplash.com/photo-1614624533036-e2ce2f8de3e2?w=1400&q=80",
  "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=1400&q=80",
  "https://images.unsplash.com/photo-1580983230786-11762b93e6d5?w=1400&q=80",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1400&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&q=80",
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1400&q=80",
  "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1400&q=80",
];

export const projectGallery = (project, productImage) => {
  // Deterministic gallery based on project id
  const seed = (project.id || "").split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const start = seed % PROJECT_GALLERY_POOL.length;
  const rotated = [...PROJECT_GALLERY_POOL.slice(start), ...PROJECT_GALLERY_POOL.slice(0, start)];
  const gallery = productImage ? [productImage, ...rotated] : rotated;
  // Dedupe & take 5
  return Array.from(new Set(gallery)).slice(0, 5);
};

export const PRODUCTS = [
  {
    id: "portal-wheel-lathe",
    name: "Portal Underfloor Wheel Lathe",
    category: "wheel-lathes",
    brand: "hyt",
    tagline: "Re-profiling wheelsets without bogie removal",
    video: "M7lc1UVf-VE",
    image: "https://images.unsplash.com/photo-1581093458791-9d42e04b16b1?w=900&q=80",
    overview:
      "The Portal Wheel Lathe re-profiles wheels of loco, coach, EMU, DMU, LRV and metro rolling stock without bogie removal, minimising downtime and maximising availability.",
    features: [
      "Twin-axle simultaneous machining",
      "CNC-controlled tool path with laser wheel-profile measurement",
      "Automatic centering & clamping",
      "Chip management and dust extraction",
      "Remote diagnostics and IoT-ready HMI",
    ],
    specs: [
      ["Wheel diameter range", "600 – 1400 mm"],
      ["Max axle load", "30 t/axle"],
      ["Positioning accuracy", "±0.05 mm"],
      ["Cycle time", "< 45 min/wheelset"],
      ["Control", "Siemens 840D sl / Fanuc 31i"],
    ],
    applications: ["Metro", "High-Speed Rail", "Heavy Haul", "Locomotive Depot"],
  },
  {
    id: "cnc-wheelset-lathe",
    name: "CNC Wheelset Lathe",
    category: "wheel-lathes",
    brand: "safop",
    tagline: "Shop-floor precision for new & re-profiled wheelsets",
    video: "aqz-KE-bpKQ",
    image: "https://images.unsplash.com/photo-1614624533036-e2ce2f8de3e2?w=900&q=80",
    overview:
      "Heavy-duty CNC wheelset lathe engineered for new-build and depot re-profiling of railway wheelsets with market-leading rigidity and repeatability.",
    features: [
      "Rigid box-way design for chatter-free finish",
      "Automatic tool changer with 12 stations",
      "Integrated wheel-profile measurement",
      "Live tail-stock with hydraulic clamp",
    ],
    specs: [
      ["Swing over bed", "1600 mm"],
      ["Distance between centers", "3200 mm"],
      ["Spindle power", "75 kW"],
      ["Control", "Siemens 840D sl"],
    ],
    applications: ["Freight", "Passenger Coach", "Metro", "Loco Overhaul"],
  },
  {
    id: "axle-journal-lathe",
    name: "Axle Journal Lathe",
    category: "axle-lathes",
    brand: "safop",
    tagline: "Ultra-precision journal turning & burnishing",
    video: "5qap5aO4i9A",
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=900&q=80",
    overview:
      "Dedicated axle journal lathe for finish turning and roller-burnishing of railway axle journals to tight tolerance and surface finish requirements.",
    features: [
      "Twin-carriage roughing + finishing",
      "In-process diameter measurement",
      "Roller-burnishing head option",
      "Automatic loading/unloading gantry",
    ],
    specs: [
      ["Axle length range", "1800 – 2800 mm"],
      ["Journal diameter range", "80 – 200 mm"],
      ["Surface finish", "Ra ≤ 0.8 µm"],
      ["Cycle time", "< 12 min/axle"],
    ],
    applications: ["New axle production", "Overhaul workshops"],
  },
  {
    id: "wheelset-press",
    name: "CNC Wheelset Press",
    category: "wheelset-presses",
    brand: "hyt",
    tagline: "Assembly & disassembly with force-distance logging",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=900&q=80",
    overview:
      "Hydraulic wheelset press with closed-loop force and displacement control for reliable interference-fit assembly with full traceability.",
    features: [
      "500 t max press force",
      "Force-distance curve logging & PDF report",
      "Automatic recipe management",
      "Safety-fenced servo-hydraulic ram",
    ],
    specs: [
      ["Max press force", "500 t"],
      ["Ram stroke", "1200 mm"],
      ["Repeatability", "±0.5 %"],
    ],
    applications: ["Wheelset assembly plants", "Depot maintenance"],
  },
  {
    id: "wheelset-measuring",
    name: "Automated Wheelset Measuring Station",
    category: "measuring",
    brand: "hyt",
    tagline: "Contact-less geometry check in < 90 seconds",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&q=80",
    overview:
      "Optical / laser measuring station capturing full wheelset geometry — diameter, profile, back-to-back, run-out — with automatic tolerance reporting.",
    features: [
      "Laser-triangulation profile capture",
      "Automatic pass/fail with SPC dashboard",
      "OPC-UA / MES integration",
    ],
    specs: [["Measurement accuracy", "±0.02 mm"], ["Cycle time", "< 90 s"]],
    applications: ["Incoming inspection", "Final QC"],
  },
  {
    id: "axle-grinding",
    name: "CNC Axle Grinding Machine",
    category: "surface",
    brand: "safop",
    tagline: "Finish grinding for railway axles",
    video: "aqz-KE-bpKQ",
    image: "https://images.unsplash.com/photo-1580983230786-11762b93e6d5?w=900&q=80",
    overview:
      "High-precision cylindrical grinding of railway axles for OEM production and heavy overhaul.",
    features: ["Twin-wheel grinding head", "In-process gauging", "Coolant filtration & chiller"],
    specs: [["Max grinding length", "3000 mm"], ["Surface finish", "Ra ≤ 0.4 µm"]],
    applications: ["Axle OEMs", "Overhaul"],
  },
  {
    id: "twin-spindle-lathe",
    name: "Twin-Spindle Wheelset Lathe",
    category: "wheel-lathes",
    brand: "safop",
    tagline: "Symmetric machining for maximum throughput",
    video: "5qap5aO4i9A",
    image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=900&q=80",
    overview: "Twin-spindle configuration halves cycle time while guaranteeing perfectly symmetric wheel profiles.",
    features: ["Two synchronized CNC spindles", "Automatic profile matching", "Integrated measurement"],
    specs: [["Cycle time", "< 30 min/wheelset"], ["Wheel dia.", "600–1250 mm"]],
    applications: ["High-volume production"],
  },
  {
    id: "custom-line",
    name: "Turn-Key Wheelset Line",
    category: "custom",
    brand: "hyt",
    tagline: "Complete workshop, engineered end-to-end",
    video: "dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=80",
    overview: "From receiving to dispatch: full wheelset overhaul lines including washing, dismantling, machining, assembly, testing and painting.",
    features: ["Full turnkey delivery", "MES + IoT dashboards", "On-site commissioning & training"],
    specs: [["Line capacity", "up to 20,000 wheelsets/year"]],
    applications: ["Greenfield overhaul workshops"],
  },
];

// Country + city global project pins — geographically accurate lat/lng.
export const COUNTRIES = [
  {
    code: "IN", name: "India", lat: 20.5937, lng: 78.9629,
    projects: [
      { id: "in-icf", brand: "hyt", city: "Chennai", client: "Integral Coach Factory (ICF)", product: "portal-wheel-lathe", year: 2019, description: "Portal underfloor wheel lathe supplied to India's largest passenger coach manufacturer, enabling in-situ re-profiling of Vande Bharat and LHB coach wheelsets." },
      { id: "in-icf2", brand: "hyt", city: "Chennai", client: "Integral Coach Factory (ICF)", product: "wheelset-press", year: 2021, description: "500 t CNC wheelset press with force-distance logging integrated into ICF's mainline coach production." },
      { id: "in-rcf", brand: "hyt", city: "Kapurthala", client: "Rail Coach Factory (RCF)", product: "cnc-wheelset-lathe", year: 2018, description: "Two heavy-duty CNC wheelset lathes for the Rail Coach Factory's LHB coach line." },
      { id: "in-mcf", brand: "hyt", city: "Raebareli", client: "Modern Coach Factory (MCF)", product: "wheelset-measuring", year: 2020, description: "Automated wheelset measuring station with MES integration." },
      { id: "in-metro-del", brand: "hyt", city: "New Delhi", client: "Delhi Metro Rail Corporation", product: "portal-wheel-lathe", year: 2017, description: "Portal wheel lathe supporting DMRC's Phase-III fleet across three depots." },
      { id: "in-metro-mum", brand: "hyt", city: "Mumbai", client: "Mumbai Metro", product: "portal-wheel-lathe", year: 2022, description: "Portal wheel lathe for Line 2A / 7 rolling stock depot." },
    ],
  },
  {
    code: "IT", name: "Italy", lat: 41.8719, lng: 12.5674,
    projects: [
      { id: "it-trenitalia", brand: "safop", city: "Milan", client: "Trenitalia", product: "cnc-wheelset-lathe", year: 2016, description: "CNC wheelset lathe installed at Trenitalia's central overhaul plant supporting Frecciarossa maintenance." },
      { id: "it-hitachi", brand: "safop", city: "Pistoia", client: "Hitachi Rail Italy", product: "twin-spindle-lathe", year: 2019, description: "Twin-spindle lathe supplied for the ETR1000 wheelset production line." },
      { id: "it-atm", brand: "safop", city: "Milan", client: "ATM Milano", product: "portal-wheel-lathe", year: 2021, description: "Portal wheel lathe for Milan Metro re-profiling operations." },
    ],
  },
  {
    code: "DE", name: "Germany", lat: 51.1657, lng: 10.4515,
    projects: [
      { id: "de-db", brand: "safop", city: "Berlin", client: "Deutsche Bahn AG", product: "cnc-wheelset-lathe", year: 2018, description: "CNC wheelset lathe with laser measurement for DB's ICE wheelset overhaul workshop." },
      { id: "de-siemens", brand: "safop", city: "Krefeld", client: "Siemens Mobility", product: "axle-journal-lathe", year: 2020, description: "Axle journal lathe for Velaro platform axle production." },
    ],
  },
  {
    code: "PL", name: "Poland", lat: 51.9194, lng: 19.1451,
    projects: [
      { id: "pl-pkp", brand: "safop", city: "Warsaw", client: "PKP Intercity", product: "portal-wheel-lathe", year: 2019, description: "Portal wheel lathe deployed at PKP's main overhaul depot." },
      { id: "pl-newag", brand: "safop", city: "Nowy Sącz", client: "Newag S.A.", product: "cnc-wheelset-lathe", year: 2021, description: "CNC wheelset lathe for Newag's new EMU production line." },
    ],
  },
  {
    code: "FR", name: "France", lat: 46.6034, lng: 1.8883,
    projects: [
      { id: "fr-sncf", brand: "safop", city: "Hellemmes", client: "SNCF Technicentre", product: "cnc-wheelset-lathe", year: 2017, description: "Wheelset lathe supporting TGV Duplex overhaul cycle." },
      { id: "fr-alstom", brand: "safop", city: "La Rochelle", client: "Alstom Transport", product: "wheelset-press", year: 2020, description: "CNC press for Coradia Liner wheelset assembly." },
    ],
  },
  {
    code: "GB", name: "United Kingdom", lat: 55.3781, lng: -3.436,
    projects: [
      { id: "gb-nr", brand: "safop", city: "Derby", client: "Alstom UK (ex-Bombardier)", product: "portal-wheel-lathe", year: 2019, description: "Portal wheel lathe for Aventra platform depot." },
    ],
  },
  {
    code: "ES", name: "Spain", lat: 40.4637, lng: -3.7492,
    projects: [
      { id: "es-renfe", brand: "safop", city: "Madrid", client: "Renfe Fabricación y Mantenimiento", product: "cnc-wheelset-lathe", year: 2018, description: "Wheelset lathe supporting AVE fleet maintenance." },
    ],
  },
  {
    code: "US", name: "United States", lat: 39.8283, lng: -98.5795,
    projects: [
      { id: "us-amtrak", brand: "hyt", city: "Chicago", client: "Amtrak", product: "portal-wheel-lathe", year: 2020, description: "Portal wheel lathe installed at Amtrak's Midwest maintenance facility." },
      { id: "us-metra", brand: "hyt", city: "Chicago", client: "Metra Rail", product: "cnc-wheelset-lathe", year: 2022, description: "CNC wheelset lathe supporting Chicago commuter rail." },
    ],
  },
  {
    code: "CA", name: "Canada", lat: 56.1304, lng: -106.3468,
    projects: [
      { id: "ca-viarail", brand: "hyt", city: "Montréal", client: "VIA Rail Canada", product: "wheelset-measuring", year: 2021, description: "Automated wheelset measuring station for VIA's Corridor fleet." },
    ],
  },
  {
    code: "BR", name: "Brazil", lat: -14.235, lng: -51.9253,
    projects: [
      { id: "br-metrosp", brand: "hyt", city: "São Paulo", client: "Metrô de São Paulo", product: "portal-wheel-lathe", year: 2019, description: "Portal wheel lathe supporting Line 4 rolling stock." },
    ],
  },
  {
    code: "AR", name: "Argentina", lat: -38.4161, lng: -63.6167,
    projects: [
      { id: "ar-sofse", brand: "hyt", city: "Buenos Aires", client: "SOFSE", product: "cnc-wheelset-lathe", year: 2018, description: "CNC wheelset lathe for the Sarmiento line overhaul depot." },
    ],
  },
  {
    code: "ZA", name: "South Africa", lat: -30.5595, lng: 22.9375,
    projects: [
      { id: "za-transnet", brand: "hyt", city: "Koedoespoort", client: "Transnet Engineering", product: "custom-line", year: 2019, description: "Turnkey wheelset overhaul line at Koedoespoort works." },
      { id: "za-prasa", brand: "hyt", city: "Braamfontein", client: "PRASA", product: "portal-wheel-lathe", year: 2022, description: "Portal wheel lathe for suburban rail fleet." },
    ],
  },
  {
    code: "EG", name: "Egypt", lat: 26.8206, lng: 30.8025,
    projects: [
      { id: "eg-enr", brand: "hyt", city: "Cairo", client: "Egyptian National Railways", product: "cnc-wheelset-lathe", year: 2020, description: "Wheelset lathe for ENR's Abu Rawash workshop." },
    ],
  },
  {
    code: "SA", name: "Saudi Arabia", lat: 23.8859, lng: 45.0792,
    projects: [
      { id: "sa-sar", brand: "hyt", city: "Riyadh", client: "Saudi Arabia Railways (SAR)", product: "portal-wheel-lathe", year: 2021, description: "Portal wheel lathe for the North-South line maintenance depot." },
    ],
  },
  {
    code: "AE", name: "United Arab Emirates", lat: 23.4241, lng: 53.8478,
    projects: [
      { id: "ae-etihad", brand: "hyt", city: "Ruwais", client: "Etihad Rail", product: "wheelset-measuring", year: 2022, description: "Wheelset measuring station for Stage 2 freight fleet." },
    ],
  },
  {
    code: "TR", name: "Türkiye", lat: 38.9637, lng: 35.2433,
    projects: [
      { id: "tr-tcdd", brand: "safop", city: "Ankara", client: "TCDD Taşımacılık", product: "cnc-wheelset-lathe", year: 2017, description: "CNC wheelset lathe supporting the YHT high-speed fleet." },
    ],
  },
  {
    code: "RU", name: "Russia", lat: 61.524, lng: 105.3188,
    projects: [
      { id: "ru-rzd", brand: "safop", city: "Moscow", client: "RZD", product: "cnc-wheelset-lathe", year: 2015, description: "Wheelset lathe for main-line locomotive depot." },
    ],
  },
  {
    code: "CN", name: "China", lat: 35.8617, lng: 104.1954,
    projects: [
      { id: "cn-crrc", brand: "safop", city: "Qingdao", client: "CRRC", product: "twin-spindle-lathe", year: 2016, description: "Twin-spindle wheelset lathe for high-speed train production." },
    ],
  },
  {
    code: "AU", name: "Australia", lat: -25.2744, lng: 133.7751,
    projects: [
      { id: "au-sydtrains", brand: "hyt", city: "Sydney", client: "Sydney Trains", product: "portal-wheel-lathe", year: 2021, description: "Portal wheel lathe for the Waratah fleet depot." },
    ],
  },
  {
    code: "TH", name: "Thailand", lat: 15.87, lng: 100.9925,
    projects: [
      { id: "th-srt", brand: "hyt", city: "Bangkok", client: "State Railway of Thailand", product: "cnc-wheelset-lathe", year: 2020, description: "Wheelset lathe for SRT's Makkasan workshop." },
    ],
  },
  {
    code: "MY", name: "Malaysia", lat: 4.2105, lng: 101.9758,
    projects: [
      { id: "my-ktm", brand: "hyt", city: "Kuala Lumpur", client: "KTM Berhad", product: "portal-wheel-lathe", year: 2019, description: "Portal wheel lathe for the ETS fleet depot." },
    ],
  },
  {
    code: "ID", name: "Indonesia", lat: -0.7893, lng: 113.9213,
    projects: [
      { id: "id-kai", brand: "hyt", city: "Yogyakarta", client: "KAI (PT Kereta Api Indonesia)", product: "wheelset-measuring", year: 2021, description: "Wheelset measuring station for KAI's central overhaul." },
    ],
  },
  {
    code: "KR", name: "South Korea", lat: 35.9078, lng: 127.7669,
    projects: [
      { id: "kr-korail", brand: "safop", city: "Seoul", client: "Korail", product: "cnc-wheelset-lathe", year: 2016, description: "Wheelset lathe supporting KTX overhaul cycle." },
    ],
  },
  {
    code: "SG", name: "Singapore", lat: 1.3521, lng: 103.8198,
    projects: [
      { id: "sg-smrt", brand: "hyt", city: "Singapore", client: "SMRT Trains", product: "portal-wheel-lathe", year: 2020, description: "Portal wheel lathe for the North-South line depot." },
    ],
  },
];

export const VIDEOS = [
  { id: "v1", title: "Portal Wheel Lathe — In-Situ Re-profiling", duration: "2:14", thumb: "https://images.unsplash.com/photo-1581093458791-9d42e04b16b1?w=800&q=80", youtube: "M7lc1UVf-VE" },
  { id: "v2", title: "CNC Wheelset Lathe — Production Line", duration: "3:02", thumb: "https://images.unsplash.com/photo-1614624533036-e2ce2f8de3e2?w=800&q=80", youtube: "aqz-KE-bpKQ" },
  { id: "v3", title: "SAFOP Factory Tour — Pordenone", duration: "4:45", thumb: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&q=80", youtube: "5qap5aO4i9A" },
  { id: "v4", title: "HYT Global Installations — 2024", duration: "5:20", thumb: "https://images.unsplash.com/photo-1580983230786-11762b93e6d5?w=800&q=80", youtube: "dQw4w9WgXcQ" },
];

export const TIMELINE = [
  { year: 1923, brand: "safop", title: "SAFOP founded", body: "Società Anonima Friulana Officine Prodotti — founded in Pordenone, Italy." },
  { year: 1977, brand: "hyt", title: "HYT Engineering founded", body: "HYT begins operations in Pune, India, focused on railway wheel & axle machining." },
  { year: 1995, brand: "safop", title: "First CNC wheelset lathe", body: "SAFOP delivers Europe's first fully CNC-controlled wheelset lathe." },
  { year: 2005, brand: "hyt", title: "First portal wheel lathe in India", body: "HYT commissions India's first indigenously built portal wheel lathe." },
  { year: 2015, brand: "hyt", title: "1000th machine milestone", body: "HYT crosses 1,000 machines installed globally." },
  { year: 2020, brand: "safop", title: "Digital wheelset workshop", body: "SAFOP launches Industry-4.0 ready wheelset overhaul workshops with OPC-UA." },
  { year: 2024, brand: "hyt", title: "HYT + SAFOP partnership", body: "Joint go-to-market delivering unified railway wheel & axle solutions worldwide." },
];

export const STATS = {
  machines: "2500+",
  countries: 24,
  years: 100,
  clients: "150+",
};

export const CERTIFICATIONS = [
  "ISO 9001:2015 · Quality Management",
  "ISO 14001:2015 · Environmental Management",
  "ISO 45001:2018 · Occupational Health & Safety",
  "IRIS Rev. 03 · Railway Industry Standard",
  "CE Marking · European Conformity",
  "AAR M-1003 · Association of American Railroads",
];

export const CAPABILITIES = [
  { icon: "Cpu", title: "CNC Precision Engineering", body: "Siemens 840D sl / Fanuc 31i control platforms, ±0.02 mm repeatability." },
  { icon: "Wrench", title: "Turn-Key Delivery", body: "From concept and civil layout to commissioning, training and after-sales." },
  { icon: "LineChart", title: "Industry 4.0 Ready", body: "OPC-UA, MES/ERP integration, IoT dashboards and predictive maintenance." },
  { icon: "Globe2", title: "Global Field Service", body: "24 countries served, spares & AMC/CAMC contracts across five continents." },
  { icon: "ShieldCheck", title: "Safety & Compliance", body: "Certified quality systems and full traceability of every wheelset produced." },
  { icon: "Users", title: "Training & Knowledge Transfer", body: "On-site operator training, service documentation in 4 languages." },
];

// QR code payloads
export const QR_TARGETS = {
  website: "https://www.hytengineering.com",
  catalogue: "https://www.hytengineering.com/catalogue.pdf",
  vcard:
    "BEGIN:VCARD\nVERSION:3.0\nFN:HYT Engineering + SAFOP S.p.A.\nORG:HYT Engineering Company Pvt. Ltd.\nTITLE:Global Railway Technology Partner\nTEL;TYPE=WORK,VOICE:+912067413200\nEMAIL:info@hytengineering.com\nURL:https://www.hytengineering.com\nADR;TYPE=WORK:;;Bhosari MIDC;Pune;Maharashtra;411026;India\nEND:VCARD",
  feedback: "https://forms.hytengineering.com/feedback",
  enquiry: "https://forms.hytengineering.com/enquiry?src=innotrans",
};
