import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone, Clock, Linkedin, Twitter, Facebook } from "lucide-react";
import { CircuitBg } from "@/components/common/CircuitBg";

const quickLinks = [
  ["Home", "/"],
  ["Solutions", "/solutions"],
  ["Industries", "/industries"],
  ["How It Works", "/how-it-works"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Book a Demo", "/book-demo"],
] as const;

const solutionLinks = [
  "Smart Monitoring System",
  "SaaS Dashboard",
  "Fuel Theft Detection",
  "Custom Integration",
  "Maintenance & Support",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy-deep text-white">
      <CircuitBg opacity={0.05} />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt="SODES"
                className="h-10 w-10 object-contain"
                onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
              />
              <div className="font-display font-bold text-white text-lg">Smart Oil</div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Industrial IoT &amp; AI energy monitoring solutions, built in Calgary for businesses across Canada.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Facebook].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80 hover:bg-brand-blue hover:border-brand-blue hover:text-white transition-colors"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to as never}
                    className="text-sm text-white/70 hover:text-brand-blue transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">
              Solutions
            </h3>
            <ul className="space-y-3">
              {solutionLinks.map((l) => (
                <li key={l}>
                  <Link to="/solutions" className="text-sm text-white/70 hover:text-brand-blue transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <span>Unit 59, 3016 5th Ave NE, Calgary, AB, T2A 6K4</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <a href="mailto:info@sodestech.com" className="hover:text-brand-blue">
                  info@sodestech.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <a href="tel:+15878505509" className="hover:text-brand-blue">
                  +1 587-850-5509
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <span>Mon – Fri, 9:00 AM – 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-10 h-px bg-brand-gold/30" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>© 2025 Smart Oil &amp; Digital Energy Solutions — All Rights Reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-brand-blue">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue">Terms of Service</a>
          </div>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-white/40">
          Smart Oil &amp; Digital Energy Solutions is a Calgary-based industrial IoT and AI technology company providing real-time fuel monitoring systems, SaaS dashboards, fuel theft detection, custom integration, operational analytics, and industrial monitoring solutions across Canada.
        </p>
      </div>
    </footer>
  );
}
