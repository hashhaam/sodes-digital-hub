type Props = { children: React.ReactNode; light?: boolean; className?: string };

export function SectionEyebrow({ children, light, className = "" }: Props) {
  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <span
        className={`text-xs font-semibold tracking-[0.2em] uppercase ${
          light ? "text-brand-gold-light" : "text-brand-gold"
        }`}
      >
        {children}
      </span>
      <span className="mt-2 h-[2px] w-10 bg-brand-gold rounded-full" />
    </div>
  );
}
