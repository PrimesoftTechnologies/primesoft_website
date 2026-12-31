// src/constants/solutions.ts
// Content for the /solutions page, sourced from the PrimeSoft Odoo client portfolio.

const logo = (slug: string, width: number, height: number) => ({
  src: `/images/solutions/clients/${slug}.webp`,
  width,
  height,
});
const photo = (slug: string) => `/images/solutions/photos/${slug}.webp`;

export type ClientLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const clientLogos = {
  eramcoGroup: { name: "Eramco Group", ...logo("eramco-group", 257, 328) },
  eramcoLogistics: { name: "Eramco Logistics", ...logo("eramco-logistics", 264, 314) },
  eramcoMining: { name: "Eramco Mining", ...logo("eramco-mining", 340, 418) },
  eramcoEnergies: { name: "Eramco Energies", ...logo("eramco-energies", 262, 386) },
  eramcoProperties: { name: "Eramco Properties", ...logo("eramco-properties", 256, 310) },
  hillGroup: { name: "Hill Group", ...logo("hill-group", 338, 104) },
  kimani: { name: "Kimani Exploration & Geotechnical Services", ...logo("kimani", 480, 158) },
  gwambina: { name: "Gwambina Group Limited", ...logo("gwambina", 148, 148) },
  ensol: { name: "ENSOL Tanzania", ...logo("ensol", 254, 188) },
  sasLogistics: { name: "SAS Logistics", ...logo("sas-logistics", 216, 96) },
  discountCentre: { name: "Discount Centre", ...logo("discount-centre", 258, 188) },
  twcc: { name: "Tanzania Women Chamber of Commerce", ...logo("twcc", 228, 164) },
  apex: { name: "APEX", ...logo("apex", 172, 149) },
  mwanga: { name: "Mwanga Hakika Bank", ...logo("mwanga-hakika-bank", 240, 186) },
  encoreMedics: { name: "Encore Medics", ...logo("encore-medics", 248, 78) },
  peterFashion: { name: "Peter Fashion", ...logo("peter-fashion", 119, 109) },
  fmInvestment: { name: "FM Investment Limited", ...logo("fm-investment", 170, 170) },
  matundasi: { name: "Matundasi ASM Company Ltd", ...logo("matundasi-asm", 283, 128) },
  electricool: { name: "Electricool", ...logo("electricool", 206, 143) },
  paulsam: { name: "Paulsam Geo-Engineering Co. Ltd", ...logo("paulsam", 292, 147) },
  kitchenspot: { name: "Kitchenspot", ...logo("kitchenspot", 302, 169) },
  mowara: { name: "Mowara Limited", ...logo("mowara", 116, 144) },
  sama: { name: "SAMA Hospitality Supplies Ltd", ...logo("sama-hospitality", 353, 157) },
  omnitech: { name: "Omnitech", ...logo("omnitech", 250, 108) },
  easyDevelopers: { name: "Easy Developers Ltd", ...logo("easy-developers", 281, 103) },
  apyKegs: { name: "APY Kegs Energy Services", ...logo("apy-kegs-energy", 398, 269) },
  allyMapazia: { name: "Ally Mapazia Home Decor", ...logo("ally-mapazia", 134, 139) },
  energyPlus: { name: "Energy+", ...logo("energy-plus", 257, 128) },
  psptf: { name: "Public Service Pension Trust Fund", ...logo("public-service-pension-trust-fund", 293, 218) },
} satisfies Record<string, ClientLogo>;

const c = clientLogos;

export const platformBenefits = [
  {
    title: "One source of truth",
    description:
      "Sales, stock, finance and HR work from the same live records, so nothing is re-keyed between systems.",
  },
  {
    title: "Start small, grow modularly",
    description:
      "Begin with the apps you need today and add more as you expand — without changing platforms.",
  },
  {
    title: "Real-time visibility",
    description:
      "Dashboards and reports reflect operations as they happen, not weeks later at month-end.",
  },
  {
    title: "Simple to adopt",
    description:
      "A consistent interface across every app keeps training straightforward for every team.",
  },
] as const;

export const odooCapabilities = [
  { domain: "Finance", apps: ["Accounting", "Invoicing", "Expenses"] },
  { domain: "Sales & Customers", apps: ["CRM", "Sales", "Point of Sale", "Subscriptions"] },
  { domain: "Operations", apps: ["Inventory", "Purchase", "Manufacturing", "Fleet"] },
  { domain: "People", apps: ["Employees", "Payroll", "Timesheets", "Recruitment"] },
  { domain: "Collaboration", apps: ["Project", "Documents", "Sign", "Knowledge"] },
] as const;

export const deliveryServices = [
  "Requirements analysis",
  "Configuration & customisation",
  "Data migration",
  "User training",
  "Ongoing support",
] as const;

