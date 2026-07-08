import { cn } from "@/lib/utils";
import { Compass, Search, ShieldCheck, Sparkles } from "lucide-react";
import type { PropsWithChildren, ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: "Overview", to: "/" },
  { label: "Family Search", to: "/search" },
  { label: "Branches", to: "/branches" },
  { label: "Timeline", to: "/timeline" },
  { label: "Analytics", to: "/analytics" },
];

interface SiteLayoutProps extends PropsWithChildren {
  title?: string;
  description?: string;
  accentSlot?: ReactNode;
}

export function SiteLayout({ title, description, accentSlot, children }: SiteLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[--color-background] text-[--color-ink]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,107,79,0.18),transparent_36%),radial-gradient(circle_at_top_right,rgba(200,162,74,0.18),transparent_22%),linear-gradient(180deg,rgba(250,250,248,0.96),rgba(244,248,244,1))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[linear-gradient(135deg,rgba(15,107,79,0.05),rgba(15,107,79,0)),repeating-linear-gradient(90deg,rgba(15,107,79,0.03)_0,rgba(15,107,79,0.03)_1px,transparent_1px,transparent_72px)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="sticky top-0 z-30 pt-4">
          <header className="rounded-full border border-white/65 bg-white/75 px-4 py-3 shadow-[0_18px_60px_rgba(15,74,58,0.08)] backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[--color-surface-strong] ring-1 ring-[rgba(15,74,58,0.08)]">
                  <img
                    src="/branding/rabithah-logo.gif"
                    alt="Rabithah Alawiyah Malaysia"
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-lg tracking-[0.08em] text-[--color-ink]">Rabithah Alawiyah Malaysia</p>
                  <p className="text-xs uppercase tracking-[0.28em] text-[--color-muted]">
                    Digital Heritage Platform
                  </p>
                </div>
              </Link>

              <nav className="hidden items-center gap-2 lg:flex">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition duration-200",
                        isActive
                          ? "bg-[--color-primary] text-white shadow-lg"
                          : "text-[--color-muted] hover:bg-white hover:text-[--color-ink]"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <Link
                  to="/search"
                  className="hidden items-center gap-2 rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-4 py-2 text-sm font-semibold text-[--color-ink] transition hover:border-[rgba(15,107,79,0.32)] hover:text-[--color-primary] sm:flex"
                >
                  <Search className="h-4 w-4" />
                  Family Search
                </Link>
                <Link
                  to="/analytics"
                  className="inline-flex items-center gap-2 rounded-full bg-[--color-ink] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[--color-primary]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Analytics
                </Link>
                <Link
                  to="/search"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(15,74,58,0.12)] bg-white text-[--color-ink] lg:hidden"
                  aria-label="Open family search"
                >
                  <Compass className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </header>
        </div>

        {(title || description || accentSlot) && (
          <section className="relative mt-6 overflow-hidden rounded-[36px] border border-white/65 bg-white/70 px-6 py-10 shadow-[0_26px_90px_rgba(15,74,58,0.1)] backdrop-blur sm:px-8 lg:px-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(200,162,74,0.32),transparent_60%)]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgba(15,107,79,0.12)] bg-[--color-surface-strong] px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">
                  <Sparkles className="h-4 w-4" />
                  Official digital heritage experience
                </div>
                {title ? <h1 className="font-display text-5xl leading-none md:text-6xl">{title}</h1> : null}
                {description ? (
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-[--color-muted] md:text-base">
                    {description}
                  </p>
                ) : null}
              </div>
              {accentSlot ? <div className="shrink-0">{accentSlot}</div> : null}
            </div>
          </section>
        )}

        <main className="pt-8">{children}</main>
      </div>
    </div>
  );
}
