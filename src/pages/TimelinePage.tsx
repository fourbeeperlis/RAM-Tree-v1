import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { getRelatedPeople, timelineEvents } from "@/data/demoData";
import { CalendarClock, MapPinned } from "lucide-react";

export default function TimelinePage() {
  return (
    <SiteLayout
      title="Heritage Timeline"
      description="A curated timeline preview showing how migration, branch formation, and historical context can become an immersive storytelling layer for the platform."
    >
      <div className="space-y-6">
        <Panel className="p-8">
          <SectionHeading
            eyebrow="Museum-Like Storytelling"
            title="Each event becomes a chapter in the family journey."
            description="This timeline can deepen with more media, guided narration, and interactive maps while staying calm, readable, and presentation-ready."
          />
          <div className="mt-10 space-y-6">
            {timelineEvents.map((event, index) => {
              const participants = getRelatedPeople(event.relatedPersonIds);
              const isFlipped = index % 2 === 1;

              return (
                <div
                  key={event.id}
                  className={`grid gap-6 rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,74,58,0.12)] lg:grid-cols-2 ${
                    isFlipped ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="rounded-[28px] bg-[linear-gradient(160deg,rgba(15,107,79,1),rgba(13,78,58,1))] p-6 text-white">
                    <p className="text-xs uppercase tracking-[0.26em] text-white/70">{event.category}</p>
                    <h2 className="mt-4 font-display text-5xl leading-none">{event.year}</h2>
                    <h3 className="mt-6 font-display text-4xl leading-none">{event.title}</h3>
                    <p className="mt-5 text-sm leading-7 text-white/80">{event.description}</p>
                    <div className="mt-6 flex items-center gap-2 text-sm text-white/80">
                      <MapPinned className="h-4 w-4" />
                      {event.location}
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Historical Context</p>
                      <p className="mt-4 text-sm leading-7 text-[--color-muted]">{event.historicalContext}</p>
                    </div>
                    <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Participants</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {participants.map((person) => (
                          <span
                            key={person.id}
                            className="rounded-full border border-white bg-white px-4 py-2 text-sm font-semibold text-[--color-ink]"
                          >
                            {person.fullName}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[24px] bg-[--color-surface-strong] p-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[--color-ink]">
                        <CalendarClock className="h-4 w-4 text-[--color-primary]" />
                        Related heritage materials
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[--color-muted]">
                        The production version can attach photos, manuscripts, certificates, maps, and oral-history clips to each milestone.
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </SiteLayout>
  );
}
