import { getBranchById, getRelatedPeople } from "@/data/demoData";
import type { PersonRecord } from "@/types/demo";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface FamilyTreeCanvasProps {
  person: PersonRecord;
}

function NodeCard({ person, tone = "default" }: { person: PersonRecord; tone?: "default" | "focus" }) {
  const branch = getBranchById(person.branchId);

  return (
    <Link
      to={`/profile/${person.id}`}
      className={`flex min-h-[160px] flex-col justify-between rounded-[24px] border p-5 text-left shadow-[0_16px_50px_rgba(15,74,58,0.12)] transition hover:-translate-y-1 ${
        tone === "focus"
          ? "border-transparent bg-[linear-gradient(160deg,rgba(15,107,79,1),rgba(13,78,58,1))] text-white"
          : "border-white/70 bg-white/85 text-[--color-ink]"
      }`}
    >
      <div>
        <p className={`text-xs uppercase tracking-[0.24em] ${tone === "focus" ? "text-white/70" : "text-[--color-muted]"}`}>
          {branch?.name ?? "Family Branch"}
        </p>
        <h3 className="mt-4 font-display text-3xl leading-none">{person.fullName}</h3>
        <p className={`mt-2 text-sm ${tone === "focus" ? "text-white/80" : "text-[--color-muted]"}`}>
          {person.state} · Gen {person.generation}
        </p>
      </div>
      <span className={`mt-4 text-sm font-semibold ${tone === "focus" ? "text-[--color-gold]" : "text-[--color-primary]"}`}>
        View profile
      </span>
    </Link>
  );
}

export function FamilyTreeCanvas({ person }: FamilyTreeCanvasProps) {
  const parents = getRelatedPeople(person.parentIds);
  const spouses = getRelatedPeople(person.spouseIds);
  const children = getRelatedPeople(person.childIds);
  const siblings = getRelatedPeople(person.siblingIds);

  return (
    <div className="space-y-8">
      {parents.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {parents.map((parent) => (
            <NodeCard key={parent.id} person={parent} />
          ))}
        </div>
      ) : null}

      {parents.length ? (
        <div className="flex justify-center text-[--color-primary]">
          <ArrowDown className="h-6 w-6" />
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_auto_1.25fr_auto_1fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-muted]">Siblings</p>
          {siblings.length ? (
            siblings.map((sibling) => <NodeCard key={sibling.id} person={sibling} />)
          ) : (
            <div className="rounded-[24px] border border-dashed border-[rgba(15,74,58,0.16)] p-6 text-sm text-[--color-muted]">
              No sibling records are currently displayed for this profile.
            </div>
          )}
        </div>

        <div className="hidden items-center justify-center xl:flex">
          <ArrowRight className="h-6 w-6 text-[--color-primary]" />
        </div>

        <NodeCard person={person} tone="focus" />

        <div className="hidden items-center justify-center xl:flex">
          <ArrowLeft className="h-6 w-6 text-[--color-primary]" />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[--color-muted]">Spouse</p>
          {spouses.length ? (
            spouses.map((spouse) => <NodeCard key={spouse.id} person={spouse} />)
          ) : (
            <div className="rounded-[24px] border border-dashed border-[rgba(15,74,58,0.16)] p-6 text-sm text-[--color-muted]">
              No spouse relationship is highlighted for this record.
            </div>
          )}
        </div>
      </div>

      {children.length ? (
        <>
          <div className="flex justify-center text-[--color-primary]">
            <ArrowDown className="h-6 w-6" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {children.map((child) => (
              <NodeCard key={child.id} person={child} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
