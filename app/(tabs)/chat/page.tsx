"use client";

import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles, Send, Wind, PenLine, Music } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function ChatPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const messages = [
    {
      role: "assistant",
      content:
        "Based on Anna's scan, she's showing a strong mix of anger and sadness. This combination may point to jealousy — very common during sibling conflicts.",
      timestamp: "3:46 PM",
    },
    {
      role: "user",
      content: "She had a big argument with her sister. What should I do?",
    },
    {
      role: "assistant",
      content:
        "After sibling arguments, children feel hurt, jealous, and angry at the same time. Here's what helps:\n\n• Validate first — 'I can see you're really upset'\n• Give space to cool down (10-15 min)\n• Help her name feelings using the wheel\n• Avoid taking sides",
    },
  ];

  const suggestedActions = [
    {
      icon: Wind,
      title: "Calm Breathing",
      link: "/activities/breathing",
      cssVar: "--plutchik-surprise",
      priority: true,
    },
    {
      icon: PenLine,
      title: "Journal",
      link: "/activities/journal",
      cssVar: "--plutchik-disgust",
      priority: false,
    },
    {
      icon: Music,
      title: "Mood Music",
      link: "/activities/music",
      cssVar: "--plutchik-joy",
      priority: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      {/* Header */}
      <header className="flex items-center justify-between p-5">
        <button
          onClick={() => router.back()}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-primary" />
          <h1 className="text-[15px] font-[family-name:var(--font-plus-jakarta)] font-semibold">
            Chat about Anna
          </h1>
        </div>
        <div className="w-9" />
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              index > 0
                ? messages[index - 1]?.role === msg.role
                  ? "mt-1"
                  : "mt-3"
                : ""
            }
          >
            {/* AI avatar — only first message */}
            {msg.role === "assistant" && index === 0 && (
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0"
                  style={{
                    background: `conic-gradient(from 0deg, var(--plutchik-anger), var(--plutchik-sadness), var(--plutchik-anger))`,
                  }}
                />
                <span className="text-[11px] font-medium text-muted-foreground">
                  FeelWheel AI
                </span>
              </div>
            )}

            {msg.role === "assistant" ? (
              /* AI: subtle container + left accent */
              <div className="max-w-[85%]">
                <div className="bg-card/60 rounded-2xl px-4 py-3 border-l-2 border-primary/15">
                  <p className="text-[14px] leading-relaxed text-foreground/90 whitespace-pre-line">
                    {msg.content}
                  </p>
                </div>
                {msg.timestamp && (
                  <span className="text-[10px] text-muted-foreground mt-1 block ml-1">
                    {msg.timestamp}
                  </span>
                )}
              </div>
            ) : (
              /* User: warm tinted bubble */
              <div className="max-w-[75%] ml-auto">
                <div className="bg-primary/12 rounded-2xl px-4 py-3">
                  <p className="text-[14px] leading-relaxed text-foreground">
                    {msg.content}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator — slower breathing animation */}
        <div className="flex gap-1.5 items-center h-6 ml-1 mt-3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40"
              style={{
                animation: `breatheDot 1.5s ease-in-out infinite ${i * 200}ms`,
              }}
            />
          ))}
        </div>

        {/* Suggested activities — horizontal scroll, varied widths */}
        <div className="mt-5">
          <p className="text-[13px] font-[family-name:var(--font-plus-jakarta)] font-semibold text-foreground mb-2">
            Suggested for Anna:
          </p>
          <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-2 snap-x">
            {suggestedActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <Link
                  key={i}
                  href={action.link}
                  className={`flex-shrink-0 snap-start ${action.priority ? "w-[150px]" : "w-[120px]"}`}
                >
                  <Card
                    className={`p-3 hover:shadow-[0_4px_24px_oklch(0.2_0.01_80/0.08)] transition-shadow ${action.priority ? "border-[var(--plutchik-surprise)]/20" : ""}`}
                  >
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div
                        className={`rounded-xl flex items-center justify-center ${action.priority ? "w-11 h-11" : "w-9 h-9"}`}
                        style={{
                          backgroundColor: `color-mix(in oklch, var(${action.cssVar}) 15%, white)`,
                        }}
                      >
                        <Icon
                          className={action.priority ? "w-5 h-5" : "w-4 h-4"}
                          style={{ color: `var(${action.cssVar})` }}
                        />
                      </div>
                      <span
                        className={`font-semibold text-foreground ${action.priority ? "text-[13px]" : "text-[11px]"}`}
                      >
                        {action.title}
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 bg-background">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && message.trim()}
            placeholder="Ask about Anna's emotions..."
            className="flex-1 px-4 py-3 rounded-2xl bg-card border border-[oklch(0.92_0.008_80)] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-[0_1px_3px_oklch(0.2_0.01_80/0.06)] text-[14px]"
          />
          <button
            disabled={!message.trim()}
            className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes breatheDot {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}
