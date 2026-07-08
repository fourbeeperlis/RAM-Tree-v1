import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { branches } from "@/data/demoData";
import { Globe2, MapPinned, Users } from "lucide-react";

export default function BranchesPage() {
  return (
    <SiteLayout
      title="Family Branch Explorer"
      description="Branches provide the organizing structure for search, verification, migration, and analytics across the platform."
    >
      <div className="space-y-6">
        <Panel className="p-8">
          <SectionHeading
            eyebrow="Branch Directory"
            title="A clean hierarchy from family name to state presence."
            description="This view can expand into sub-branches and individual members while keeping the branch-centric experience clear and elegant."
          />
          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {branches.map((branch) => (
              <article
                key={branch.id}
                className="rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,74,58,0.12)]"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">{branch.origin}</p>
                <h2 className="mt-4 font-display text-4xl leading-none">{branch.name}</h2>
                <p className="mt-4 text-sm leading-7 text-[--color-muted]">{branch.summary}</p>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-[22px] bg-[--color-surface-strong] p-4">
                    <Users className="mb-2 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">
                      {branch.population.toLocaleString()} registered members
                    </p>
                  </div>
                  <div className="rounded-[22px] bg-[--color-surface-strong] p-4">
                    <MapPinned className="mb-2 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">{branch.states.join(" · ")}</p>
                  </div>
                  <div className="rounded-[22px] bg-[--color-surface-strong] p-4">
                    <Globe2 className="mb-2 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">
                      Founder: {branch.founder}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Panel>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Explorer Concept"
              title="How the production branch view can expand."
              description="The branch explorer can grow into a Windows Explorer-like lineage navigator that moves from national structure to branch to sub-branch to individuals."
            />
            <div className="mt-8 space-y-4">
              {[
                "Malaysia",
                "Family Clan",
                "Branch",
                "Sub-Branch",
                "Individuals",
              ].map((item, index) => (
                <div key={item} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Level {index + 1}</p>
                  <p className="mt-3 font-display text-3xl leading-none">{item}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="Value To The Organization"
              title="Branches become operational anchors."
              description="Branch-aware structure makes verification ownership, archive grouping, event storytelling, and geographic reporting much easier to manage."
            />
            <div className="mt-8 space-y-4">
              {[
                "Assign branch-level reviewers and committee responsibilities.",
                "Track state presence and migration routes by lineage.",
                "Organize documents and historical media by branch context.",
                "Provide branch summary reports for leadership and committees.",
              ].map((item) => (
                <div key={item} className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-white/80 p-5 text-sm leading-7 text-[--color-muted]">
                  {item}
                </div>
              ))}
            </div>
          </Panel>
        </section>
      </div>
    </SiteLayout>
  );
}
