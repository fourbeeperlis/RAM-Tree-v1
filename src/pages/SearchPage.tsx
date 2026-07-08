import { Panel } from "@/components/common/Panel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PersonCard } from "@/components/people/PersonCard";
import { branchOptions, getBranchById, people, stateOptions, verificationOptions } from "@/data/demoData";
import { useDemoStore } from "@/store/useDemoStore";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";

const generationOptions = ["All Generations", "Gen 10", "Gen 11", "Gen 12", "Gen 13"];

export default function SearchPage() {
  const {
    searchTerm,
    branchFilter,
    stateFilter,
    generationFilter,
    verificationFilter,
    setSearchTerm,
    setBranchFilter,
    setStateFilter,
    setGenerationFilter,
    setVerificationFilter,
    resetFilters,
  } = useDemoStore();

  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      const matchesSearch =
        !searchTerm ||
        `${person.fullName} ${person.arabicName ?? ""}`.toLowerCase().includes(searchTerm.toLowerCase());

      const branchName = getBranchById(person.branchId)?.name;
      const matchesBranch = branchFilter === "All Branches" || branchName === branchFilter;
      const matchesState = stateFilter === "All States" || person.state === stateFilter;
      const matchesGeneration =
        generationFilter === "All Generations" || `Gen ${person.generation}` === generationFilter;
      const matchesVerification =
        verificationFilter === "all" || person.verified === verificationFilter;

      return matchesSearch && matchesBranch && matchesState && matchesGeneration && matchesVerification;
    });
  }, [branchFilter, generationFilter, searchTerm, stateFilter, verificationFilter]);

  return (
    <SiteLayout
      title="Search the family registry through a calm, premium discovery flow."
      description="This search experience helps visitors move from a simple name lookup into verified profiles, lineage context, and guided exploration."
    >
      <div className="space-y-6">
        <Panel className="p-8">
          <SectionHeading
            eyebrow="Family Search"
            title="Search by name, branch, state, generation, or verification."
            description="The first live delivery can replace these mock records with real data, but the interface is already structured for fast discovery and elegant result presentation."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-[2fr_repeat(4,1fr)_auto]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[--color-muted]" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name..."
                className="h-14 w-full rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-12 text-sm outline-none transition focus:border-[rgba(15,107,79,0.4)]"
              />
            </label>

            <select
              value={branchFilter}
              onChange={(event) => setBranchFilter(event.target.value)}
              className="h-14 rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-4 text-sm outline-none"
            >
              {branchOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={stateFilter}
              onChange={(event) => setStateFilter(event.target.value)}
              className="h-14 rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-4 text-sm outline-none"
            >
              {stateOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={generationFilter}
              onChange={(event) => setGenerationFilter(event.target.value)}
              className="h-14 rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-4 text-sm outline-none"
            >
              {generationOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>

            <select
              value={verificationFilter}
              onChange={(event) => setVerificationFilter(event.target.value)}
              className="h-14 rounded-full border border-[rgba(15,74,58,0.12)] bg-white px-4 text-sm capitalize outline-none"
            >
              {verificationOptions.map((option) => (
                <option key={option} value={option} className="capitalize">
                  {option}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[--color-ink] px-6 text-sm font-semibold text-white transition hover:bg-[--color-primary]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Reset
            </button>
          </div>
        </Panel>

        <Panel className="p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[--color-primary]">Search Results</p>
              <h2 className="mt-3 font-display text-4xl leading-none">{filteredPeople.length} curated profiles</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[--color-muted]">
              Each profile connects verified identity, branch context, documents, and lineage navigation.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filteredPeople.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </Panel>
      </div>
    </SiteLayout>
  );
}
