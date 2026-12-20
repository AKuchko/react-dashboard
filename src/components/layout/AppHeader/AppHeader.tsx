import styles from "./AppHeader.module.css";

import type { ReactNode } from "react";

type AppHeaderProps = {
  title: string;
  brandName?: string;
  badge?: ReactNode;
  actions?: ReactNode;
};

export function AppHeader({
  title,
  brandName = "RunForge",
  badge,
  actions,
}: AppHeaderProps) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.brandRow}>
        <svg
          className={styles.brandLogo}
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          <rect width="28" height="28" rx="8" fill="var(--color-accent)" />
          <path
            d="M8 20V8h6a4 4 0 0 1 1.8 7.6L20 20h-3.4l-3.5-4H11v4H8Zm3-6.5h3a1.5 1.5 0 0 0 0-3h-3v3Z"
            fill="var(--color-surface)"
          />
        </svg>
        <span className={styles.brandName}>{brandName}</span>
        {badge}
      </div>
      <div className={styles.titleRow}>
        <h1 className={styles.pageTitle}>{title}</h1>
        {actions && <div className={styles.headerActions}>{actions}</div>}
      </div>
    </header>
  );
}
