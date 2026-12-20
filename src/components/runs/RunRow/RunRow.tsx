import { RunStatusBadge } from "@/components/runs/RunStatusBadge";
import { formatDate, formatDuration } from "@/utils";

import styles from "./RunRow.module.css";

import type { Run } from "@/types";

type RunRowProps = {
  run: Run;
  onSelect: (run: Run) => void;
};

export function RunRow({ run, onSelect }: RunRowProps) {
  return (
    <button
      type="button"
      className={styles.runRow}
      onClick={() => onSelect(run)}
    >
      <span className={styles.runIdentity}>
        <span className={styles.runName}>{run.name}</span>
        <span className={styles.runBranch}>{run.branch}</span>
      </span>
      <span className={styles.runRepository}>{run.repository}</span>
      <span className={styles.runStatus}>
        <RunStatusBadge status={run.status} />
      </span>
      <span className={styles.runMeta}>
        <time className={styles.runDate} dateTime={run.createdAt}>
          {formatDate(run.createdAt)}
        </time>
        <span className={styles.runDuration}>
          {formatDuration(run.durationSeconds)}
        </span>
      </span>
    </button>
  );
}