export type Industry = {
  id: string;
  name: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  visualCaption?: string;
  capabilities: string[];
  clients: ClientLogo[];
  /** Optional dedicated solution page for this industry. */
  link?: { href: string; label: string };
};

export const industries: Industry[] = [
  {
    id: "logistics",
    name: "Logistics & Transportation",
    summary:
      "Fleets, fuel, drivers, trips and customer billing generate data at every kilometre. Odoo brings it into a single operational view.",
    image: photo("sas-logistics-fleet"),
    imageAlt: "SAS Logistics Scania trucks with flatbed trailers",
    capabilities: [
      "Fleet and vehicle cost tracking",
      "Trip and job-based invoicing",
      "Fuel, maintenance and spare-parts stock",
      "Customer contracts and CRM",
    ],
    clients: [c.eramcoLogistics, c.sasLogistics, c.mowara],
    link: {
      href: "/solutions/transport-management-system",
      label: "Explore our Transport Management System",
    },
  },
  {
    id: "mining",
    name: "Mining & Exploration",
    summary:
      "Remote sites, heavy equipment and contract-based work demand tight cost control far from head office.",
    image: photo("kimani-drill-rig"),
    imageAlt: "Drilling rig on an exploration site",
    capabilities: [
      "Project and site cost accounting",
      "Equipment maintenance scheduling",
      "Procurement and stores for remote sites",
      "Crew records and timesheets",
    ],
    clients: [c.eramcoMining, c.kimani, c.paulsam],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Agribusiness",
    summary:
      "From raw materials to finished goods, production businesses need planning, quality and stock to stay in step.",
    visualCaption: "Packaging · Drinking water · Poultry · Animal feed",
    capabilities: [
      "Bills of materials and work orders",
      "Raw material and finished goods inventory",
      "Quality checks and batch traceability",
      "Distribution and sales orders",
    ],
    clients: [c.hillGroup],
  },
  {
    id: "energy",
    name: "Energy & Renewables",
    summary:
      "Solar and energy contractors juggle project budgets, imported components and field installation teams.",
    image: photo("ensol-installation"),
    imageAlt: "ENSOL engineers configuring a solar inverter installation",
    capabilities: [
      "EPC project planning and job costing",
      "Installation scheduling and field service",
      "Serial number and warranty tracking",
      "Purchasing of imported components",
    ],
    clients: [c.ensol, c.eramcoEnergies, c.energyPlus, c.apyKegs],
  },
  {
    id: "hospitality",
    name: "Catering & Hospitality",
    summary:
      "Kitchens, outlets and remote camps need consistent stock, purchasing and staffing across every location.",
    image: photo("gwambina-terrace"),
    imageAlt: "Outdoor restaurant terrace with tables and umbrellas",
    capabilities: [
      "Point of Sale for restaurants and outlets",
      "Ingredient stock and purchasing",
      "Multi-site and remote camp supply",
      "Staff rostering and payroll",
    ],
    clients: [c.gwambina, c.sama],
  },
  {
    id: "retail",
    name: "Retail & Trading",
    summary:
      "Retailers need fast tills, accurate stock and dependable replenishment across every branch.",
    image: photo("discount-centre-showroom"),
    imageAlt: "Discount Centre furniture showroom with sofas and décor",
    capabilities: [
      "Point of Sale across branches",
      "Stock levels and replenishment rules",
      "Supplier purchasing and landed costs",
      "Customer loyalty and eCommerce",
    ],
    clients: [c.discountCentre, c.peterFashion, c.allyMapazia],
  },
  {
    id: "financial",
    name: "Financial Services",
    summary:
      "Financial institutions depend on accurate books, controlled approvals and well-kept records.",
    image: photo("business-partnership"),
    imageAlt: "Business handshake over a desk with a laptop and calculator",
    capabilities: [
      "Accounting and multi-currency reporting",
      "Document management and e-signatures",
      "Customer and member records",
      "Approval workflows and audit trails",
    ],
    clients: [c.mwanga, c.psptf, c.fmInvestment],
  },
  {
    id: "other",
    name: "Associations, Property & Health",
    summary:
      "Membership bodies, property developers and healthcare providers each run on recurring, relationship-driven work.",
    image: photo("twcc-exhibition"),
    imageAlt: "Women entrepreneurs at a Tanzania Women Chamber of Commerce exhibition",
    capabilities: [
      "Membership and subscription management",
      "Events and member communications",
      "Property and rental invoicing",
      "Project and programme tracking",
    ],
    clients: [c.twcc, c.eramcoProperties, c.easyDevelopers, c.encoreMedics],
  },
];

