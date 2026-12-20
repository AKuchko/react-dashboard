import styles from "./EmptyState.module.css";

type EmptyStateProps = {
  onAction: () => void;
  title?: string;
  message?: string;
  actionLabel?: string;
};

export function EmptyState({
  onAction,
  title = "Ничего не найдено",
  message = "Попробуйте изменить параметры поиска или фильтры.",
  actionLabel = "Сбросить фильтры",
}: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon} aria-hidden="true">
        ?
      </div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      <p className={styles.emptyMessage}>{message}</p>
      <button type="button" className={styles.actionButton} onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}
