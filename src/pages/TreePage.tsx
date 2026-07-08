import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { FamilyTreeCanvas } from "@/components/tree/FamilyTreeCanvas";
import { getBranchById, getPersonById, getRelatedPeople } from "@/data/demoData";
import { Move, Network, Route } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function TreePage() {
  const { personId = "p6" } = useParams();
  const person = getPersonById(personId) ?? getPersonById("p6");

  if (!person) {
    return null;
  }

  const branch = getBranchById(person.branchId);
  const parents = getRelatedPeople(person.parentIds);
  const ancestor = parents[0];

  return (
    <SiteLayout
      title="Interactive Family Tree"
      description="This focused tree demonstrates the preferred genealogy experience: start from one person, reveal only nearby relatives, and preserve clarity at every step."
      accentSlot={
        <div className="rounded-[28px] bg-[--color-surface-strong] p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Current Focus</p>
          <p className="mt-3 font-display text-3xl leading-none">{person.fullName}</p>
          <p className="mt-3 text-sm leading-7 text-[--color-muted]">{branch?.name}</p>
        </div>
      }
    >
      <div className="space-y-6">
        <Panel className="p-8">
          <SectionHeading
            eyebrow="Focused Lineage Navigation"
            title="Explore one branch context without overwhelming the user."
            description="This view avoids rendering a massive tree. Instead, it keeps attention on the selected individual, immediate relatives, and the path to a common ancestor."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Move,
                title: "Pan-like exploration",
                description: "Structured layout can evolve into richer draggable and zoomable interaction in later phases.",
              },
              {
                icon: Network,
                title: "Curated relationship path",
                description: "Only the essential people are shown, keeping the genealogy readable and dignified.",
              },
              {
                icon: Route,
                title: "Common ancestor storytelling",
                description: "The highlighted lineage is ideal for future relationship finder intelligence.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                  <Icon className="h-5 w-5 text-[--color-primary]" />
                  <h3 className="mt-4 font-display text-3xl leading-none">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[--color-muted]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel className="p-8">
          <SectionHeading
            eyebrow="Family Tree Canvas"
            title={`${person.fullName} in lineage context`}
            description="This experience keeps lineage readable while supporting deeper navigation in future expansions."
            action={
              <Link
                to={`/profile/${person.id}`}
                className="rounded-full bg-[--color-primary] px-5 py-3 text-sm font-semibold text-white"
              >
                Return to profile
              </Link>
            }
          />
          <div className="mt-10 rounded-[32px] bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(242,248,243,0.8))] p-6 ring-1 ring-white/70">
            <FamilyTreeCanvas person={person} />
          </div>
        </Panel>

        <section className="grid gap-6 lg:grid-cols-2">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Relationship Path"
              title="Lineage breadcrumb"
              description="This page illustrates how the platform can narrate ancestry in language that ordinary users can understand."
            />
            <div className="mt-8 space-y-4">
              {[person.fullName, "Father", ancestor?.fullName ?? "Common Ancestor", "Branch Founder Context"].map(
                (step, index) => (
                  <div key={`${step}-${index}`} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Step {index + 1}</p>
                    <p className="mt-3 font-semibold text-[--color-ink]">{step}</p>
                  </div>
                )
              )}
            </div>
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="Future Relationship Finder"
              title="This tree is the bridge to intelligent genealogy."
              description="With a graph-based data model, the same structure can power first cousin logic, common ancestor detection, and natural-language relationship reports."
            />
            <div className="mt-8 rounded-[28px] bg-[linear-gradient(160deg,rgba(15,107,79,1),rgba(13,78,58,1))] p-6 text-white">
              <p className="text-xs uppercase tracking-[0.24em] text-white/70">Featured relationship insight</p>
              <p className="mt-4 font-display text-4xl leading-none">Closest common ancestor</p>
              <p className="mt-4 text-sm leading-7 text-white/80">
                {ancestor?.fullName ?? "A verified ancestor"} anchors the current lineage path and would become the focal point for a future relationship intelligence module.
              </p>
            </div>
          </Panel>
        </section>
      </div>
    </SiteLayout>
  );
}
