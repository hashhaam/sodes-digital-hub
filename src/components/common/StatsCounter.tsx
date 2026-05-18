import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

type Stat = { value: number; suffix?: string; prefix?: string; label: string; decimals?: number };

function CounterItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => {
    const factor = Math.pow(10, stat.decimals ?? 0);
    return (Math.round(v * factor) / factor).toLocaleString(undefined, {
      minimumFractionDigits: stat.decimals ?? 0,
      maximumFractionDigits: stat.decimals ?? 0,
    });
  });

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, stat.value, { duration: 1.8, ease: "easeOut" });
      return () => controls.stop();
    }
  }, [inView, mv, stat.value]);

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-baseline justify-center font-display text-4xl md:text-5xl font-bold text-brand-navy">
        {stat.prefix}
        <motion.span>{rounded}</motion.span>
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-neutral-muted uppercase tracking-wider">
        {stat.label}
      </div>
    </div>
  );
}

export function StatsCounter({ stats, dark = false }: { stats: Stat[]; dark?: boolean }) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${dark ? "text-white" : ""}`}>
      {stats.map((s, i) => (
        <CounterItem key={i} stat={s} />
      ))}
    </div>
  );
}
