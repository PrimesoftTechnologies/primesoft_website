// src/constants/transport-management.ts
// Content for /solutions/transport-management-system, from the PrimeSoft TMS solution brief.

import { logisticsPhotos, type Photo } from "@/constants/logistics-photos";

export const TMS_PATH = "/solutions/transport-management-system";
export const TMS_SERVICE = "transport-management";

export const tmsMeta = {
  title: "Odoo Transport Management System Tanzania | PrimeSoft",
  description:
    "Manage orders, trucks, fuel, borders, workshop and invoices in one Odoo system, built in Dar es Salaam for Tanzanian and cross-border transporters.",
} as const;

/** The paperwork one Dar es Salaam to Lubumbashi trip produces (from the brief's opening). */
export const tripDocuments = [
  "Loading note",
  "Fuel orders",
  "Border charges",
  "Clearing agent's bill",
  "Driver's allowance",
  "Delivery note",
  "Customer invoice",
] as const;

export const heroFacts = [
  { value: "4 rate bases", label: "Per litre, ton, kilometre or trip" },
  { value: "USD", label: "Profit per trip, whatever the cost currency" },
  { value: "1 record", label: "Operations, fuel, workshop and accounts" },
  { value: "Silver", label: "Official Odoo Partner in Tanzania" },
] as const;

export type JourneyStage = {
  title: string;
  team: string;
  description: string;
  records: string[];
};

export const journeyStages: JourneyStage[] = [
  {
    title: "Customer order",
    team: "Sales & operations",
    description: "The order carries its contract, route and rate: per litre, per ton, per kilometre or per trip.",
    records: ["Contract", "Route", "Rate"],
  },
  {
    title: "Truck nomination",
    team: "Operations",
    description:
      "Own or hired trucks are nominated against the order. For fuel cargo you see litres nominated, loaded and received at any time.",
    records: ["Truck & trailers", "Driver", "Nominated volume"],
  },
  {
    title: "Pre-dispatch checks",
    team: "Operations & workshop",
    description:
      "Licences, passports, insurance and permits must be valid until the trip ends, and the last inspection passed. Otherwise dispatch is blocked.",
    records: ["Document validity", "Inspection", "Manager release"],
  },
  {
    title: "Loading & fuel plan",
    team: "Operations & fuel",
    description:
      "The loaded quantity is recorded, with compartment volumes and seal numbers for fuel. Fuel orders follow the route's allowance and filling stops.",
    records: ["Loaded quantity", "Seals", "Fuel orders"],
  },
  {
    title: "Transit & borders",
    team: "Operations & clearing agent",
    description:
      "Trucks show on a live map. Arrival, documents, clearance and departure are recorded at each border, and overdue stages stand out.",
    records: ["Positions", "Border times", "Agent orders"],
  },
  {
    title: "Delivery",
    team: "Customer",
    description:
      "The delivery note is signed and the delivered quantity recorded. A fuel shortage opens a case, with a decision on who pays.",
    records: ["Delivered quantity", "Shortage case"],
  },
  {
    title: "Return & workshop",
    team: "Operations & workshop",
    description:
      "The truck comes back empty or with a return load on the same trip. Defects found at inspection go onto a job card.",
    records: ["Return load", "Inspection", "Job card"],
  },
  {
    title: "Invoice & profit",
    team: "Accounts",
    description:
      "The customer is invoiced at the contract rate, the driver settled and agent bills matched. Trip profit is reported in US dollars.",
    records: ["Invoice", "Driver settlement", "Trip profit"],
  },
];

export type Capability = {
  id: "orders" | "compliance" | "fuel" | "tracking" | "workshop" | "costs" | "invoicing";
  tab: string;
  title: string;
  summary: string;
  points: string[];
  guide?: { href: string; label: string };
  note?: string;
};

