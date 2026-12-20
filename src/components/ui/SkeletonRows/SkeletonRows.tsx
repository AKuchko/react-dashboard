import styles from "./SkeletonRows.module.css";

import type { ReactNode } from "react";

type SkeletonRowsProps = {
  children: ReactNode;
  count?: number;
  label?: string;
  rowClassName?: string;
};

export function SkeletonRows({
  children,
  count = 6,
  label = "Загрузка…",
  rowClassName = "",
}: SkeletonRowsProps) {
  const rowClass = rowClassName
    ? `${styles.row} ${rowClassName}`
    : styles.row;

  return (
    <div className={styles.skeletonRows} role="status" aria-label={label}>
      <span className={styles.visuallyHidden}>{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <div key={`skeleton-row-${index}`} className={rowClass} aria-hidden="true">
          {children}
        </div>
      ))}
    </div>
  );
}
