import CloseIcon from "@/assets/icons/close.svg?react";
import SearchIcon from "@/assets/icons/search.svg?react";

import styles from "./SearchField.module.css";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchField({
  value,
  onChange,
  placeholder = "Поиск по названию или репозиторию",
}: SearchFieldProps) {
  return (
    <div className={styles.searchField}>
      <SearchIcon
        className={styles.searchIcon}
        width={16}
        height={16}
        aria-hidden="true"
      />
      <input
        type="search"
        className={styles.searchInput}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value.length > 0 && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={() => onChange("")}
          aria-label="Очистить поиск"
        >
          <CloseIcon width={14} height={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
