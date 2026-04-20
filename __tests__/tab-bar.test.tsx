import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { TabBar } from "@/components/tab-bar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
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

describe("TabBar", () => {
  it("renders all 5 tab labels", () => {
    render(<TabBar />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText("Scan")).toBeInTheDocument();
    expect(screen.getByText("Insights")).toBeInTheDocument();
    expect(screen.getByText("Chat")).toBeInTheDocument();
  });

  it("renders correct navigation links", () => {
    render(<TabBar />);
    const links = screen.getAllByRole("link");
    const hrefs = links.map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/");
    expect(hrefs).toContain("/history");
    expect(hrefs).toContain("/scan");
    expect(hrefs).toContain("/insights");
    expect(hrefs).toContain("/chat");
  });

  it("renders the center scan button linking to /scan", () => {
    render(<TabBar />);
    const scanLink = screen.getByText("Scan").closest("a");
    expect(scanLink).toHaveAttribute("href", "/scan");
    // The scan button should have a promoted orange circle (bg-primary)
    const orangeCircle = scanLink?.querySelector(".bg-primary");
    expect(orangeCircle).toBeInTheDocument();
  });
});
