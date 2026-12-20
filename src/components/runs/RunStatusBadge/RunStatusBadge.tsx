import styles from "./RunStatusBadge.module.css";

import type { RunStatus } from "@/types";

type RunStatusBadgeProps = {
  status: RunStatus;
};

export function RunStatusBadge({ status }: RunStatusBadgeProps) {
  return (
    <span className={`${styles.statusBadge} ${styles[status]}`}>
      <span className={styles.statusDot} aria-hidden="true" />
      {status}
    </span>
  );
}
