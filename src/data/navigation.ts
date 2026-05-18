import {
  Activity, LayoutDashboard, ShieldAlert, Plug, Wrench, Grid3x3,
  Fuel, Truck, Warehouse, Factory, HardHat, Cog, Building2,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const solutionsNav: NavItem[] = [
  { slug: "smart-monitoring", title: "Smart Monitoring System", description: "Real-time tank & sensor monitoring", icon: Activity },
  { slug: "saas-dashboard", title: "SaaS Dashboard", description: "Centralized cloud control platform", icon: LayoutDashboard },
  { slug: "fuel-theft-detection", title: "Fuel Theft Detection", description: "AI-powered anomaly alerts", icon: ShieldAlert },
  { slug: "custom-integration", title: "Custom Integration", description: "Tailored IoT integrations", icon: Plug },
  { slug: "maintenance-support", title: "Maintenance & Support", description: "Ongoing technical assistance", icon: Wrench },
  { slug: "all", title: "All Solutions", description: "Browse the full catalog", icon: Grid3x3 },
];

export const industriesNav: NavItem[] = [
  { slug: "oil-gas", title: "Oil & Gas", description: "Upstream, midstream & downstream", icon: Fuel },
  { slug: "transportation", title: "Transportation & Logistics", description: "Fleet & depot fuel tracking", icon: Truck },
  { slug: "fuel-depots", title: "Fuel Depots", description: "Inventory & dispense oversight", icon: Warehouse },
  { slug: "refineries", title: "Refineries", description: "Process visibility & analytics", icon: Factory },
  { slug: "construction", title: "Construction Sites", description: "On-site fuel security", icon: HardHat },
  { slug: "industrial", title: "Industrial Operations", description: "End-to-end asset monitoring", icon: Cog },
  { slug: "government", title: "Government & Municipal", description: "Public-sector fleet oversight", icon: Building2 },
];
