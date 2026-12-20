import styles from "./PageLayout.module.css";

import type { ReactNode } from "react";

type PageLayoutProps = {
  children: ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return <main className={styles.pageLayout}>{children}</main>;
}
