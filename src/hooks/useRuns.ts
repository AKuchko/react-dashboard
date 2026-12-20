import { useCallback, useEffect, useState } from "react";

import { fetchRuns } from "@/api";

import type { Run, RunFilters } from "@/types";

type UseRunsResult = {
  runs: Run[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
};

const SEARCH_DEBOUNCE_MS = 200;

export function useRuns({ searchQuery, statusFilter }: RunFilters): UseRunsResult {
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);
  const [runs, setRuns] = useState<Run[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [requestVersion, setRequestVersion] = useState(0);
  const [settledRequestKey, setSettledRequestKey] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const requestKey = `${requestVersion}:${statusFilter}:${debouncedSearchQuery}`;

  useEffect(() => {
    let isCurrentRequest = true;

    fetchRuns({ searchQuery: debouncedSearchQuery, statusFilter })
      .then((fetchedRuns) => {
        if (isCurrentRequest) {
          setRuns(fetchedRuns);
          setError(null);
        }
      })
      .catch((caughtError: unknown) => {
        if (isCurrentRequest) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Не удалось загрузить запуски",
          );
        }
      })
      .finally(() => {
        if (isCurrentRequest) {
          setSettledRequestKey(requestKey);
        }
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [debouncedSearchQuery, statusFilter, requestVersion, requestKey]);

  const refetch = useCallback(() => {
    setError(null);
    setRequestVersion((currentVersion) => currentVersion + 1);
  }, []);

  return {
    runs,
    isLoading: settledRequestKey !== requestKey,
    error,
    refetch,
  };
}
