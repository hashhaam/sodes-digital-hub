import { motion } from "framer-motion";
import { CircuitBg } from "./CircuitBg";
import { GradientButton, OutlineButton } from "./Buttons";

type Props = {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export function CTASection({
  title = "Ready to Modernize Your Fuel & Energy Operations?",
  subtitle = "Book a consultation with Smart Oil & Digital Energy Solutions and discover how intelligent monitoring systems can improve visibility, reduce losses, and support operational efficiency.",
  primaryLabel = "Book a Demo",
  primaryTo = "/book-demo",
  secondaryLabel = "Contact Our Team",
  secondaryTo = "/contact",
}: Props) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy-deep/95 via-brand-navy/90 to-brand-navy-deep/85" />
      <CircuitBg opacity={0.08} />
      <div className="relative mx-auto max-w-3xl px-6 py-24 md:py-32 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-white text-balance"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-lg text-white/80 leading-relaxed"
        >
          {subtitle}
        </motion.p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <GradientButton to={primaryTo}>{primaryLabel}</GradientButton>
          <OutlineButton to={secondaryTo} light>
            {secondaryLabel}
          </OutlineButton>
        </div>
      </div>
    </section>
  );
}
