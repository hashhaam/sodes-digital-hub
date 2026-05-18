import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { solutionsNav, industriesNav } from "@/data/navigation";
import { motion, AnimatePresence } from "framer-motion";

const mainLinks = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to as never}
      activeOptions={{ exact: to === "/" }}
      className="group relative text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors py-2"
      activeProps={{ className: "text-brand-blue" }}
    >
      {label}
      <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-brand-gold transition-all duration-200 group-hover:w-full" />
    </Link>
  );
}

function MegaMenu({
  label,
  items,
  basePath,
}: {
  label: string;
  items: typeof solutionsNav;
  basePath: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors py-2"
        aria-expanded={open}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-brand-gold transition-all duration-200 group-hover:w-full" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[640px]"
          >
            <div className="rounded-2xl border border-neutral-border bg-white shadow-2xl p-3 grid grid-cols-2 gap-1">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  to={basePath as never}
                  className="group/item flex items-start gap-3 rounded-xl p-3 hover:bg-neutral-soft transition-colors"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue group-hover/item:bg-brand-blue group-hover/item:text-white transition-colors">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-brand-navy">{item.title}</div>
                    <div className="text-xs text-neutral-muted mt-0.5">{item.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-sm border-b border-neutral-border"
          : "bg-white/0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Smart Oil & Digital Energy Solutions"
            className="h-10 w-10 object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <div className="leading-tight">
            <div className="font-display font-bold text-brand-navy text-base">Smart Oil</div>
            <div className="text-[10px] uppercase tracking-widest text-neutral-muted">
              Digital Energy
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <NavLink to="/" label="Home" />
          <MegaMenu label="Solutions" items={solutionsNav} basePath="/solutions" />
          <MegaMenu label="Industries" items={industriesNav} basePath="/industries" />
          <NavLink to="/how-it-works" label="How It Works" />
          <NavLink to="/about" label="About Us" />
          <NavLink to="/contact" label="Contact Us" />
        </nav>

        <Link
          to="/book-demo"
          className="hidden lg:inline-flex group items-center gap-2 rounded-xl bg-gradient-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/40 transition-all"
        >
          Book a Demo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-navy"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] sm:w-[420px] overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <div className="font-display font-bold text-brand-navy">Smart Oil</div>
              <button
                onClick={() => setMobileOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {mainLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to as never}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-lg text-base font-semibold text-brand-navy hover:bg-neutral-soft"
                >
                  {l.label}
                </Link>
              ))}
              <Accordion type="multiple" className="w-full">
                <AccordionItem value="sol" className="border-none">
                  <AccordionTrigger className="px-3 text-base font-semibold text-brand-navy hover:no-underline">
                    Solutions
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-1 pl-3">
                      {solutionsNav.map((s) => (
                        <Link
                          key={s.slug}
                          to="/solutions"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 py-2 text-sm text-neutral-text hover:text-brand-blue"
                        >
                          <s.icon className="h-4 w-4 text-brand-blue" />
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="ind" className="border-none">
                  <AccordionTrigger className="px-3 text-base font-semibold text-brand-navy hover:no-underline">
                    Industries
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-1 pl-3">
                      {industriesNav.map((s) => (
                        <Link
                          key={s.slug}
                          to="/industries"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 py-2 text-sm text-neutral-text hover:text-brand-blue"
                        >
                          <s.icon className="h-4 w-4 text-brand-blue" />
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </nav>
            <Link
              to="/book-demo"
              onClick={() => setMobileOpen(false)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-blue py-3.5 text-sm font-semibold text-white"
            >
              Book a Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
