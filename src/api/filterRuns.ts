import type { Run, RunFilters, RunStatusFilter } from "@/types";

function matchesStatusFilter(run: Run, statusFilter: RunStatusFilter): boolean {
  return statusFilter === "all" || run.status === statusFilter;
}

function matchesSearchQuery(run: Run, normalizedQuery: string): boolean {
  if (normalizedQuery === "") {
    return true;
  }

  const runName = run.name.toLowerCase();
  const repositoryName = run.repository.toLowerCase();

  return (
    runName.includes(normalizedQuery) || repositoryName.includes(normalizedQuery)
  );
}

export function filterRuns(runs: Run[], filters: RunFilters): Run[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  return runs.filter(
    (run) =>
      matchesStatusFilter(run, filters.statusFilter) &&
      matchesSearchQuery(run, normalizedQuery),
  );
}
