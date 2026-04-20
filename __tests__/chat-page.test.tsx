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

describe("Chat Page", () => {
  it("renders the header with Anna's name", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    render(<ChatPage />);
    expect(screen.getByText("Chat about Anna")).toBeInTheDocument();
  });

  it("renders pre-populated conversation messages", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    render(<ChatPage />);
    // AI message about anger and sadness
    expect(
      screen.getByText(/strong mix of anger and sadness/),
    ).toBeInTheDocument();
    // User message about sibling argument
    expect(
      screen.getByText(/big argument with her sister/),
    ).toBeInTheDocument();
    // AI response with bullet points
    expect(screen.getByText(/Validate first/)).toBeInTheDocument();
  });

  it("renders AI messages without bubble (no bg-card class)", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    const { container } = render(<ChatPage />);
    // AI messages should be bare text — find the first AI message paragraph
    const aiMessages = container.querySelectorAll(".text-foreground\\/90");
    expect(aiMessages.length).toBeGreaterThan(0);
  });

  it("renders user messages with soft tinted bubble", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    const { container } = render(<ChatPage />);
    const userBubbles = container.querySelectorAll(".bg-primary\\/12");
    expect(userBubbles.length).toBeGreaterThan(0);
  });

  it("renders FeelWheel AI avatar only at conversation start", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    render(<ChatPage />);
    const avatarLabels = screen.getAllByText("FeelWheel AI");
    expect(avatarLabels).toHaveLength(1);
  });

  it("renders suggested activity cards", async () => {
    const { default: ChatPage } = await import("@/app/(tabs)/chat/page");
    render(<ChatPage />);
    expect(screen.getByText("Suggested for Anna:")).toBeInTheDocument();
    expect(screen.getByText("Calm Breathing")).toBeInTheDocument();
    expect(screen.getByText("Journal")).toBeInTheDocument();
    expect(screen.getByText("Mood Music")).toBeInTheDocument();
  });
});
