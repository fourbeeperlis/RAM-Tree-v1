import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatCard } from "@/components/common/StatCard";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { BarChart } from "@/components/visual/BarChart";
import {
  aiInsights,
  branchRanking,
  generationData,
  growthSeries,
  metrics,
  stateDistribution,
  verificationBreakdown,
} from "@/data/demoData";
import { Sparkles } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <SiteLayout
      title="Executive Analytics Dashboard"
      description="A presentation-ready dashboard concept that transforms genealogy records into strategic insights for leadership, committees, and institutional planning."
      accentSlot={
        <div className="rounded-[28px] bg-[linear-gradient(160deg,rgba(15,107,79,1),rgba(13,78,58,1))] p-5 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/70">AI Insights Panel</p>
          <p className="mt-3 font-display text-3xl leading-none">4 executive summaries</p>
          <p className="mt-3 text-sm leading-7 text-white/80">
            Executive narrative built from verified records and branch coverage.
          </p>
        </div>
      }
    >
      <div className="space-y-6">
        <section className="grid gap-4 lg:grid-cols-4">
          {metrics.map((metric) => (
            <StatCard
              key={metric.id}
              label={metric.label}
              value={metric.value}
              delta={metric.delta}
              caption={metric.caption}
              href="/analytics"
            />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Generational View"
              title="Members by generation"
              description="Highlights where the lineage is largest and where the platform has the strongest verification and storytelling potential."
            />
            <BarChart data={generationData} className="mt-8" />
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="Geographic Distribution"
              title="Concentration by Malaysian state"
              description="State coverage becomes a practical planning instrument for outreach, verification campaigns, and branch support."
            />
            <BarChart data={stateDistribution} className="mt-8" />
          </Panel>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Growth Story"
              title="Family growth over time"
              description="A clear visual sequence that can evolve into a zoomable time-series experience."
            />
            <BarChart data={growthSeries} className="mt-8" />
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="AI Insights"
              title="Executive summaries"
              description="These statements demonstrate how leadership can read the database as strategic narrative rather than disconnected metrics."
            />
            <div className="mt-8 space-y-4">
              {aiInsights.map((insight) => (
                <div
                  key={insight.id}
                  className="rounded-[24px] border border-[rgba(15,74,58,0.08)] bg-[linear-gradient(160deg,rgba(255,255,255,0.9),rgba(245,249,245,0.92))] p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-[--color-surface-strong] p-2 text-[--color-primary]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[--color-ink]">{insight.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[--color-muted]">{insight.summary}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Panel className="p-8">
            <SectionHeading
              eyebrow="Branch Rankings"
              title="Largest family branches"
              description="Provides an executive summary of branch prominence and current concentration."
            />
            <BarChart data={branchRanking} className="mt-8" />
          </Panel>

          <Panel className="p-8">
            <SectionHeading
              eyebrow="Verification Progress"
              title="Integrity of the genealogy database"
              description="A dedicated view for governance, reviewer prioritization, and committee confidence."
            />
            <BarChart data={verificationBreakdown} className="mt-8" />
          </Panel>
        </section>
      </div>
    </SiteLayout>
  );
}
