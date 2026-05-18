import { motion } from "framer-motion";
import { CircuitBg } from "./CircuitBg";
import { GradientButton, OutlineButton } from "./Buttons";

type CTA = { label: string; to: string };

type Props = {
  image: string;
  title: string;
  subtitle: string;
  primary?: CTA;
  secondary?: CTA;
};

export function HeroBanner({ image, title, subtitle, primary, secondary }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy-deep/95 via-brand-navy/90 to-brand-navy-deep/95" />
      <CircuitBg opacity={0.07} />
      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] text-balance">
            {title}
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl leading-relaxed">{subtitle}</p>
          {(primary || secondary) && (
            <div className="mt-9 flex flex-wrap gap-4">
              {primary && <GradientButton to={primary.to}>{primary.label}</GradientButton>}
              {secondary && (
                <OutlineButton to={secondary.to} light>
                  {secondary.label}
                </OutlineButton>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
