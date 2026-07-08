import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { branches, portalMission, portalMissionPoints } from "@/data/demoData";
import { BookOpen, ClipboardCheck, Landmark, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const scopeCards = [
  {
    icon: Landmark,
    title: "Official heritage preservation",
    description:
      "Preserve genealogy records, historical documents, and family milestones in a centralized and dignified digital archive.",
  },
  {
    icon: ClipboardCheck,
    title: "Verification and governance",
    description:
      "Support committee workflows to review records, resolve duplicates, request documents, and maintain high data integrity.",
  },
  {
    icon: BookOpen,
    title: "Storytelling and education",
    description:
      "Connect migration routes, generational growth, and historical context so the community can understand its heritage at a glance.",
  },
  {
    icon: ShieldCheck,
    title: "Security and trust",
    description:
      "Designed to operate as a trusted institutional platform with role-based access, auditability, and responsible access for living individuals.",
  },
];

export default function AboutPage() {
  return (
    <SiteLayout
      title="About the Digital Heritage Platform"
      description="A modern platform dedicated to preserving Alawiyyin genealogy records across Malaysia with institutional trust, clear governance, and meaningful storytelling."
      accentSlot={
        <div className="rounded-[28px] bg-[--color-surface-strong] p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[--color-primary]">Quick access</p>
          <p className="mt-3 font-display text-3xl leading-none">Start exploring</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/search"
              className="rounded-full bg-[--color-primary] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[--color-primary-deep]"
            >
              Family Search
            </Link>
            <Link
              to="/timeline"
              className="rounded-full border border-[rgba(15,74,58,0.12)] px-5 py-3 text-sm font-semibold text-[--color-ink]"
            >
              Timeline
            </Link>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <Panel className="p-6 sm:p-8">
          <SectionHeading
            eyebrow="Mission"
            title={portalMission.title}
            description={portalMission.description}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {portalMissionPoints.map((point) => (
              <div
                key={point}
                className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-[--color-surface-strong] p-5 text-sm leading-7 text-[--color-muted]"
              >
                {point}
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="p-6 sm:p-8">
          <SectionHeading
            eyebrow="Platform Scope"
            title="Built for community members and institutional stewardship."
            description="The platform design balances public discovery with secure governance and documentation workflows."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {scopeCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rounded-[28px] bg-[--color-surface-strong] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[--color-primary] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl leading-none text-[--color-ink]">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[--color-muted]">{card.description}</p>
                </div>
              );
            })}
          </div>
        </Panel>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Branch Coverage"
              title="A branch-first structure for clarity and reporting."
              description="Branches provide the most natural way to organize genealogy, verification ownership, archive grouping, and geographic distribution."
            />
            <div className="mt-8 space-y-4">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-white/75 p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-primary]">{branch.origin}</p>
                  <h3 className="mt-3 font-display text-3xl leading-none">{branch.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-[--color-muted]">{branch.summary}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Governance"
              title="Integrity-first data stewardship."
              description="The platform is designed to support a responsible verification workflow while keeping the experience calm and accessible for ordinary users."
            />
            <div className="mt-8 space-y-4">
              {[
                "Verification status displayed clearly on every profile.",
                "Supporting documents linked to identities, marriages, and migration events.",
                "Role-based review queues for committee members and branch coordinators.",
                "Audit-friendly activity history for changes and approvals.",
              ].map((item) => (
                <div key={item} className="rounded-[24px] bg-[--color-surface-strong] p-5 text-sm leading-7 text-[--color-muted]">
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

