import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ErrorState } from "./ErrorState";

describe("ErrorState", () => {
  it("announces the message as an alert", () => {
    render(<ErrorState message="We couldn't load the characters." onRetry={() => {}} />);

    expect(screen.getByRole("alert")).toHaveTextContent("We couldn't load the characters.");
  });

  it("calls onRetry when Try again is clicked", async () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Oops" onRetry={onRetry} />);

    await userEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("disables the button while retrying", () => {
    render(<ErrorState message="Oops" onRetry={() => {}} isRetrying />);

    expect(screen.getByRole("button", { name: "Trying..." })).toBeDisabled();
  });
});