export const capabilities: Capability[] = [
  {
    id: "orders",
    tab: "Orders & nomination",
    title: "Customer orders, contracts and truck nomination",
    summary:
      "Each customer order carries its contract, route and rate, and the operations team nominates trucks against it.",
    points: [
      "Contract, route and rate held on every order",
      "Freight rates per litre, per ton, per kilometre or per trip",
      "Own and hired trucks nominated against the order",
      "For fuel cargo: litres nominated, loaded and received, and trucks still on the road",
    ],
  },
  {
    id: "compliance",
    tab: "Dispatch checks",
    title: "Document checks before dispatch",
    summary:
      "An expired document is easier to deal with in the yard than at the border. The system checks drivers, trucks and trailers before a truck leaves.",
    points: [
      "Driver's licence, and passport for cross-border trips",
      "Licences, insurance and permits of the truck and its trailers",
      "Dispatch blocked if any document expires before the trip ends",
      "A manager can release the truck, but must write the reason, and it stays on the trip",
    ],
  },
  {
    id: "fuel",
    tab: "Fuel control",
    title: "Fuel control in litres",
    summary:
      "Each route has a fuel allowance and planned filling stops. Fuel orders are issued against that plan, and every receipt is compared with its order.",
    points: [
      "Fuel allowance and filling stops set for each route",
      "Fuel orders issued from the plan; extra litres need approval",
      "Each receipt checked against its order before the supplier's bill",
      "Verified fuel records become draft supplier bills in Odoo",
      "Litres used compared by truck, route and driver",
    ],
    guide: { href: "/blog/truck-fuel-control", label: "How to control fuel on long-haul trucks" },
  },
  {
    id: "tracking",
    tab: "Tracking & borders",
    title: "Tracking, borders and time at each stage",
    summary:
      "See trucks on a live map, trucks waiting at borders, and trucks that have spent too long at any stage of the trip.",
    points: [
      "Live map of trucks on the road",
      "Trucks waiting at each border",
      "Stages that are over their allowed time, and who acts next",
      "Arrival and departure times recorded automatically from GPS",
      "Optional daily status email to customers",
    ],
    guide: { href: "/blog/cross-border-truck-tracking", label: "Tracking cross-border trips from Dar es Salaam" },
    note: "Automatic positions need a tracking provider that offers an API. We confirm this with your provider at the start of the project.",
  },
  {
    id: "workshop",
    tab: "Workshop & tyres",
    title: "Workshop, spare parts and tyres",
    summary:
      "Inspections follow a checklist, defects go onto a job card, and the job card requests parts from the store.",
    points: [
      "Checklist inspections; defects go onto a job card",
      "Job cards request parts from the store; out-of-stock items go to purchasing",
      "Tyres tracked by serial number and wheel position",
      "Kilometres covered and cost per kilometre for each tyre",
      "A truck that failed inspection cannot be dispatched until repaired or a manager accepts the risk in writing",
    ],
  },
  {
    id: "costs",
    tab: "Agents & drivers",
    title: "Clearing agents, drivers and trip costs",
    summary:
      "Clearing agent orders are raised from the trip, and each driver has an account, so every cost lands on the trip it belongs to.",
    points: [
      "Purchase orders for clearing agents raised from the trip",
      "Agent bills compared with their orders, so a charge is not paid twice",
      "A driver account showing cash spent from their own pocket and what they owe",
      "Driver settlement that works out the difference",
    ],
  },
  {
    id: "invoicing",
    tab: "Invoicing & profit",
    title: "Invoicing and profit per trip",
    summary:
      "Customer invoices are created at the contract rate, from the quantity actually loaded or delivered.",
    points: [
      "Invoices at the contract rate, from loaded or delivered quantity",
      "Report of trips completed but not yet invoiced",
      "Revenue, fuel, agent, driver and other costs for each trip",
      "Everything shown in US dollars, even when costs were paid in shillings, kwacha or francs",
    ],
    guide: { href: "/blog/truck-trip-profit", label: "How to work out the profit of a truck trip" },
  },
];

export type Audience = {
  title: string;
  description: string;
  points: string[];
  photo: Photo;
};

export const audiences: Audience[] = [
  {
    title: "Fuel transporters",
    description: "Every litre accounted for, from the loading depot to the customer's tank.",
    points: [
      "Volumes at 20°C for each compartment",
      "Seal numbers and allowable loss",
      "Litres nominated, loaded and received per order",
      "A case for every shortage, with a decision on who pays",
    ],
    photo: logisticsPhotos.fuelTanker,
  },
  {
    title: "General cargo, container and flatbed operators",
    description: "Loads planned by weight or unit, with return cargo on the same trip.",
    points: ["Loads by ton or unit", "Up to two trailers per truck", "Return loads on the same trip"],
    photo: logisticsPhotos.semiTrailer,
  },
  {
    title: "Fleets that mix own and hired trucks",
    description: "One plan for the whole operation, whoever owns the truck.",
    points: ["Own and hired trucks planned in the same place", "Hired trucks clearly marked"],
    photo: logisticsPhotos.truckFleet,
  },
];

export const fleetComparison = [
  { feature: "Vehicle register, contracts and service costs", fleet: true, tms: true },
  { feature: "Trips from customer order to invoice", fleet: false, tms: true },
  { feature: "Border crossings and time at each stage", fleet: false, tms: true },
  { feature: "Fuel orders checked against receipts", fleet: false, tms: true },
  { feature: "Loaded and delivered quantities", fleet: false, tms: true },
] as const;

export const integrations = [
  { app: "Fleet", role: "Vehicle register for trucks and trailers" },
  { app: "Sales", role: "Customer orders, contracts and rates" },
  { app: "Purchase", role: "Clearing agent orders and spare parts" },
  { app: "Inventory", role: "Spare parts store for job cards" },
  { app: "Employees", role: "Drivers and their documents" },
  { app: "Accounting", role: "Supplier bills, invoices and currencies" },
  { app: "Approvals", role: "Fuel and expense approvals" },
] as const;

export const implementationSteps = [
  { title: "Map how a trip runs today", description: "We sit with your operations, fuel, workshop and finance teams." },
  { title: "Load your data", description: "Trucks, trailers, drivers, routes, borders, rates and fuel allowances." },
  { title: "Test on real trips", description: "Your team tests the system on real trips, and we adjust it to what they find." },
  { title: "Train and go live", description: "Each department is trained on the screens it will use." },
  { title: "Support after go-live", description: "We stay available for support and improvements." },
] as const;

export const tmsFaqs = [
  {
    question: "Can Odoo run a trucking company?",
    answer:
      "Yes. Standard Odoo covers accounting, sales, purchasing, stock and a vehicle register. Trips, fuel orders and border tracking need additional modules, and those are what we have built.",
  },
  {
    question: "Will it work with the GPS trackers we already have?",
    answer:
      "It can if your tracking provider offers an API, which is a way for two systems to exchange data. We check this with your provider at the start of the project.",
  },
  {
    question: "Can we start with only part of the system?",
    answer:
      "Yes. You could begin with trips, fuel and invoicing, then add tracking and the workshop once the first part is running well.",
  },
  {
    question: "Which edition of Odoo does it need?",
    answer: "Odoo Enterprise, because fuel and expense approvals use the Approvals app that comes with it.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on the number of users, the departments involved and how much existing data has to be moved. The first consultation is free, and we quote once we have seen how your trips run.",
  },
] as const;
