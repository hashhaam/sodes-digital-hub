import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircuitBg } from "@/components/common/CircuitBg";
import { GradientButton, OutlineButton } from "@/components/common/Buttons";
import {
  LineChart, Line, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip,
} from "recharts";
import { TrendingDown, Gauge, ShieldX, AlertTriangle } from "lucide-react";

const chartData = Array.from({ length: 12 }).map((_, i) => ({
  name: `${i + 1}`,
  v: 60 + Math.sin(i / 1.7) * 18 + Math.random() * 8,
  b: 30 + Math.cos(i / 2) * 12 + Math.random() * 6,
}));

function DashboardMock() {
  return (
    <div className="glass-card rounded-2xl p-5 w-full">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs text-white/70 uppercase tracking-wider">Live · Site A-12</div>
        <div className="flex gap-1.5">
          {["#22c55e", "#f59e0b", "#ef4444"].map((c) => (
            <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          ["Tank #1", "84%"],
          ["Flow", "42 L/m"],
          ["Pressure", "3.2 bar"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/5 p-2.5">
            <div className="text-[10px] text-white/60 uppercase">{k}</div>
            <div className="text-white text-base font-semibold">{v}</div>
          </div>
        ))}
      </div>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="v" stroke="#4FB8FF" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="b" stroke="#F0C040" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AlertsMock() {
  const alerts = [
    { i: TrendingDown, t: "Sudden fuel drop · Tank #4", c: "#ef4444", time: "2m ago" },
    { i: Gauge, t: "Pressure fluctuation · Pump B", c: "#f59e0b", time: "9m ago" },
    { i: ShieldX, t: "Unauthorized access · Depot 3", c: "#ef4444", time: "21m ago" },
    { i: AlertTriangle, t: "Consumption variance · Fleet 12", c: "#f59e0b", time: "34m ago" },
  ];
  return (
    <div className="glass-card rounded-2xl p-5 w-full">
      <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Live Alerts</div>
      <ul className="space-y-2">
        {alerts.map((a, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 * idx, duration: 0.4 }}
            className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5"
          >
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full"
              style={{ background: `${a.c}22`, color: a.c }}
            >
              <a.i className="h-3.5 w-3.5" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-white truncate">{a.t}</div>
            </div>
            <div className="text-[11px] text-white/50">{a.time}</div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function StatsMock() {
  const stats = [
    ["Active Tanks", "142"],
    ["Alerts Today", "7"],
    ["Fuel Tracked", "2.4M L"],
    ["Uptime", "99.9%"],
  ];
  return (
    <div className="glass-card rounded-2xl p-5 w-full">
      <div className="grid grid-cols-2 gap-3 mb-3">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/5 p-3">
            <div className="text-[10px] text-white/60 uppercase">{k}</div>
            <div className="text-white text-xl font-bold mt-0.5">{v}</div>
          </div>
        ))}
      </div>
      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" hide />
            <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} contentStyle={{ background: "#0A1F44", border: 0, borderRadius: 8 }} />
            <Bar dataKey="v" fill="#1E9BFF" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const slides = [
  {
    bg: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2000&q=80",
    title: "Smart Fuel & Energy Monitoring Solutions for Modern Industrial Operations",
    subtitle:
      "Real-time tank monitoring, AI-powered fuel theft detection, cloud dashboards, operational analytics, and industrial IoT systems for oil, fuel, transportation, depot, refinery, construction, and industrial companies across Canada.",
    p: { label: "Book a Demo", to: "/book-demo" },
    s: { label: "Explore Solutions", to: "/solutions" },
    visual: <DashboardMock />,
  },
  {
    bg: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=2000&q=80",
    title: "AI-Powered Fuel Theft Detection & Smart Operational Alerts",
    subtitle:
      "Detect unusual fuel movement, pressure changes, after-hours activity, leaks, and abnormal consumption patterns using intelligent monitoring systems.",
    p: { label: "View Platform", to: "/solutions" },
    s: { label: "Contact Our Team", to: "/contact" },
    visual: <AlertsMock />,
  },
  {
    bg: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=80",
    title: "One Centralized SaaS Dashboard for Complete Asset Visibility",
    subtitle:
      "Monitor tanks, pumps, sensors, gateways, pipelines, billing records, maintenance logs, and operational reports through one cloud-based dashboard platform.",
    p: { label: "Request Demo", to: "/book-demo" },
    s: { label: "How It Works", to: "/how-it-works" },
    visual: <StatsMock />,
  },
];

export function HeroSlideshow() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const s = slides[i];

  return (
    <section
      className="relative overflow-hidden min-h-[88vh] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${s.bg})` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy-deep/95 via-brand-navy/85 to-brand-navy-deep/95" />
      <CircuitBg opacity={0.08} />

      <div className="relative mx-auto max-w-7xl px-6 py-20 w-full">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${i}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <h1 className="font-display text-4xl md:text-5xl lg:text-[4.2rem] font-bold text-white leading-[1.05] text-balance">
                {s.title}
              </h1>
              <p className="mt-6 text-lg text-white/80 max-w-2xl leading-relaxed">{s.subtitle}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <GradientButton to={s.p.to}>{s.p.label}</GradientButton>
                <OutlineButton to={s.s.to} light>
                  {s.s.label}
                </OutlineButton>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`vis-${i}`}
              initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
              animate={{ opacity: 1, scale: 1, rotate: -1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                {s.visual}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-8 bg-brand-gold" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
