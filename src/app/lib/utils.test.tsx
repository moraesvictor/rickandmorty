import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { capitalizeFirstLetter, renderStatus } from "./utils";

describe("capitalizeFirstLetter", () => {
  it.each([
    ["alive", "Alive"],
    ["unknown", "Unknown"],
    ["Dead", "Dead"],
    ["", ""],
  ])("turns %j into %j", (input, expected) => {
    expect(capitalizeFirstLetter(input)).toBe(expected);
  });
});

describe("renderStatus", () => {
  it.each([
    ["Alive", "alive_icon"],
    ["Dead", "dead_icon"],
    ["unknown", "unknown_icon"],
    ["anything else", "unknown_icon"],
  ])("renders a decorative %s icon", (status, icon) => {
    const { container } = render(<>{renderStatus(status)}</>);
    const img = container.querySelector("img");

    expect(img).toHaveAttribute("alt", "");
    expect(img?.getAttribute("src")).toContain(icon);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
