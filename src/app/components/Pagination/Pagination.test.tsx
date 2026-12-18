import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
  it("marks the current page and disables going back on the first page", () => {
    render(<Pagination currentPage={1} totalPages={42} onChangePage={() => {}} />);

    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "First page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next page" })).toBeEnabled();
  });

  it("disables going forward on the last page", () => {
    render(<Pagination currentPage={42} totalPages={42} onChangePage={() => {}} />);

    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Last page" })).toBeDisabled();
  });

  it("reports the requested page", async () => {
    const onChangePage = vi.fn();
    render(<Pagination currentPage={5} totalPages={42} onChangePage={onChangePage} />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.click(screen.getByRole("button", { name: "Previous page" }));
    await user.click(screen.getByRole("button", { name: "Page 7" }));
    await user.click(screen.getByRole("button", { name: "Last page" }));
    await user.click(screen.getByRole("button", { name: "First page" }));

    expect(onChangePage.mock.calls.map(([page]) => page)).toEqual([6, 4, 7, 42, 1]);
  });
});
