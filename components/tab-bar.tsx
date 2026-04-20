"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Clock, Camera, Sparkles, MessageCircle } from "lucide-react";

const tabs = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/history", icon: Clock, label: "History" },
  { href: "/scan", icon: Camera, label: "Scan", isCenter: true },
  { href: "/insights", icon: Sparkles, label: "Insights" },
  { href: "/chat", icon: MessageCircle, label: "Chat" },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-3 left-3 right-3 z-50">
      <div
        className="flex items-center justify-around rounded-full px-2 py-2 border border-[oklch(0.92_0.008_80)]"
        style={{
          background: "oklch(1 0 0 / 0.82)",
          backdropFilter: "blur(16px) saturate(1.3)",
          WebkitBackdropFilter: "blur(16px) saturate(1.3)",
          boxShadow: "0 4px 24px oklch(0.2 0.01 80 / 0.08)",
        }}
      >
        {tabs.map((tab) => {
          const isActive =
            tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;

          if (tab.isCenter) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center -mt-7"
              >
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-[0_4px_16px_oklch(0.65_0.2_35/0.35)]">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-[10px] font-medium mt-0.5 text-primary">
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center gap-0.5 py-1 px-3"
            >
              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
