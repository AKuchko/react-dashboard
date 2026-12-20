import { useCallback, useState } from "react";

import { simulateFailureOnce } from "@/api";
import { AppHeader } from "@/components/layout/AppHeader";
import { PageLayout } from "@/components/layout/PageLayout";
import { RunDetailsModal } from "@/components/runs/RunDetailsModal";
import { RunList, RunListSkeleton } from "@/components/runs/RunList";
import { ChipFilter } from "@/components/ui/ChipFilter";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { SearchField } from "@/components/ui/SearchField";
import { useRuns } from "@/hooks/useRuns";

import styles from "./DashboardPage.module.css";

import type { ChipFilterOption } from "@/components/ui/ChipFilter";
import type { Run, RunStatusFilter } from "@/types";

const RUN_STATUS_OPTIONS: readonly ChipFilterOption<RunStatusFilter>[] = [
  { value: "all", label: "All" },
  { value: "queued", label: "queued" },
  { value: "running", label: "running" },
  { value: "succeeded", label: "succeeded" },
  { value: "failed", label: "failed" },
];

const DEFAULT_STATUS_FILTER: RunStatusFilter = "all";

export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RunStatusFilter>(DEFAULT_STATUS_FILTER);
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  const { runs, isLoading, error, refetch } = useRuns({
    searchQuery,
    statusFilter,
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter(DEFAULT_STATUS_FILTER);
  };

  const handleRetry = () => {
    refetch();
  };

  const handleSimulateFailure = () => {
    simulateFailureOnce();
    refetch();
  };

  const handleCloseModal = useCallback(() => {
    setSelectedRun(null);
  }, []);

  const renderRunsContent = () => {
    if (isLoading && runs.length === 0) {
      return <RunListSkeleton />;
    }

    if (error) {
      return <ErrorState message={error} onRetry={handleRetry} />;
    }

    if (runs.length === 0) {
      return (
        <EmptyState
          actionLabel="Сбросить поиск и фильтры"
          onAction={handleResetFilters}
        />
      );
    }

    return (
      <>
        <p className={styles.resultsSummary}>Найдено запусков: {runs.length}</p>
        <RunList runs={runs} onSelectRun={setSelectedRun} />
      </>
    );
  };

  return (
    <PageLayout>
      <AppHeader
        title="Runs"
        badge={
          <span className={styles.liveBadge}>
            <span className={styles.liveDot} aria-hidden="true" />
            LIVE
          </span>
        }
        actions={
          <button
            type="button"
            className={styles.demoButton}
            onClick={handleSimulateFailure}
            disabled={isLoading}
          >
            Сымитировать сбой
          </button>
        }
      />

      <div className={styles.toolbar}>
        <div className={styles.searchSlot}>
          <SearchField value={searchQuery} onChange={setSearchQuery} />
        </div>
        <ChipFilter
          ariaLabel="Фильтр по статусу"
          options={RUN_STATUS_OPTIONS}
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      <section
        className={styles.resultsSection}
        aria-label="Список запусков"
        aria-busy={isLoading}
      >
        {renderRunsContent()}
      </section>

      {selectedRun && (
        <RunDetailsModal run={selectedRun} onClose={handleCloseModal} />
      )}
    </PageLayout>
  );
}
