import { RunRow } from "@/components/runs/RunRow";

import styles from "./RunList.module.css";

import type { Run } from "@/types";

const COLUMN_HEADERS = [
  "Название",
  "Репозиторий",
  "Статус",
  "Дата",
  "Длительность",
] as const;

type RunListProps = {
  runs: Run[];
  onSelectRun: (run: Run) => void;
};

export function RunList({ runs, onSelectRun }: RunListProps) {
  return (
    <div className={styles.runList}>
      <div className={styles.listHeader} aria-hidden="true">
        {COLUMN_HEADERS.map((header, index) => (
          <span
            key={header}
            className={index === COLUMN_HEADERS.length - 1 ? styles.durationColumn : undefined}
          >
            {header}
          </span>
        ))}
      </div>
      <ul className={styles.listItems} aria-label="Запуски">
        {runs.map((run) => (
          <li key={run.id}>
            <RunRow run={run} onSelect={onSelectRun} />
          </li>
        ))}
      </ul>
    </div>
  );
}