export type FeaturedClient = {
  name: string;
  sector: string;
  description: string;
  logo: ClientLogo;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
  highlightsLabel?: string;
  divisions?: ClientLogo[];
  brands?: string[];
  layout: string;
};

export const featuredClients: FeaturedClient[] = [
  {
    name: "Eramco Group",
    sector: "Logistics · Mining · Energy · Property",
    description:
      "A diversified East African group moving fuel and bulk industrial minerals along regional trade routes, with its own mineral exploration and extraction operations.",
    logo: c.eramcoGroup,
    image: photo("eramco-mining"),
    imageAlt: "Aerial view of an Eramco excavator at a mining site",
    highlightsLabel: "Industrial minerals",
    highlights: ["Gypsum", "Bauxite", "Limestone", "Pozzolana", "Graphite"],
    divisions: [c.eramcoLogistics, c.eramcoMining, c.eramcoEnergies, c.eramcoProperties],
    layout: "md:col-span-2 lg:row-span-2",
  },
  {
    name: "Kimani Exploration & Geotechnical Services",
    sector: "Mining & Geotechnical",
    description:
      "Exploration, geotechnical services, rock drilling and blasting across East and Central Africa.",
    logo: c.kimani,
    image: photo("kimani-field-team"),
    imageAlt: "Kimani field engineers in safety gear reviewing a project site",
    highlights: ["Founded 2007"],
    layout: "md:col-span-2",
  },
  {
    name: "ENSOL Tanzania",
    sector: "Renewable Energy",
    description:
      "Tanzanian-owned electrical and solar EPC contractor delivering rooftop and ground-mounted PV systems.",
    logo: c.ensol,
    image: photo("ensol-installation"),
    imageAlt: "ENSOL technicians working on a solar power installation",
    highlights: ["Est. 2001", "CRB registered"],
    layout: "",
  },
  {
    name: "Hill Group",
    sector: "Manufacturing & Agribusiness",
    description:
      "A family of Tanzanian brands based at the Hill Industrial Complex in Mapinga.",
    logo: c.hillGroup,
    brands: ["Hill Packaging", "Hill Water", "Hill Farm", "Salibaba Pellet"],
    layout: "",
  },
  {
    name: "SAS Logistics",
    sector: "Logistics & Haulage",
    description:
      "“Serving Through Safety” — dependable haulage across Tanzania, from port handling to final delivery.",
    logo: c.sasLogistics,
    image: photo("sas-logistics-fleet"),
    imageAlt: "SAS Logistics trucks parked in a yard",
    layout: "lg:col-span-2",
  },
  {
    name: "Gwambina Group Limited",
    sector: "Catering & Hospitality",
    description:
      "Award-winning caterer for corporate events, hospitals, government offices and remote mining, oil and gas camps — plus housekeeping and camp convenience stores.",
    logo: c.gwambina,
    image: photo("gwambina-restaurant"),
    imageAlt: "Gwambina restaurant dining area",
    layout: "lg:col-span-2",
  },
  {
    name: "Discount Centre",
    sector: "Home Retail",
    description:
      "Furniture, rugs and home décor under the promise “All for your home”.",
    logo: c.discountCentre,
    image: photo("discount-centre-showroom"),
    imageAlt: "Discount Centre showroom with sofas and décor",
    layout: "lg:col-span-2",
  },
  {
    name: "Tanzania Women Chamber of Commerce",
    sector: "Business Association",
    description:
      "The national apex body for women’s economic empowerment, backing entrepreneurs through advocacy, mentorship, market access and financial linkages.",
    logo: c.twcc,
    image: photo("twcc-exhibition"),
    imageAlt: "Women entrepreneurs at a TWCC trade exhibition",
    highlights: ["Est. 2005"],
    layout: "lg:col-span-2",
  },
];

export const otherClients: ClientLogo[] = [
  c.mwanga,
  c.psptf,
  c.mowara,
  c.apyKegs,
  c.energyPlus,
  c.paulsam,
  c.matundasi,
  c.easyDevelopers,
  c.encoreMedics,
  c.sama,
  c.kitchenspot,
  c.peterFashion,
  c.allyMapazia,
  c.fmInvestment,
  c.electricool,
  c.omnitech,
  c.apex,
];

export const odooPartnerProfileUrl =
  "https://www.odoo.com/partners/primesoft-technologies-limited-13843376";

export const certifiedConsultants = [
  { name: "Julius John", certifiedOn: "March 2026" },
  { name: "Matiku William", certifiedOn: "May 2026" },
  { name: "Barton Ishabakaki", certifiedOn: "May 2026" },
] as const;

export const solutionsStats = [
  { value: "Silver", label: "Official Odoo Partner" },
  { value: "3", label: "Odoo 19 certified consultants" },
  { value: "25+", label: "Client organisations" },
  { value: "8", label: "Industries served" },
] as const;
