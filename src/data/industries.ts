import {
  Fuel, Truck, Warehouse, Factory, HardHat, Cog, Building2,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  short: string;
  icon: LucideIcon;
  description: string;
  challenges: string[];
  image: string;
};

export const industries: Industry[] = [
  {
    slug: "oil-gas",
    number: "01",
    eyebrow: "Upstream • Midstream • Downstream",
    title: "Oil & Gas",
    short: "Real-time tank monitoring, leak detection, and remote site visibility.",
    icon: Fuel,
    description:
      "Smart Oil supports oil and gas operators with real-time monitoring of tanks, pipelines, and remote facilities — reducing site visits and surfacing issues before they escalate.",
    challenges: [
      "Real-time tank level monitoring",
      "Leak detection and pressure alerts",
      "Remote site visibility across multiple locations",
      "Compliance-grade event logging",
      "Reduced unscheduled site visits",
    ],
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "transportation",
    number: "02",
    eyebrow: "Fleets & Distribution",
    title: "Transportation & Logistics",
    short: "Fuel tracking across fleets and depots with route-level data.",
    icon: Truck,
    description:
      "Track fuel use across vehicles, fleets, and distribution depots with a single dashboard, and identify operational losses with route- and driver-level analytics.",
    challenges: [
      "Fleet-wide fuel consumption tracking",
      "Depot dispense monitoring",
      "Route- and driver-level analytics",
      "Fuel-card and ERP integrations",
      "Loss-prevention reporting",
    ],
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "fuel-depots",
    number: "03",
    eyebrow: "Storage & Distribution",
    title: "Fuel Depots & Storage Facilities",
    short: "Inventory monitoring, dispense tracking, and theft prevention.",
    icon: Warehouse,
    description:
      "Continuous monitoring of every storage tank and dispense point lets depot operators reconcile inventory in real time and stop losses before they accumulate.",
    challenges: [
      "Continuous tank inventory monitoring",
      "Dispense-vs-sale reconciliation",
      "Theft and shrinkage prevention",
      "After-hours activity alerts",
      "Automated daily reports",
    ],
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "refineries",
    number: "04",
    eyebrow: "Process Industries",
    title: "Refineries & Industrial Operations",
    short: "Process visibility, sensor networks and operational analytics.",
    icon: Factory,
    description:
      "Bring sensor data from across the refinery into one platform with built-in analytics for process visibility, equipment health, and operational efficiency.",
    challenges: [
      "Cross-facility sensor networks",
      "Process visibility dashboards",
      "Equipment health monitoring",
      "Operational efficiency analytics",
      "Long-term trend benchmarking",
    ],
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "construction",
    number: "05",
    eyebrow: "Remote Sites",
    title: "Construction Sites",
    short: "On-site fuel security, equipment monitoring and after-hours alerts.",
    icon: HardHat,
    description:
      "Protect fuel and equipment on remote construction sites with after-hours monitoring, unauthorized-access alerts, and equipment utilization data.",
    challenges: [
      "On-site fuel security",
      "Equipment runtime monitoring",
      "After-hours and weekend alerts",
      "Project-level fuel reporting",
      "Multi-site rollups",
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "industrial",
    number: "06",
    eyebrow: "Plants & Facilities",
    title: "Industrial Operations",
    short: "End-to-end asset monitoring with predictive maintenance signals.",
    icon: Cog,
    description:
      "Monitor every fuel- and energy-consuming asset across your plant with predictive maintenance signals that catch issues before downtime.",
    challenges: [
      "End-to-end asset monitoring",
      "Predictive maintenance signals",
      "Energy consumption analytics",
      "Compliance reporting",
      "Centralized multi-plant view",
    ],
    image: "https://images.unsplash.com/photo-1581091870622-2c4d99e4d4d5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "government",
    number: "07",
    eyebrow: "Public Sector",
    title: "Government & Municipal",
    short: "Public-sector fleet fuel oversight, compliance reporting and audit trails.",
    icon: Building2,
    description:
      "Help municipalities and government agencies maintain transparent fuel oversight across public fleets with audit-ready reports and compliance dashboards.",
    challenges: [
      "Public-sector fleet fuel oversight",
      "Compliance reporting",
      "Tamper-evident audit trails",
      "Multi-department rollups",
      "Procurement-ready documentation",
    ],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80",
  },
];
