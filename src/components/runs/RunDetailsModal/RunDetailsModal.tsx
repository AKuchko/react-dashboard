import { RunStatusBadge } from "@/components/runs/RunStatusBadge";
import { Modal } from "@/components/ui/Modal";
import { formatDate, formatDuration } from "@/utils";

import styles from "./RunDetailsModal.module.css";

import type { Run } from "@/types";

type RunDetailsModalProps = {
  run: Run;
  onClose: () => void;
};

export function RunDetailsModal({ run, onClose }: RunDetailsModalProps) {
  return (
    <Modal
      title={run.name}
      onClose={onClose}
      headerExtra={<RunStatusBadge status={run.status} />}
    >
      <dl className={styles.metaGrid}>
        <div className={styles.metaItem}>
          <dt className={styles.metaLabel}>ID</dt>
          <dd className={styles.metaValue}>{run.id}</dd>
        </div>
        <div className={styles.metaItem}>
          <dt className={styles.metaLabel}>Репозиторий</dt>
          <dd className={styles.metaValue}>{run.repository}</dd>
        </div>
        <div className={styles.metaItem}>
          <dt className={styles.metaLabel}>Ветка</dt>
          <dd className={`${styles.metaValue} ${styles.monoValue}`}>{run.branch}</dd>
        </div>
        <div className={styles.metaItem}>
          <dt className={styles.metaLabel}>Дата создания</dt>
          <dd className={styles.metaValue}>
            <time dateTime={run.createdAt}>{formatDate(run.createdAt)}</time>
          </dd>
        </div>
        <div className={styles.metaItem}>
          <dt className={styles.metaLabel}>Длительность</dt>
          <dd className={styles.metaValue}>{formatDuration(run.durationSeconds)}</dd>
        </div>
      </dl>

      {run.result && (
        <section className={styles.detailsSection}>
          <h3 className={styles.sectionTitle}>Результат</h3>
          <p className={styles.resultText}>{run.result}</p>
        </section>
      )}

      <section className={styles.detailsSection}>
        <h3 className={styles.sectionTitle}>Логи</h3>
        <pre className={styles.logsOutput}>{run.logs.join("\n")}</pre>
      </section>
    </Modal>
  );
}
