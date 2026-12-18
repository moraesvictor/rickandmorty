import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";

describe("Card", () => {
  it("links to the character page and is named after the character and status", () => {
    render(
      <Card
        href="/character/1"
        name="Rick Sanchez"
        status="Alive"
        imageUrl="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
      />
    );

    const link = screen.getByRole("link", { name: "Rick Sanchez Alive" });
    expect(link).toHaveAttribute("href", "/character/1");
  });

  it("capitalizes the status and keeps the image decorative", () => {
    render(
      <Card
        href="/character/7"
        name="Abradolf Lincler"
        status="unknown"
        imageUrl="https://rickandmortyapi.com/api/character/avatar/7.jpeg"
      />
    );

    expect(screen.getByText("Unknown")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
