import { filterRuns } from "./filterRuns";
import { mockRuns } from "./mockData";

import type { Run, RunFilters } from "@/types";

export const MOCK_DELAY_MS = 800;

const DEFAULT_FILTERS: RunFilters = {
  searchQuery: "",
  statusFilter: "all",
};

let shouldFailNext = false;

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function simulateFailureOnce(): void {
  shouldFailNext = true;
}

export async function fetchRuns(filters: RunFilters = DEFAULT_FILTERS): Promise<Run[]> {
  await delay(MOCK_DELAY_MS);

  if (shouldFailNext) {
    shouldFailNext = false;
    throw new Error("Не удалось загрузить запуски");
  }

  return filterRuns(mockRuns, filters).map((run) => ({
    ...run,
    logs: [...run.logs],
  }));
}
