import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), back: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

describe("Results Page", () => {
  it("renders the ANGRY state badge", async () => {
    const { default: ResultsPage } = await import("@/app/(flow)/results/page");
    render(<ResultsPage />);
    expect(screen.getByText("ANGRY")).toBeInTheDocument();
  });

  it("renders all 8 Plutchik emotions with labels in the radar chart", async () => {
    const { default: ResultsPage } = await import("@/app/(flow)/results/page");
    render(<ResultsPage />);
    expect(screen.getAllByText("Anger").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Sadness").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Disgust")).toBeInTheDocument();
    expect(screen.getByText("Fear")).toBeInTheDocument();
    expect(screen.getByText("Joy")).toBeInTheDocument();
    expect(screen.getByText("Trust")).toBeInTheDocument();
    expect(screen.getByText("Surprise")).toBeInTheDocument();
    expect(screen.getByText("Anticipation")).toBeInTheDocument();
  });

  it("renders Over Time section", async () => {
    const { default: ResultsPage } = await import("@/app/(flow)/results/page");
    render(<ResultsPage />);
    expect(screen.getByText("Over Time")).toBeInTheDocument();
  });

  it("renders Triggers section", async () => {
    const { default: ResultsPage } = await import("@/app/(flow)/results/page");
    render(<ResultsPage />);
    expect(screen.getByText("Triggers")).toBeInTheDocument();
    expect(screen.getByText("Sibling conflict")).toBeInTheDocument();
  });

  it("contains zero emojis", async () => {
    const { default: ResultsPage } = await import("@/app/(flow)/results/page");
    const { container } = render(<ResultsPage />);
    const text = container.textContent || "";
    const emojiPattern =
      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
    expect(emojiPattern.test(text)).toBe(false);
  });
});
