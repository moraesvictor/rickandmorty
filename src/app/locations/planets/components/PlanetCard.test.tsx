import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlanetCard } from "./PlanetCard";

describe("PlanetCard", () => {
  it("shows the name as a heading with dimension and residents", () => {
    render(<PlanetCard id={1} name="Earth (C-137)" dimension="Dimension C-137" residents={27} />);

    expect(screen.getByRole("heading", { name: "Earth (C-137)" })).toBeInTheDocument();
    expect(screen.getByText(/Dimension C-137/)).toHaveTextContent("Dimension C-137 · 27 residents");
  });

  it.each([
    [0, "0 residents"],
    [1, "1 resident"],
    [2, "2 residents"],
  ])("pluralizes %i residents", (residents, expected) => {
    render(<PlanetCard id={1} name="Planet" dimension="Replacement Dimension" residents={residents} />);

    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it.each(["unknown", "Unknown", ""])("shows Unknown dimension for %j", (dimension) => {
    render(<PlanetCard id={1} name="Planet" dimension={dimension} residents={3} />);

    expect(screen.getByText(/Unknown dimension/)).toBeInTheDocument();
  });

  it("links the whole card to the planet detail page, named starting with the planet", () => {
    render(<PlanetCard id={3} name="Citadel of Ricks" dimension="unknown" residents={101} />);

    const link = screen.getByRole("link", { name: /^Citadel of Ricks/ });
    expect(link).toHaveAttribute("href", "/locations/planets/3");
    expect(link).toHaveAccessibleName(/Unknown dimension · 101 residents$/);
  });
});
