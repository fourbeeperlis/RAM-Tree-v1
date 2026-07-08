import { ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  caption: string;
  href: string;
}

export function StatCard({ label, value, delta, caption, href }: StatCardProps) {
  return (
    <Link
      to={href}
      className="group rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_16px_60px_rgba(15,74,58,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,74,58,0.18)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[--color-muted]">{label}</p>
          <p className="mt-4 font-display text-4xl text-[--color-ink]">{value}</p>
        </div>
        <div className="rounded-full bg-[--color-surface-strong] p-3 text-[--color-primary]">
          <TrendingUp className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-[--color-primary]">{delta}</p>
      <p className="mt-3 text-sm leading-7 text-[--color-muted]">{caption}</p>
      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[--color-ink]">
        Explore module
        <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
