import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity, LayoutDashboard, ShieldAlert, Plug, Wrench, BarChart3,
  UserPlus, Cpu, Database, Brain, BellRing,
  MapPin, Layers, Cloud, Eye, LifeBuoy,
  TrendingDown, Gauge, ShieldX, AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { IconCard } from "@/components/common/IconCard";
import { CTASection } from "@/components/common/CTASection";
import { CircuitBg } from "@/components/common/CircuitBg";
import { GradientButton, OutlineButton } from "@/components/common/Buttons";
import { StatsCounter } from "@/components/common/StatsCounter";
import { industries } from "@/data/industries";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Oil & Digital Energy Solutions | Industrial IoT & AI Fuel Monitoring" },
      { name: "description", content: "Real-time fuel monitoring, AI theft detection, SaaS dashboards and industrial IoT solutions from Calgary for businesses across Canada." },
      { property: "og:title", content: "Smart Oil & Digital Energy Solutions" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const coreSolutions = [
  { icon: Activity, title: "Smart Monitoring System", description: "Real-time tank, pump, and pipeline monitoring with continuous data collection." },
  { icon: LayoutDashboard, title: "SaaS Dashboard", description: "Centralized cloud-based platform to monitor assets, billing, reports, and operations." },
  { icon: ShieldAlert, title: "Fuel Theft Detection", description: "AI-powered detection of unauthorized fuel movement, leaks, and irregular activity." },
  { icon: Plug, title: "Custom Integration", description: "Tailored IoT and software integrations for your existing infrastructure." },
  { icon: Wrench, title: "Maintenance & Support", description: "Ongoing technical support, monitoring assistance, and software updates." },
  { icon: BarChart3, title: "Operational Analytics", description: "Insights, reports, and trend analysis for smarter decision-making." },
];

const steps = [
  { icon: UserPlus, title: "Onboarding", description: "Client setup, asset registration, and account creation." },
  { icon: Cpu, title: "Installation", description: "IoT sensors and devices deployed on tanks, pumps, pipelines." },
  { icon: Database, title: "Data Collection", description: "Continuous real-time monitoring data streams to the cloud." },
  { icon: Brain, title: "AI Monitoring", description: "Intelligent algorithms analyze patterns and detect anomalies." },
  { icon: BellRing, title: "Reports & Alerts", description: "Live dashboards, automated alerts, and operational reports." },
];

const whyUs = [
  { icon: MapPin, title: "Calgary-Based Canadian Company", description: "Local presence with deep understanding of Canadian industrial operations." },
  { icon: Layers, title: "Industrial + IT Expertise", description: "Combined engineering and software experience under one roof." },
  { icon: Brain, title: "AI-Powered Monitoring", description: "Smart algorithms that learn your operations and flag anomalies." },
  { icon: Cloud, title: "Scalable SaaS Platform", description: "Grows with your business — from one site to nationwide deployments." },
  { icon: Eye, title: "Real-Time Operational Visibility", description: "Live data 24/7 across all your assets and infrastructure." },
  { icon: LifeBuoy, title: "Ongoing Maintenance & Support", description: "Long-term partnership, not just an installation." },
];

const alertChips = [
  { icon: TrendingDown, label: "Sudden Fuel Drop", color: "#ef4444" },
  { icon: Gauge, label: "Pressure Change Detection", color: "#f59e0b" },
  { icon: ShieldX, label: "Unauthorized Access Alerts", color: "#ef4444" },
  { icon: BarChart3, label: "Consumption Mismatch", color: "#f59e0b" },
  { icon: AlertTriangle, label: "Repeated Irregular Activity", color: "#1E9BFF" },
];

const chartData = Array.from({ length: 14 }).map((_, i) => ({
  v: 50 + Math.sin(i / 1.5) * 22 + Math.random() * 8,
}));

function Home() {
  return (
    <>
      <HeroSlideshow />

      {/* Trust strip */}
      <div className="bg-neutral-soft border-y border-neutral-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-neutral-muted">
          <span className="text-xs uppercase tracking-widest">Trusted by industrial operators across Canada</span>
          {["NORTHWIND", "PETROFLEX", "CANENERGY", "MERIDIAN", "ARCTIC FUELS"].map((n) => (
            <span key={n} className="font-display font-semibold tracking-widest opacity-50">{n}</span>
          ))}
        </div>
      </div>

      {/* Company Introduction */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1400&q=80"
              alt="Industrial facility with monitoring"
              loading="lazy"
              className="w-full h-[480px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-4 md:right-6 w-64 glass-card bg-brand-navy-deep/80 rounded-2xl p-4">
              <div className="text-[10px] uppercase tracking-widest text-brand-gold-light">Live Monitoring</div>
              <div className="text-white font-semibold mt-1 text-sm">Site B-07 · Calgary</div>
              <div className="h-16 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <Line type="monotone" dataKey="v" stroke="#4FB8FF" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionEyebrow>About Smart Oil &amp; Digital Energy Solutions</SectionEyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] text-balance">
              Modern Industrial IoT &amp; AI Solutions for the Energy Sector
            </h2>
            <p className="mt-6 text-lg text-neutral-text leading-relaxed">
              Smart Oil &amp; Digital Energy Solutions is a Calgary-based Canadian energy technology
              company helping industrial operators monitor fuel assets in real time through IoT
              devices, AI-powered alerts, cloud software, operational dashboards, and intelligent
              monitoring systems.
            </p>
            <p className="mt-4 text-lg text-neutral-text leading-relaxed">
              The company combines engineering field knowledge with advanced software development,
              machine learning, automation, and industrial analytics.
            </p>
            <div className="mt-8">
              <GradientButton to="/about">Learn More About Us</GradientButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Solutions */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center">
              <SectionEyebrow>What We Offer</SectionEyebrow>
            </div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              Smart Monitoring &amp; Digital Energy Solutions
            </h2>
            <p className="mt-4 text-lg text-neutral-muted">
              Complete industrial monitoring systems designed for fuel, energy, transportation, and industrial operations.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreSolutions.map((s, i) => (
              <IconCard key={s.title} {...s} href="/solutions" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How the Platform Works */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center">
              <SectionEyebrow>Our Process</SectionEyebrow>
            </div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">How Smart Oil Works</h2>
            <p className="mt-4 text-lg text-neutral-muted">
              A complete digital workflow from installation to intelligent monitoring.
            </p>
          </div>
          <div className="mt-16 relative">
            <div className="hidden lg:block absolute top-9 left-[8%] right-[8%] h-px border-t-2 border-dashed border-brand-gold/50" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4 relative">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative h-[72px] w-[72px] flex items-center justify-center rounded-full bg-brand-navy text-white font-bold text-lg border-2 border-brand-gold shadow-lg">
                    {i + 1}
                  </div>
                  <div className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <step.icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm text-neutral-muted leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-14 flex justify-center">
            <GradientButton to="/how-it-works">See Full Workflow</GradientButton>
          </div>
        </div>
      </section>

      {/* Industries (dark) */}
      <section className="relative overflow-hidden bg-gradient-navy">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2000&q=80)" }}
        />
        <CircuitBg opacity={0.1} />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center">
              <SectionEyebrow light>Who We Serve</SectionEyebrow>
            </div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-white text-balance">
              Industries We Support
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Built for modern industrial operations across Canada.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <IconCard
                key={ind.slug}
                icon={ind.icon}
                title={ind.title}
                description={ind.short}
                href="/industries"
                index={i}
                variant="dark"
              />
            ))}
          </div>
        </div>
      </section>

      {/* AI Alerts */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionEyebrow>Intelligent Monitoring</SectionEyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              Intelligent AI Monitoring &amp; Automated Alerts
            </h2>
            <p className="mt-6 text-lg text-neutral-text leading-relaxed">
              The platform continuously analyzes operational data to detect unusual fuel activity, pressure changes,
              after-hours movement, abnormal consumption, equipment stress, and possible theft incidents.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {alertChips.map((c) => (
                <li
                  key={c.label}
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-soft border border-neutral-border px-3.5 py-1.5 text-sm"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  <c.icon className="h-3.5 w-3.5 text-neutral-text" />
                  <span className="text-neutral-text font-medium">{c.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <GradientButton to="/book-demo">Request Platform Demo</GradientButton>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-blue opacity-20 rounded-3xl blur-3xl" />
            <div className="relative rounded-2xl bg-brand-navy p-6 shadow-2xl">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[["Active", "142"], ["Alerts", "07"], ["Uptime", "99.9%"]].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white/5 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-white/60">{k}</div>
                    <div className="text-white text-xl font-bold mt-1">{v}</div>
                  </div>
                ))}
              </div>
              <div className="h-40 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <Line type="monotone" dataKey="v" stroke="#4FB8FF" strokeWidth={2.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/60 mb-2">Active Alerts</div>
              <ul className="space-y-2">
                {[
                  { c: "#ef4444", t: "Tank #4 · Drop -8%", time: "2m" },
                  { c: "#f59e0b", t: "Pump B · Pressure", time: "9m" },
                  { c: "#ef4444", t: "Depot 3 · Access", time: "21m" },
                ].map((a, i) => (
                  <li key={i} className="flex items-center gap-3 rounded-lg bg-white/5 p-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: a.c }} />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: a.c }} />
                    </span>
                    <span className="text-sm text-white flex-1">{a.t}</span>
                    <span className="text-xs text-white/50">{a.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Why Us</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Why Companies Choose Smart Oil</h2>
            <p className="mt-4 text-lg text-neutral-muted">
              A complete industrial monitoring partner — from hardware to AI to ongoing support.
            </p>
          </div>
          <div className="mt-12 mb-16 rounded-2xl bg-white shadow-sm border border-neutral-border p-8">
            <StatsCounter
              stats={[
                { value: 142, suffix: "+", label: "Active Monitoring Sites" },
                { value: 24, suffix: "/7", label: "Real-Time Coverage" },
                { value: 99.9, suffix: "%", label: "Platform Uptime", decimals: 1 },
                { value: 100, suffix: "%", label: "Canadian-Owned" },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((w, i) => (
              <IconCard key={w.title} {...w} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

// silence unused import warning if needed
export const _ = CheckCircle2;
