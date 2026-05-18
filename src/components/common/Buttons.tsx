import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof Link>;

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  withArrow?: boolean;
};

export function GradientButton({
  children,
  className = "",
  withArrow = true,
  ...linkProps
}: CommonProps & LinkProps) {
  return (
    <Link
      {...linkProps}
      className={`group inline-flex items-center gap-2 rounded-xl bg-gradient-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/25 transition-all duration-200 hover:shadow-xl hover:shadow-brand-blue/40 hover:-translate-y-0.5 ${className}`}
    >
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function OutlineButton({
  children,
  className = "",
  light = false,
  withArrow = true,
  ...linkProps
}: CommonProps & LinkProps & { light?: boolean }) {
  const base = light
    ? "border-white/40 text-white hover:bg-white/10 hover:border-white"
    : "border-brand-navy/20 text-brand-navy hover:bg-brand-navy hover:text-white hover:border-brand-navy";
  return (
    <Link
      {...linkProps}
      className={`group inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-sm font-semibold transition-all duration-200 ${base} ${className}`}
    >
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
