import styles from "./ChipFilter.module.css";

export type ChipFilterOption<TValue extends string = string> = {
  value: TValue;
  label: string;
};

type ChipFilterProps<TValue extends string = string> = {
  options: readonly ChipFilterOption<TValue>[];
  value: TValue;
  onChange: (value: TValue) => void;
  ariaLabel: string;
};

export function ChipFilter<TValue extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
}: ChipFilterProps<TValue>) {
  return (
    <div className={styles.chipFilter} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = option.value === value;
        const chipClassName = isActive
          ? `${styles.chip} ${styles.activeChip}`
          : styles.chip;

        return (
          <button
            key={option.value}
            type="button"
            className={chipClassName}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
