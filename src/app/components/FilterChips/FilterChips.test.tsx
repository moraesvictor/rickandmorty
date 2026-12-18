import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { FilterChips, FilterOption } from "./FilterChips";

const options: FilterOption[] = [
  { value: "", label: "All" },
  { value: "alive", label: "Alive" },
  { value: "dead", label: "Dead" },
  { value: "unknown", label: "Unknown" },
];

const StatefulChips = ({ onChange }: { onChange: (value: string) => void }) => {
  const [value, setValue] = useState("");
  return (
    <FilterChips
      name="status"
      legend="Status"
      options={options}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
};

describe("FilterChips", () => {
  it("renders a labelled group of radios with the current value checked", () => {
    render(<FilterChips name="status" legend="Status" options={options} value="dead" onChange={() => {}} />);

    const group = screen.getByRole("group", { name: "Status" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("radio").map((radio) => radio.getAttribute("name"))).toEqual(Array(4).fill("status"));
    expect(screen.getByRole("radio", { name: "Dead" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "All" })).not.toBeChecked();
  });

  it("calls onChange with the option value when a chip is clicked", async () => {
    const onChange = vi.fn();
    render(<StatefulChips onChange={onChange} />);

    await userEvent.click(screen.getByText("Alive"));

    expect(onChange).toHaveBeenCalledWith("alive");
    expect(screen.getByRole("radio", { name: "Alive" })).toBeChecked();
  });

  it("moves the selection with the arrow keys", async () => {
    const onChange = vi.fn();
    render(<StatefulChips onChange={onChange} />);
    const user = userEvent.setup();

    await user.tab();
    expect(screen.getByRole("radio", { name: "All" })).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Alive" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Alive" })).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Dead" })).toBeChecked();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "Alive" })).toBeChecked();

    expect(onChange.mock.calls.map(([value]) => value)).toEqual(["alive", "dead", "alive"]);
  });

  it("is a single tab stop", async () => {
    render(
      <>
        <FilterChips name="status" legend="Status" options={options} value="dead" onChange={() => {}} />
        <button type="button">After</button>
      </>
    );
    const user = userEvent.setup();

    await user.tab();
    expect(screen.getByRole("radio", { name: "Dead" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });

  it("renders option icons as decorative images", () => {
    const { container } = render(
      <FilterChips
        name="status"
        legend="Status"
        options={[{ value: "alive", label: "Alive", icon: { src: "/alive.svg", width: 18, height: 18 } }]}
        value=""
        onChange={() => {}}
      />
    );

    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(screen.getByRole("radio", { name: "Alive" })).toBeInTheDocument();
  });
});
