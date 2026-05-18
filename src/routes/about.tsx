import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  UserPlus, Cpu, LayoutDashboard, Brain, Wrench,
  MapPin, Layers, Cloud, Eye, LifeBuoy,
} from "lucide-react";
import { HeroBanner } from "@/components/common/HeroBanner";
import { TwoColumnSection } from "@/components/common/TwoColumnSection";
import { CTASection } from "@/components/common/CTASection";
import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { IconCard } from "@/components/common/IconCard";
import { CircuitBg } from "@/components/common/CircuitBg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Smart Oil & Digital Energy Solutions" },
      { name: "description", content: "Calgary-based industrial IoT & energy technology company combining engineering and software expertise to modernize fuel monitoring across Canada." },
      { property: "og:title", content: "About | Smart Oil" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const operations = [
  { icon: UserPlus, title: "Client Acquisition & Onboarding", description: "Discovery, site planning, and full account setup." },
  { icon: Cpu, title: "Hardware Installation", description: "Field deployment of industrial-grade IoT sensors." },
  { icon: LayoutDashboard, title: "SaaS Platform & Database", description: "Cloud platform that consolidates every operational data point." },
  { icon: Brain, title: "AI Monitoring & Alerts", description: "Continuous anomaly detection and intelligent alerting." },
  { icon: Wrench, title: "Maintenance & Operational Support", description: "Ongoing maintenance, updates, and customer success." },
];

const whyUs = [
  { icon: MapPin, title: "Calgary-Based Canadian Company", description: "Local presence and deep Canadian industrial expertise." },
  { icon: Layers, title: "Industrial + IT Expertise", description: "Engineering and software under one roof." },
  { icon: Brain, title: "AI-Powered Monitoring Systems", description: "Smart algorithms that learn your operations." },
  { icon: Cloud, title: "Scalable SaaS Platform", description: "Grows with your business — site to nation." },
  { icon: Eye, title: "Real-Time Operational Visibility", description: "Live data 24/7 across every asset." },
  { icon: LifeBuoy, title: "Ongoing Maintenance & Support", description: "Long-term partner, not a one-time vendor." },
];

function AboutPage() {
  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2000&q=80"
        title="About Smart Oil & Digital Energy Solutions"
        subtitle="Smart Oil & Digital Energy Solutions is a Calgary-based industrial IoT and energy technology company helping businesses modernize fuel monitoring, operational visibility, and industrial asset management through AI-powered systems and cloud-based software platforms."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />

      <TwoColumnSection
        eyebrow="Who We Are"
        title="Modern Industrial Monitoring & Digital Energy Solutions"
        description={
          <>
            <p>
              Founded in Calgary, Smart Oil is dedicated to bringing modern intelligence to industrial
              fuel and energy operations. We design and deploy real-time monitoring systems, AI-powered
              alerts, and cloud-based dashboards purpose-built for the challenges of industrial assets.
            </p>
            <p className="mt-3">
              We serve oil & gas, transportation, fuel depots, refineries, construction, industrial
              operations, and government clients across Canada — from single sites to nationwide rollouts.
            </p>
          </>
        }
        image="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1400&q=80"
        ctaLabel="Learn About Our Solutions"
        ctaTo="/solutions"
      />

      {/* Operations cards */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>How We Operate</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">How Our Business Operates</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operations.map((o, i) => (
              <IconCard key={o.title} {...o} index={i} />
            ))}
          </div>
        </div>
      </section>

      <TwoColumnSection
        eyebrow="Our Expertise"
        title="Engineering + Technology Expertise"
        description={
          <>
            <p>
              Smart Oil is led by a founder team that combines industrial field engineering and
              advanced software development under one roof — a husband-and-wife duo with complementary
              expertise across hardware and software.
            </p>
            <p className="mt-3">
              One side brings deep industrial engineering and field operations experience. The other
              brings software, AI, automation, and cloud platform design. Together, they deliver
              end-to-end industrial monitoring solutions.
            </p>
          </>
        }
        image="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80"
        reverse
        background="white"
      />

      {/* Mission */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <div className="flex justify-center"><SectionEyebrow>Our Mission</SectionEyebrow></div>
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Our Mission</h2>
          <p className="mt-6 text-lg text-neutral-text leading-relaxed">
            To modernize fuel and energy operations across Canada through intelligent monitoring —
            giving industrial operators the real-time visibility, AI insight, and operational
            control needed to run safer, leaner, more accountable businesses.
          </p>
          <div className="mt-8">
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/25"
            >
              Contact Our Team
            </motion.a>
          </div>
        </div>
      </section>

      {/* Vision (dark) */}
      <section className="relative overflow-hidden bg-gradient-navy">
        <CircuitBg opacity={0.1} />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <div className="flex justify-center"><SectionEyebrow light>Our Vision</SectionEyebrow></div>
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-white">Our Vision</h2>
          <p className="mt-6 text-lg text-white/80 leading-relaxed">
            To become Canada's most trusted industrial technology partner — the team operators call
            first when they need real-time monitoring, AI insight, and SaaS dashboards built for
            harsh, high-stakes environments.
          </p>
          <p className="mt-4 text-lg text-white/80 leading-relaxed">
            We're building the digital backbone for modern industrial infrastructure: scalable,
            secure, and engineered for the long haul.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Why Us</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Why Businesses Choose Smart Oil</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((w, i) => <IconCard key={w.title} {...w} index={i} />)}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
