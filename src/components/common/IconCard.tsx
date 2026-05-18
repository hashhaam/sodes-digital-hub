import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  index?: number;
  variant?: "light" | "dark";
};

export function IconCard({ icon: Icon, title, description, href, index = 0, variant = "light" }: Props) {
  const isDark = variant === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
        isDark
          ? "glass-card hover:border-brand-blue/60"
          : "bg-white border border-neutral-border shadow-sm hover:shadow-xl"
      }`}
    >
      <div
        className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
          isDark
            ? "bg-brand-gold/15 text-brand-gold group-hover:bg-brand-gold/25"
            : "bg-gradient-to-br from-brand-gold/20 to-brand-gold/5 text-brand-gold group-hover:from-brand-gold/30 group-hover:to-brand-gold/10"
        }`}
      >
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-brand-navy"}`}>{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-white/70" : "text-neutral-muted"}`}>
        {description}
      </p>
      {href && (
        <Link
          to={href as never}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:gap-2.5 transition-all"
        >
          Learn More <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </motion.div>
  );
}
