import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PersonCard } from "@/components/people/PersonCard";
import { documentHighlights, getBranchById, getPersonById, getRelatedPeople, timelineEvents } from "@/data/demoData";
import { BadgeCheck, CalendarRange, FileText, MapPin, Network, ShieldCheck } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function ProfilePage() {
  const { personId = "p6" } = useParams();
  const person = getPersonById(personId) ?? getPersonById("p6");

  if (!person) {
    return null;
  }

  const branch = getBranchById(person.branchId);
  const parents = getRelatedPeople(person.parentIds);
  const spouse = getRelatedPeople(person.spouseIds);
  const children = getRelatedPeople(person.childIds);
  const siblings = getRelatedPeople(person.siblingIds);
  const relatedTimeline = timelineEvents.filter((event) => event.relatedPersonIds.includes(person.id));

  return (
    <SiteLayout
      title={person.fullName}
      description={person.biography}
      accentSlot={
        <div className="rounded-[28px] bg-[--color-surface-strong] p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Verification Status</p>
          <p className="mt-3 font-display text-3xl leading-none capitalize">{person.verified}</p>
          <p className="mt-3 text-sm leading-7 text-[--color-muted]">
            Supported by {person.documentCount} linked documents and branch-level historical context.
          </p>
        </div>
      }
    >
      <div className="space-y-6">
        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Panel className="overflow-hidden p-0">
            <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
              <img src={person.avatar} alt={person.fullName} className="h-full min-h-[420px] w-full object-cover" />
              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.26em] text-[--color-primary]">
                  {branch?.name} · {person.state}
                </p>
                <h2 className="mt-4 font-display text-5xl leading-none">{person.fullName}</h2>
                <p className="mt-4 font-arabic text-2xl text-[--color-muted]">{person.arabicName}</p>
                <p className="mt-6 text-sm leading-7 text-[--color-muted]">{person.summary}</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <CalendarRange className="mb-3 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">Born {person.birthYear}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[--color-muted]">
                      Generation {person.generation}
                    </p>
                  </div>
                  <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <BadgeCheck className="mb-3 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold capitalize text-[--color-ink]">{person.verified}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[--color-muted]">Record confidence state</p>
                  </div>
                  <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <MapPin className="mb-3 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">{person.state}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[--color-muted]">Current branch geography</p>
                  </div>
                  <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <FileText className="mb-3 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm font-semibold text-[--color-ink]">{person.documentCount} linked documents</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[--color-muted]">Certificates, notes, archive items</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to={`/tree/${person.id}`}
                    className="rounded-full bg-[--color-primary] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary-deep]"
                  >
                    Open family tree
                  </Link>
                  <Link
                    to="/timeline"
                    className="rounded-full border border-[rgba(15,74,58,0.12)] px-5 py-3 text-sm font-semibold text-[--color-ink]"
                  >
                    View timeline
                  </Link>
                </div>
              </div>
            </div>
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="Family Structure"
              title="Connected lineage"
              description="This view focuses on clear nearby relationships while preserving readability and dignified presentation."
            />
            <div className="mt-8 space-y-5">
              {[
                { label: "Parents", items: parents },
                { label: "Spouse", items: spouse },
                { label: "Children", items: children },
                { label: "Siblings", items: siblings },
              ].map((group) => (
                <div key={group.label} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">{group.label}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.length ? (
                      group.items.map((relative) => (
                        <Link
                          key={relative.id}
                          to={`/profile/${relative.id}`}
                          className="rounded-full border border-white bg-white px-4 py-2 text-sm font-semibold text-[--color-ink]"
                        >
                          {relative.fullName}
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm text-[--color-muted]">No additional records shown for this profile.</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Timeline Highlights"
              title="Selected heritage moments connected to this profile."
              description="This module demonstrates how biography, migration, and historical context can connect around one individual."
            />
            <div className="mt-8 space-y-4">
              {relatedTimeline.map((event) => (
                <div key={event.id} className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-white/70 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">
                    {event.year} · {event.category}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-none">{event.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[--color-muted]">{event.description}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[--color-muted]">{event.location}</p>
                </div>
              ))}
            </div>
          </Panel>

          <div className="space-y-6">
            <Panel className="p-8">
              <SectionHeading
                eyebrow="Verification Panel"
                title="Governance-friendly record confidence."
                description="The final platform can help reviewers track completeness, supporting evidence, and branch-level verification readiness."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {documentHighlights.map((item) => (
                  <div key={item} className="rounded-[24px] bg-[--color-surface-strong] p-5">
                    <ShieldCheck className="mb-3 h-5 w-5 text-[--color-primary]" />
                    <p className="text-sm leading-7 text-[--color-muted]">{item}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel className="p-8">
              <SectionHeading
                eyebrow="Related Exploration"
                title="Continue through the lineage network."
                description="These linked profiles demonstrate how the user can move naturally from one member into their wider family structure."
              />
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[...parents, ...siblings].slice(0, 2).map((relative) => (
                  <PersonCard key={relative.id} person={relative} />
                ))}
              </div>
              <Link
                to={`/tree/${person.id}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[--color-ink] px-5 py-3 text-sm font-semibold text-white"
              >
                <Network className="h-4 w-4" />
                Open relationship view
              </Link>
            </Panel>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
