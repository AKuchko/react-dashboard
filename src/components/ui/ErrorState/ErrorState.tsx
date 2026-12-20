import styles from "./ErrorState.module.css";

type ErrorStateProps = {
  onRetry: () => void;
  title?: string;
  message?: string;
  retryLabel?: string;
};

export function ErrorState({
  onRetry,
  title = "Ошибка загрузки",
  message = "Не удалось загрузить данные. Попробуйте ещё раз.",
  retryLabel = "Повторить",
}: ErrorStateProps) {
  return (
    <div className={styles.errorState} role="alert">
      <div className={styles.errorIcon} aria-hidden="true">
        !
      </div>
      <h3 className={styles.errorTitle}>{title}</h3>
      <p className={styles.errorMessage}>{message}</p>
      <button type="button" className={styles.retryButton} onClick={onRetry}>
        {retryLabel}
      </button>
    </div>
  );
}
