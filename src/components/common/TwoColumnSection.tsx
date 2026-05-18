import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionEyebrow } from "./SectionEyebrow";
import { GradientButton } from "./Buttons";

type Props = {
  eyebrow?: string;
  number?: string;
  title: string;
  description: string | React.ReactNode;
  features?: string[];
  image: string;
  imageAlt?: string;
  reverse?: boolean;
  ctaLabel?: string;
  ctaTo?: string;
  background?: "white" | "soft";
};

export function TwoColumnSection({
  eyebrow,
  number,
  title,
  description,
  features,
  image,
  imageAlt = "",
  reverse,
  ctaLabel,
  ctaTo,
  background = "white",
}: Props) {
  return (
    <section className={background === "soft" ? "bg-neutral-soft" : "bg-white"}>
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            {number && (
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-gold bg-brand-navy text-white font-bold">
                {number}
              </div>
            )}
            {eyebrow && <SectionEyebrow className="mb-5">{eyebrow}</SectionEyebrow>}
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] text-balance">
              {title}
            </h2>
            <div className="mt-5 text-base md:text-lg leading-relaxed text-neutral-text">
              {description}
            </div>
            {features && (
              <ul className="mt-7 space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-blue" />
                    <span className="text-neutral-text">{f}</span>
                  </li>
                ))}
              </ul>
            )}
            {ctaLabel && ctaTo && (
              <div className="mt-8">
                <GradientButton to={ctaTo}>{ctaLabel}</GradientButton>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-blue opacity-10 rounded-3xl blur-2xl" />
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="relative w-full h-[420px] object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
