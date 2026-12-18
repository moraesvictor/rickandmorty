import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlanetCard } from "./PlanetCard";

describe("PlanetCard", () => {
  it("shows the name as a heading with dimension and residents", () => {
    render(<PlanetCard name="Earth (C-137)" dimension="Dimension C-137" residents={27} />);

    expect(screen.getByRole("heading", { name: "Earth (C-137)" })).toBeInTheDocument();
    expect(screen.getByText(/Dimension C-137/)).toHaveTextContent("Dimension C-137 · 27 residents");
  });

  it.each([
    [0, "0 residents"],
    [1, "1 resident"],
    [2, "2 residents"],
  ])("pluralizes %i residents", (residents, expected) => {
    render(<PlanetCard name="Planet" dimension="Replacement Dimension" residents={residents} />);

    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it.each(["unknown", "Unknown", ""])("shows Unknown dimension for %j", (dimension) => {
    render(<PlanetCard name="Planet" dimension={dimension} residents={3} />);

    expect(screen.getByText(/Unknown dimension/)).toBeInTheDocument();
  });
});
