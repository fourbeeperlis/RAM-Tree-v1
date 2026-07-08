import { getBranchById } from "@/data/demoData";
import type { PersonRecord } from "@/types/demo";
import { ArrowUpRight, BadgeCheck, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

interface PersonCardProps {
  person: PersonRecord;
}

export function PersonCard({ person }: PersonCardProps) {
  const branch = getBranchById(person.branchId);
  const statusStyles = {
    verified: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    review: "bg-slate-100 text-slate-700",
  }[person.verified];

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/60 bg-white/85 shadow-[0_16px_60px_rgba(15,74,58,0.12)] transition duration-300 hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <img
          src={person.avatar}
          alt={person.fullName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(8,29,22,0.84)] to-transparent p-5 text-white">
          <p className="text-xs uppercase tracking-[0.28em] text-white/70">{branch?.name ?? "Branch"}</p>
          <h3 className="mt-2 font-display text-3xl leading-none">{person.fullName}</h3>
          <p className="mt-2 font-arabic text-lg text-white/80">{person.arabicName}</p>
        </div>
      </div>
      <div className="space-y-5 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${statusStyles}`}>
            {person.verified}
          </span>
          {person.roleLabel ? (
            <span className="rounded-full bg-[--color-surface-strong] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[--color-primary]">
              {person.roleLabel}
            </span>
          ) : null}
        </div>
        <p className="text-sm leading-7 text-[--color-muted]">{person.summary}</p>
        <div className="grid gap-3 text-sm text-[--color-ink] sm:grid-cols-3">
          <div className="rounded-2xl bg-[--color-surface-strong] p-3">
            <MapPin className="mb-2 h-4 w-4 text-[--color-primary]" />
            {person.state}
          </div>
          <div className="rounded-2xl bg-[--color-surface-strong] p-3">
            <Clock3 className="mb-2 h-4 w-4 text-[--color-primary]" />
            Gen {person.generation}
          </div>
          <div className="rounded-2xl bg-[--color-surface-strong] p-3">
            <BadgeCheck className="mb-2 h-4 w-4 text-[--color-primary]" />
            {person.documentCount} docs
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            to={`/profile/${person.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-[--color-primary] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary-deep]"
          >
            View profile
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to={`/tree/${person.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(15,74,58,0.12)] px-4 py-3 text-sm font-semibold text-[--color-ink] transition hover:border-[rgba(15,107,79,0.32)]"
          >
            Open tree
          </Link>
        </div>
      </div>
    </article>
  );
}
