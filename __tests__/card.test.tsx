import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Card } from "@/components/ui/card";

describe("Card", () => {
  it("renders with border and shadow (not flat)", () => {
    const { container } = render(<Card>Test content</Card>);
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain("border");
    expect(card.className).toContain("shadow");
    expect(card.className).not.toContain("border-0");
    expect(card.className).not.toContain("shadow-none");
  });

  it("renders with rounded-2xl corners", () => {
    const { container } = render(<Card>Test</Card>);
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain("rounded-2xl");
  });

  it("merges additional classNames", () => {
    const { container } = render(<Card className="p-5 border-l-4">Test</Card>);
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain("p-5");
    expect(card.className).toContain("border-l-4");
  });
});
