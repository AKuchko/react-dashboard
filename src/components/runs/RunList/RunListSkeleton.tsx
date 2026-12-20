import { Skeleton } from "@/components/ui/Skeleton";
import { SkeletonRows } from "@/components/ui/SkeletonRows";

import styles from "./RunList.module.css";

export function RunListSkeleton() {
  return (
    <div className={styles.runList}>
      <SkeletonRows count={6} label="Загрузка запусков" rowClassName={styles.skeletonRow}>
        <div className={styles.skeletonIdentity}>
          <Skeleton className={styles.skeletonTitle} />
          <Skeleton className={styles.skeletonBranch} />
        </div>
        <Skeleton className={styles.skeletonRepository} />
        <Skeleton className={styles.skeletonBadge} />
        <div className={styles.skeletonMeta}>
          <Skeleton className={styles.skeletonDate} />
          <Skeleton className={styles.skeletonDuration} />
        </div>
      </SkeletonRows>
    </div>
  );
}
