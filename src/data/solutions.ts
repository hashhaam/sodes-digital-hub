import {
  Activity, LayoutDashboard, ShieldAlert, Plug, Wrench, BarChart3,
  type LucideIcon,
} from "lucide-react";

export type Solution = {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  short: string;
  icon: LucideIcon;
  description: string;
  features: string[];
  image: string;
};

export const solutions: Solution[] = [
  {
    slug: "smart-monitoring",
    number: "01",
    eyebrow: "Real-Time Visibility",
    title: "Smart Monitoring System",
    short: "Real-time tank, pump, and pipeline monitoring with continuous data collection.",
    icon: Activity,
    description:
      "Industrial-grade IoT sensors deployed across tanks, pumps, and pipelines stream live operational data to the cloud — giving you complete visibility into every asset without setting foot on site.",
    features: [
      "IoT sensors for tanks, pumps and pipelines",
      "Continuous real-time data streaming",
      "Remote site visibility from anywhere",
      "Operational alerts on configurable thresholds",
      "Hardware engineered for harsh environments",
    ],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "saas-dashboard",
    number: "02",
    eyebrow: "Cloud Platform",
    title: "SaaS Dashboard",
    short: "Centralized cloud platform to monitor assets, billing, reports and operations.",
    icon: LayoutDashboard,
    description:
      "One centralized SaaS platform consolidates tank levels, billing, reports, and maintenance logs into a single source of truth — accessible from desktop and mobile, anywhere.",
    features: [
      "Tank levels, billing & reporting in one place",
      "Maintenance logs and audit trails",
      "Desktop and mobile access",
      "Role-based user permissions",
      "Exportable reports and analytics",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "fuel-theft-detection",
    number: "03",
    eyebrow: "AI Security",
    title: "Fuel Theft Detection",
    short: "AI-powered detection of unauthorized fuel movement, leaks and irregular activity.",
    icon: ShieldAlert,
    description:
      "AI anomaly detection continuously analyzes fuel movement patterns and flags after-hours activity, sudden drops, and irregular consumption before losses escalate.",
    features: [
      "AI anomaly detection on fuel patterns",
      "After-hours and weekend alerts",
      "Sudden-drop detection",
      "Security notifications via SMS, email & app",
      "Audit-ready event logs",
    ],
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "custom-integration",
    number: "04",
    eyebrow: "Tailored Systems",
    title: "Custom Integration",
    short: "Tailored hardware/software integration with legacy and modern systems.",
    icon: Plug,
    description:
      "Our engineering team designs tailored integrations that bridge legacy hardware and modern software — so your existing infrastructure works seamlessly with the Smart Oil platform.",
    features: [
      "Legacy system compatibility",
      "API-friendly architecture",
      "Custom hardware fabrication",
      "ERP, billing & accounting integrations",
      "Phased rollout & migration support",
    ],
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "maintenance-support",
    number: "05",
    eyebrow: "Long-Term Partnership",
    title: "Maintenance & Support",
    short: "Ongoing technical support, system maintenance, and software updates.",
    icon: Wrench,
    description:
      "Long after deployment, our Canadian-based team provides ongoing maintenance, monitoring assistance, and software updates — a partnership, not just an installation.",
    features: [
      "Ongoing technical support",
      "Scheduled system maintenance",
      "24/7 monitoring assistance",
      "Continuous software updates",
      "Dedicated customer success contact",
    ],
    image:
      "https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "operational-analytics",
    number: "06",
    eyebrow: "Smarter Decisions",
    title: "Operational Analytics",
    short: "Insights, reports and trend analysis for smarter decision-making.",
    icon: BarChart3,
    description:
      "Turn raw sensor data into actionable insight with trend analysis, custom reports and benchmark dashboards built for operations managers and executives.",
    features: [
      "Custom KPI dashboards",
      "Trend & benchmark analysis",
      "Scheduled executive reports",
      "Predictive consumption modelling",
      "Compliance & audit support",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
  },
];
