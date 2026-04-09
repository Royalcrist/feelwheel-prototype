"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send, Sparkles, Brain, User } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function ChatPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Based on Anna's scan, she's showing a strong mix of anger and sadness. This combination may point to jealousy — very common during sibling conflicts.",
      timestamp: "3:46 PM",
    },
    {
      role: "user",
      content: "She had a big argument with her sister. What should I do?",
      timestamp: "3:47 PM",
    },
    {
      role: "assistant",
      content:
        "After sibling arguments, children feel hurt, jealous, and angry at the same time. Here's what helps:\n\n• Validate first — 'I can see you're really upset'\n• Give space to cool down (10-15 min)\n• Help her name feelings using the wheel\n• Avoid taking sides",
      timestamp: "3:47 PM",
    },
    {
      role: "user",
      content: "Should I be worried about the contempt?",
      timestamp: "3:48 PM",
    },
    {
      role: "assistant",
      content:
        "Not at all! Contempt toward a sibling during conflict is developmentally normal. It resolves within hours. The sadness means Anna cares about the relationship. A calm bedtime check-in usually helps reconnect.",
      timestamp: "3:48 PM",
    },
  ]);

  const suggestedActions = [
    {
      emoji: "🫁",
      title: "Breathing Exercise",
      description: "5-minute calm breathing",
      borderVar: "--plutchik-surprise",
      link: "/activities/breathing",
    },
    {
      emoji: "📝",
      title: "Journal Prompt",
      description: "Reflect on Anna's day",
      borderVar: "--plutchik-disgust",
      link: "/activities/journal",
    },
    {
      emoji: "🎵",
      title: "Mood Music",
      description: "Curated for Anna's mood",
      borderVar: "--plutchik-joy",
      link: "/activities/music",
    },
  ];

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        { role: "user", content: message, timestamp: "Just now" },
      ]);
      setMessage("");

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "That's completely normal for siblings! Anna's mix of anger and sadness shows she cares about the relationship even while she's upset. Try acknowledging her feelings first: 'I can see you're really frustrated.' Would you like a calming activity to try with her?",
            timestamp: "Just now",
          },
        ]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-5 border-b-0">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-semibold">Chat about Anna</h1>
        </div>
        <div className="w-10" />
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            {/* Avatar */}
            <Avatar className="w-10 h-10 flex-shrink-0">
              <div
                className={`w-full h-full rounded-full flex items-center justify-center ${
                  msg.role === "assistant"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                }`}
              >
                {msg.role === "assistant" ? (
                  <Brain className="w-5 h-5" />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </div>
            </Avatar>

            {/* Message Bubble */}
            <div
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} max-w-[75%]`}
            >
              <Card
                className={`p-4 ${
                  msg.role === "assistant"
                    ? "bg-card"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {msg.content}
                </p>
              </Card>
              <span className="text-xs text-muted-foreground mt-1 px-2">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Suggested Actions */}
        {messages.length > 1 && (
          <div className="space-y-3 pt-4">
            <p className="text-sm font-semibold text-foreground">
              Suggested for Anna:
            </p>
            <div className="space-y-2">
              {suggestedActions.map((action, index) => (
                <Link key={index} href={action.link}>
                  <Card
                    className="p-4 border-l-4 cursor-pointer hover:opacity-90 transition-opacity"
                    style={{
                      borderLeftColor: `var(${action.borderVar})`,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl flex-shrink-0">
                        {action.emoji}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground text-sm">
                          {action.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                      <Button size="sm" variant="secondary">
                        Start
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t-0 bg-background">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about Anna's emotions..."
            className="flex-1 px-4 py-3 rounded-xl border-0 bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-none"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!message.trim()}
            className="w-12 h-12 rounded-xl"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
