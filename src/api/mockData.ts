import type { Run } from "@/types";

type MockRunInput = Omit<Run, "logs"> & {
  logMessages: string[];
};

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

function hoursAgo(hours: number): string {
  return minutesAgo(hours * 60);
}

function buildChronologicalLogs(startIso: string, messages: string[]): string[] {
  const startTimestamp = new Date(startIso).getTime();

  return messages.map((message, index) => {
    const entryTimestamp = startTimestamp + index * 12_000;
    const entryTime = new Date(entryTimestamp).toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    return `[${entryTime}] ${message}`;
  });
}

function createMockRun({ logMessages, ...run }: MockRunInput): Run {
  return {
    ...run,
    logs: buildChronologicalLogs(run.createdAt, logMessages),
  };
}

export const mockRuns: Run[] = [
  createMockRun({
    id: "run-1008",
    name: "Generate API docs",
    repository: "api-service",
    branch: "main",
    status: "queued",
    createdAt: minutesAgo(8),
    logMessages: [
      "Triggered by push to main (a91c4e2)",
      "Queued by docs-pipeline",
      "Waiting for available runner (pool: default)",
      "Position in queue: 2",
      "Estimated wait time: ~30s",
    ],
  }),
  createMockRun({
    id: "run-1007",
    name: "Auth refactor",
    repository: "api-service",
    branch: "feature/auth-refactor",
    status: "running",
    createdAt: minutesAgo(22),
    logMessages: [
      "Triggered by pull request #184",
      "Runner assigned: agent-node-03",
      "Cloning api-service (depth=1)",
      "Installing dependencies with npm ci",
      "Scanning src/auth and token refresh flow…",
      "Refactoring session middleware…",
    ],
  }),
  createMockRun({
    id: "run-1006",
    name: "Backfill analytics events",
    repository: "payments",
    branch: "fix/analytics-backfill",
    status: "running",
    createdAt: minutesAgo(47),
    logMessages: [
      "Triggered manually by @dpetrov",
      "Runner assigned: agent-node-01",
      "Checking out fix/analytics-backfill",
      "Connecting to read replica",
      "Batch 1/4: 1 200 events queued",
      "Batch 2/4: 1 200 events queued",
    ],
  }),
  createMockRun({
    id: "run-1005",
    name: "Update dependencies",
    repository: "web-platform",
    branch: "main",
    status: "succeeded",
    createdAt: hoursAgo(3),
    durationSeconds: 142,
    logMessages: [
      "Triggered by schedule (weekly-deps)",
      "Runner assigned: agent-node-02",
      "Auditing package-lock.json",
      "Bumped 6 minor and 2 patch versions",
      "Running build and unit tests",
      "Opening pull request #512",
      "Completed successfully",
    ],
    result: "Обновлено 8 зависимостей, создан PR #512. Сборка и тесты прошли.",
  }),
  createMockRun({
    id: "run-1004",
    name: "Fix checkout tests",
    repository: "payments",
    branch: "fix/checkout-tests",
    status: "failed",
    createdAt: hoursAgo(6),
    durationSeconds: 58,
    logMessages: [
      "Triggered by push to fix/checkout-tests (7b3d0f9)",
      "Runner assigned: agent-node-04",
      "Installing dependencies with npm ci",
      "Running tests/checkout.spec.ts",
      "PASS applies promo code",
      "FAIL keeps cart after 3DS redirect",
      "FAIL retries idempotent charge",
      "Exited with code 1",
    ],
    result: "Упали 2 теста чекаута: повторный редирект 3DS и идемпотентный повтор списания.",
  }),
  createMockRun({
    id: "run-1003",
    name: "Add payment webhook",
    repository: "payments",
    branch: "feature/payment-webhook",
    status: "succeeded",
    createdAt: hoursAgo(11),
    durationSeconds: 215,
    logMessages: [
      "Triggered by pull request #176",
      "Runner assigned: agent-node-02",
      "Generating handler for payment.succeeded",
      "Verifying HMAC signature helper",
      "Adding retry with exponential backoff",
      "Running integration tests against sandbox",
      "All 12 checks passed",
    ],
    result: "Добавлен обработчик payment.succeeded с проверкой подписи и повторными попытками.",
  }),
  createMockRun({
    id: "run-1002",
    name: "Migrate user settings",
    repository: "api-service",
    branch: "fix/user-settings-migration",
    status: "failed",
    createdAt: hoursAgo(18),
    durationSeconds: 81,
    logMessages: [
      "Triggered by push to fix/user-settings-migration (e04b8c1)",
      "Runner assigned: agent-node-01",
      "Checking out branch",
      "Validating migration 0042_user_settings.sql",
      "Dry-run on staging snapshot",
      "Applying migration to staging",
      "ERROR: column \"theme\" already exists",
      "Rolling back transaction",
      "Exited with code 1",
    ],
  }),
  createMockRun({
    id: "run-1001",
    name: "Optimize bundle size",
    repository: "web-platform",
    branch: "feature/bundle-size",
    status: "succeeded",
    createdAt: hoursAgo(30),
    durationSeconds: 176,
    logMessages: [
      "Triggered by pull request #498",
      "Runner assigned: agent-node-03",
      "Building production bundle",
      "Analyzing webpack chunks",
      "Moved chart library to lazy chunk",
      "Main bundle reduced by 18%",
      "Completed successfully",
    ],
    result: "Основной бандл уменьшен на 18% за счёт ленивой загрузки графиков.",
  }),
];
