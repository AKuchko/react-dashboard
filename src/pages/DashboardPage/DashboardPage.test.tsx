import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { fetchRuns } from "@/api";
import { mockRuns } from "@/api/mockData";

import { DashboardPage } from "./DashboardPage";

import type { RunFilters } from "@/types";

vi.mock("@/api", () => ({
  fetchRuns: vi.fn(),
  simulateFailureOnce: vi.fn(),
}));

const mockedFetchRuns = vi.mocked(fetchRuns);

function mockServerFetchRuns() {
  mockedFetchRuns.mockImplementation(
    async (
      { searchQuery, statusFilter }: RunFilters = {
        searchQuery: "",
        statusFilter: "all",
      },
    ) => {
      const normalizedQuery = searchQuery.trim().toLowerCase();

      return mockRuns.filter(
        (run) =>
          (statusFilter === "all" || run.status === statusFilter) &&
          (run.name.toLowerCase().includes(normalizedQuery) ||
            run.repository.toLowerCase().includes(normalizedQuery)),
      );
    },
  );
}

describe("DashboardPage", () => {
  beforeEach(() => {
    mockedFetchRuns.mockReset();
    mockServerFetchRuns();
  });

  it("filters runs by selected status", async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    await screen.findByRole("button", { name: /Update dependencies/ });
    await user.click(screen.getByRole("button", { name: "failed" }));

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(2));
    expect(mockedFetchRuns).toHaveBeenLastCalledWith({
      searchQuery: "",
      statusFilter: "failed",
    });
    expect(screen.getByText("Fix checkout tests")).toBeInTheDocument();
    expect(screen.getByText("Migrate user settings")).toBeInTheDocument();
    expect(screen.queryByText("Update dependencies")).not.toBeInTheDocument();
  });

  it("searches runs by query", async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    await screen.findByRole("button", { name: /Update dependencies/ });
    await user.type(screen.getByRole("searchbox"), "checkout");

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(1), {
      timeout: 2000,
    });
    expect(mockedFetchRuns).toHaveBeenLastCalledWith({
      searchQuery: "checkout",
      statusFilter: "all",
    });
    expect(screen.getByText("Fix checkout tests")).toBeInTheDocument();
    expect(screen.queryByText("Update dependencies")).not.toBeInTheDocument();
  });

  it("opens run details on row click", async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    await user.click(await screen.findByRole("button", { name: /Add payment webhook/ }));

    const dialog = screen.getByRole("dialog", { name: "Add payment webhook" });
    expect(within(dialog).getByText(/обработчик payment.succeeded/)).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Generating handler for payment.succeeded/),
    ).toBeInTheDocument();
  });

  it("clears search query with clear button", async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    await screen.findByRole("button", { name: /Update dependencies/ });
    await user.type(screen.getByRole("searchbox"), "checkout");

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(1), {
      timeout: 2000,
    });

    await user.click(screen.getByRole("button", { name: "Очистить поиск" }));

    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(
      screen.queryByRole("button", { name: "Очистить поиск" }),
    ).not.toBeInTheDocument();

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(8), {
      timeout: 2000,
    });
    expect(mockedFetchRuns).toHaveBeenLastCalledWith({
      searchQuery: "",
      statusFilter: "all",
    });
  });

  it("resets search and status filter from empty search result", async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    await screen.findByRole("button", { name: /Update dependencies/ });
    await user.click(screen.getByRole("button", { name: "failed" }));
    await user.type(screen.getByRole("searchbox"), "несуществующий запрос xyz");

    expect(await screen.findByText("Ничего не найдено", {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: "Сбросить поиск и фильтры" }));

    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(8), {
      timeout: 2000,
    });
    expect(mockedFetchRuns).toHaveBeenLastCalledWith({
      searchQuery: "",
      statusFilter: "all",
    });
  });
});
