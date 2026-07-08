import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatCard } from "@/components/common/StatCard";
import { SiteLayout } from "@/components/layout/SiteLayout";
import {
  branches,
  documentHighlights,
  metrics,
  portalAnnouncements,
  portalMission,
  portalMissionPoints,
  roadmapPhases,
} from "@/data/demoData";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Database,
  Files,
  GitBranchPlus,
  MapPinned,
  Network,
  ScrollText,
  Shield,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const capabilityCards = [
  {
    icon: Network,
    title: "Interactive family tree",
    description: "Focused lineage navigation around one selected individual so the experience stays clear, elegant, and useful.",
    href: "/tree/p6",
  },
  {
    icon: Database,
    title: "Centralized genealogy records",
    description: "A unified record structure for people, branches, documents, events, and verification status.",
    href: "/search",
  },
  {
    icon: ScrollText,
    title: "Heritage timeline storytelling",
    description: "A museum-like journey connecting migration, milestones, and historical context into a single narrative.",
    href: "/timeline",
  },
  {
    icon: BarChart3,
    title: "Executive analytics",
    description: "Leadership-focused intelligence for generation growth, branch concentration, state coverage, and verification progress.",
    href: "/analytics",
  },
];

const trustPoints = [
  { icon: Shield, label: "Role-based governance" },
  { icon: Files, label: "Document-linked verification" },
  { icon: MapPinned, label: "State and migration visibility" },
  { icon: GitBranchPlus, label: "Branch-based navigation" },
];

export default function Home() {
  return (
    <SiteLayout
      title="Preserving heritage through a modern digital genealogy experience."
      description="Rabithah Alawiyah Malaysia’s digital heritage platform for managing, preserving, and exploring genealogy records across Malaysia with clarity, dignity, and trust."
      accentSlot={
        <div className="rounded-[28px] border border-white/70 bg-[linear-gradient(160deg,rgba(15,107,79,1),rgba(13,78,58,1))] p-5 text-white shadow-[0_20px_60px_rgba(15,74,58,0.18)]">
          <p className="text-xs uppercase tracking-[0.28em] text-white/70">Platform highlight</p>
          <p className="mt-3 font-display text-3xl leading-none">Heritage & genealogy portal</p>
          <p className="mt-3 max-w-xs text-sm leading-7 text-white/80">
            Search, profile, lineage, timeline, and analytics modules aligned into one cohesive experience.
          </p>
        </div>
      }
    >
      <div className="space-y-8">
        <section className="grid gap-4 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <StatCard
              key={metric.id}
              label={metric.label}
              value={metric.value}
              delta={metric.delta}
              caption={metric.caption}
              href={index === 0 ? "/search" : "/analytics"}
            />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.25fr_0.95fr]">
          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Platform Vision"
              title="Built to feel like a heritage institution, not ordinary software."
              description="The platform combines public trust, family storytelling, and operational clarity to support both preservation and organizational planning."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {capabilityCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    to={card.href}
                    className="group rounded-[28px] border border-[rgba(15,74,58,0.08)] bg-[--color-surface-strong] p-5 transition hover:-translate-y-1 hover:bg-white"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[--color-primary] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl leading-none">{card.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[--color-muted]">{card.description}</p>
                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[--color-primary]">
                      Explore
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </Panel>

          <div className="space-y-6">
            <Panel className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">Mission</p>
              <h3 className="mt-4 font-display text-4xl leading-none">{portalMission.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[--color-muted]">{portalMission.description}</p>
              <div className="mt-6 space-y-3">
                {portalMissionPoints.map((point) => (
                  <div key={point} className="flex gap-3 rounded-[22px] bg-[--color-surface-strong] p-4">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[--color-primary]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <p className="text-sm leading-7 text-[--color-muted]">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="rounded-full bg-[--color-primary] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary-deep]"
                >
                  Learn more
                </Link>
                <Link
                  to="/search"
                  className="rounded-full border border-[rgba(15,74,58,0.12)] px-5 py-3 text-sm font-semibold text-[--color-ink]"
                >
                  Open Family Search
                </Link>
              </div>
            </Panel>

            <Panel className="p-6 sm:p-8">
              <SectionHeading
                eyebrow="Announcements"
                title="Updates and community notices"
                description="Official updates, verification notices, and archive initiatives to keep the community aligned."
              />
              <div className="mt-8 space-y-4">
                {portalAnnouncements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-white/70 p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">
                      {announcement.dateLabel}
                    </p>
                    <h4 className="mt-3 font-display text-3xl leading-none text-[--color-ink]">
                      {announcement.title}
                    </h4>
                    <p className="mt-4 text-sm leading-7 text-[--color-muted]">{announcement.summary}</p>
                    <Link
                      to={announcement.href}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[--color-primary]"
                    >
                      {announcement.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Strategic Roadmap"
              title="A practical path from launch to national scale."
              description="This roadmap outlines how the platform can evolve from a strong public portal into a full operational genealogy system for committees, researchers, and leadership."
            />
            <div className="mt-8 space-y-4">
              {roadmapPhases.map((phase) => (
                <div
                  key={phase.label}
                  className="grid gap-4 rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-[--color-surface-strong] p-5 md:grid-cols-[140px_1fr]"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">
                      {phase.label}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-none">{phase.title}</h3>
                  </div>
                  <p className="text-sm leading-7 text-[--color-muted]">{phase.description}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Trust Markers"
              title="Designed for committees, researchers, and leadership."
              description="Every module reinforces governance, verification, and dignified presentation."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[--color-primary]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-base font-semibold text-[--color-ink]">{item.label}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-[24px] bg-[linear-gradient(160deg,rgba(15,107,79,0.08),rgba(200,162,74,0.1))] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">Archive Readiness</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[--color-muted]">
                {documentHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[--color-primary]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Branch Coverage"
              title="Built around recognizable lineage structure."
              description="Family branches act as navigational, verification, and analytics anchors across the platform."
            />
            <div className="mt-8 space-y-4">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-white/70 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">{branch.origin}</p>
                      <h3 className="mt-3 font-display text-3xl leading-none">{branch.name}</h3>
                    </div>
                    <div className="rounded-full bg-[--color-surface-strong] px-4 py-2 text-sm font-semibold text-[--color-ink]">
                      {branch.population.toLocaleString()} members
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[--color-muted]">{branch.summary}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[--color-muted]">
                    States: {branch.states.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">
                How to Explore
              </p>
              <h3 className="mt-4 font-display text-4xl leading-none sm:text-5xl">
                Navigate the platform in three steps.
              </h3>
            </div>
            <div className="mt-8 space-y-4">
              {[
                "Start with Family Search to find registered descendants quickly.",
                "Open a profile and explore lineage through the Interactive Family Tree.",
                "Use Timeline and Analytics to understand growth, migration, and verification progress.",
              ].map((step, index) => (
                <div key={step} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">
                    Step {index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[--color-muted]">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/search"
                className="rounded-full bg-[--color-primary] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary-deep]"
              >
                Open Family Search
              </Link>
              <Link
                to="/analytics"
                className="rounded-full border border-[rgba(15,74,58,0.12)] px-5 py-3 text-sm font-semibold text-[--color-ink] transition hover:border-[rgba(15,107,79,0.32)]"
              >
                Open Analytics
              </Link>
            </div>
          </Panel>
        </section>
      </div>
    </SiteLayout>
  );
}
