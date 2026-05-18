import { createFileRoute } from "@tanstack/react-router";
import {
  Eye, Brain, LayoutDashboard, Plug, Cloud, LifeBuoy,
} from "lucide-react";
import { HeroBanner } from "@/components/common/HeroBanner";
import { TwoColumnSection } from "@/components/common/TwoColumnSection";
import { CTASection } from "@/components/common/CTASection";
import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { IconCard } from "@/components/common/IconCard";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works | Smart Oil & Digital Energy Solutions" },
      { name: "description", content: "From onboarding and IoT hardware installation to cloud dashboards, AI monitoring, and ongoing support — see how the Smart Oil platform works end-to-end." },
      { property: "og:title", content: "How It Works | Smart Oil" },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

function HowItWorks() {
  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=80"
        title="How Smart Oil & Digital Energy Solutions Works"
        subtitle="From client onboarding and IoT hardware installation to AI-powered monitoring and cloud-based dashboards, our platform provides complete operational visibility for industrial fuel and energy infrastructure."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />

      <TwoColumnSection
        eyebrow="Our Process"
        title="A Complete Industrial Monitoring Workflow"
        description={
          <>
            <p>
              Smart Oil combines industrial hardware, cloud software, AI algorithms, and operational
              analytics into one unified platform — built specifically for fuel and energy monitoring.
            </p>
            <p className="mt-3">
              Every deployment follows the same proven workflow: client onboarding, IoT hardware installation,
              cloud data management, AI monitoring, and ongoing maintenance.
            </p>
          </>
        }
        image="https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1400&q=80"
        ctaLabel="Explore Solutions"
        ctaTo="/solutions"
      />

      <TwoColumnSection
        number="01"
        title="Step 1 — Client Onboarding & Asset Registration"
        description="Each engagement begins with a structured onboarding process to capture every asset, site, and operational detail that will be monitored on the platform."
        features={[
          "Company details and stakeholder access",
          "Site locations and geofencing setup",
          "Tank and asset inventory registration",
          "Sensor installation planning",
          "Billing and subscription configuration",
          "Maintenance history import",
        ]}
        image="https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1400&q=80"
        reverse
        ctaLabel="Request Consultation"
        ctaTo="/contact"
        background="soft"
      />

      <TwoColumnSection
        number="02"
        title="Step 2 — IoT Hardware Installation"
        description="Certified field technicians install industrial-grade IoT sensors on your tanks, pumps, and pipelines — all calibrated and remotely configurable from the cloud."
        features={[
          "Tank-level sensors with high accuracy",
          "Fuel movement monitoring",
          "Pressure and temperature conditions",
          "Flow-rate measurement",
          "Pump operation telemetry",
          "Site activity and access sensors",
        ]}
        image="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1400&q=80"
        ctaLabel="Book a Demo"
        ctaTo="/book-demo"
      />

      <TwoColumnSection
        number="03"
        title="Step 3 — Cloud Dashboard & Data Management"
        description="All sensor data streams into the Smart Oil SaaS dashboard — a single source of truth for assets, billing, reports, customers, maintenance, and support."
        features={[
          "Real-time dashboards across all assets",
          "Asset management and inventory",
          "Billing and payment tracking",
          "Reporting and analytics",
          "Customer onboarding management",
          "Maintenance records",
          "Technical support tracking",
        ]}
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80"
        reverse
        ctaLabel="View Solutions"
        ctaTo="/solutions"
        background="soft"
      />

      <TwoColumnSection
        number="04"
        title="Step 4 — AI Monitoring & Intelligent Alerts"
        description={
          <>
            <p>AI algorithms continuously analyze operational data to detect anomalies the moment they appear.</p>
            <p className="mt-3 font-semibold text-brand-navy">Detection includes:</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <li>• Sudden fuel drops</li>
              <li>• Pressure changes</li>
              <li>• After-hours activity</li>
              <li>• Unauthorized access</li>
              <li>• Consumption mismatches</li>
              <li>• Repeated irregularities</li>
            </ul>
            <p className="mt-4 font-semibold text-brand-navy">Alerts delivered via:</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <li>• Dashboard</li>
              <li>• Email</li>
              <li>• SMS</li>
              <li>• Mobile push</li>
            </ul>
          </>
        }
        image="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1400&q=80"
        ctaLabel="Request Service"
        ctaTo="/contact"
      />

      <TwoColumnSection
        number="05"
        title="Step 5 — Reporting, Maintenance & Ongoing Support"
        description="The relationship doesn't end at deployment — our team provides continuous support, system maintenance, and platform updates so operations stay smooth long term."
        features={[
          "Ongoing technical support",
          "Scheduled system maintenance",
          "Monitoring assistance",
          "Continuous software updates",
          "Dedicated customer support",
        ]}
        image="https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1400&q=80"
        reverse
        ctaLabel="Contact Our Team"
        ctaTo="/contact"
        background="soft"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Why It Matters</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Why Businesses Choose Smart Oil</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Eye, title: "Real-Time Operational Visibility", description: "Live data 24/7 across all assets." },
              { icon: Brain, title: "AI-Powered Monitoring", description: "Smart algorithms that flag anomalies early." },
              { icon: LayoutDashboard, title: "Centralized SaaS Dashboard", description: "All assets, reports, and billing in one place." },
              { icon: Plug, title: "Industrial IoT Integration", description: "Works with legacy and modern infrastructure." },
              { icon: Cloud, title: "Scalable Infrastructure", description: "From one site to nationwide deployments." },
              { icon: LifeBuoy, title: "Ongoing Technical Support", description: "Canadian-based long-term partnership." },
            ].map((c, i) => (
              <IconCard key={c.title} {...c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
