import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LocationCard } from "./LocationCard";

describe("LocationCard", () => {
  it("shows the name as a heading and the details without a link", () => {
    render(<LocationCard name="Citadel of Ricks" details="Space station · Unknown dimension" />);

    expect(screen.getByRole("heading", { name: "Citadel of Ricks", level: 2 })).toBeInTheDocument();
    expect(screen.getByText("Space station · Unknown dimension")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("links the whole card when an href is given", () => {
    render(<LocationCard href="/locations/planets/1" name="Earth (C-137)" details="Dimension C-137" />);

    expect(screen.getByRole("link", { name: "Earth (C-137) Dimension C-137" })).toHaveAttribute(
      "href",
      "/locations/planets/1"
    );
  });
});
