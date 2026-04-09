import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Settings, Camera } from "lucide-react";

export default function HomePage() {
  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden relative">
      {/* Background Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Top right blob */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-30"
          style={{ backgroundColor: "#E8DCC8" }}
        />
        {/* Bottom left blob */}
        <div
          className="absolute -bottom-32 -left-16 w-80 h-80 rounded-[40%_60%_70%_30%/40%_70%_30%_60%] opacity-25"
          style={{ backgroundColor: "#E8DCC8" }}
        />
        {/* Middle right blob */}
        <div
          className="absolute top-1/2 -right-24 w-56 h-56 rounded-[70%_30%_50%_50%/30%_60%_40%_70%] opacity-20"
          style={{ backgroundColor: "#D4C4A8" }}
        />
      </div>

      {/* Header */}
      <header className="flex items-center justify-between p-4 flex-shrink-0 relative z-10">
        <h1 className="text-2xl font-bold text-foreground">FeelWheel</h1>
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="w-6 h-6" />
          </Button>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 overflow-y-auto relative z-10 pb-24">
        <div className="space-y-4">
          {/* Welcome Message */}
          <h2 className="text-xl font-semibold text-foreground">
            Welcome back!
          </h2>

          {/* Current Feeling Display - FLAT, NO CARD */}
          <div className="mt-12">
            <h3 className="text-xs font-semibold text-center mb-2 uppercase tracking-wide text-muted-foreground">
              Current Feeling
            </h3>

            {/* Multi-layer Emotion Circle - SMALLER, NO SHADOW */}
            <div className="flex justify-center mb-2">
              <div className="relative w-40 h-40">
                {/* Gradient emotion sphere matching the image - FLAT */}
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background: `
                      radial-gradient(ellipse at 30% 20%, rgba(255, 255, 255, 0.8) 0%, transparent 40%),
                      linear-gradient(180deg, 
                        #A855F7 0%,
                        #8B5CF6 15%,
                        #86EFAC 30%,
                        #FCD34D 50%,
                        #FB923C 65%,
                        #F87171 75%,
                        #7DD3FC 90%,
                        #FDE047 100%
                      )
                    `,
                  }}
                />
              </div>
            </div>

            <p className="text-center text-xs text-foreground font-medium">
              Happy + Trusting + Excited
            </p>
            <p className="text-center text-xs text-muted-foreground mt-0.5 mb-8">
              Last scan: 2 hours ago
            </p>

            {/* New Scan Button - NO SHADOW, DIRECTLY BELOW */}
            <Button
              asChild
              size="lg"
              className="w-full h-14 text-base font-semibold rounded-full shadow-none"
            >
              <Link
                href="/scan"
                className="flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                NEW SCAN
              </Link>
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-1 mb-12">
              Scan your emotion wheel
            </p>

            {/* History and Insights Grid - NO SHADOWS */}
            <div className="grid grid-cols-2 gap-3">
              <Link href="/history">
                <Card className="p-4 transition-shadow cursor-pointer h-full rounded-3xl border-0 shadow-none hover:bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl flex-shrink-0">🦋</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-sm">
                        History
                      </h3>
                      <p className="text-xs text-muted-foreground">12 scans</p>
                    </div>
                  </div>
                </Card>
              </Link>

              <Link href="/insights">
                <Card className="p-4 transition-shadow cursor-pointer h-full rounded-3xl border-0 shadow-none hover:bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl flex-shrink-0">📊</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-sm">
                        Insights
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Weekly trends
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Chat Support Bubble - Fixed at bottom with Cat - FIXED OVERFLOW */}
      <Link href="/chat" className="fixed bottom-4 left-4 right-4 z-20">
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-full p-3 border-0 shadow-none cursor-pointer hover:opacity-90 transition-opacity max-w-full">
          <div className="flex items-center gap-3">
            {/* Cute Black Cat SVG */}
            <div className="flex-shrink-0">
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Cat Body */}
                <path
                  d="M24 40C31.732 40 38 33.732 38 26V20C38 12.268 31.732 6 24 6C16.268 6 10 12.268 10 20V26C10 33.732 16.268 40 24 40Z"
                  fill="#2D2D2D"
                />
                {/* Left Ear */}
                <path d="M15 12L12 4L18 10L15 12Z" fill="#2D2D2D" />
                {/* Right Ear */}
                <path d="M33 12L36 4L30 10L33 12Z" fill="#2D2D2D" />
                {/* Left Eye */}
                <circle cx="18" cy="22" r="3" fill="#FF8C42" />
                <circle cx="18.5" cy="21.5" r="1.5" fill="#2D2D2D" />
                {/* Right Eye */}
                <circle cx="30" cy="22" r="3" fill="#FF8C42" />
                <circle cx="30.5" cy="21.5" r="1.5" fill="#2D2D2D" />
                {/* Nose */}
                <path d="M24 28L22 26L26 26L24 28Z" fill="#FF8C42" />
                {/* Mouth */}
                <path
                  d="M24 28C24 28 21 30 21 32M24 28C24 28 27 30 27 32"
                  stroke="#2D2D2D"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Whiskers Left */}
                <line
                  x1="12"
                  y1="24"
                  x2="16"
                  y2="24"
                  stroke="#2D2D2D"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <line
                  x1="12"
                  y1="26"
                  x2="16"
                  y2="26.5"
                  stroke="#2D2D2D"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Whiskers Right */}
                <line
                  x1="36"
                  y1="24"
                  x2="32"
                  y2="24"
                  stroke="#2D2D2D"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <line
                  x1="36"
                  y1="26"
                  x2="32"
                  y2="26.5"
                  stroke="#2D2D2D"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Tail */}
                <path
                  d="M35 35C37 32 40 30 42 32C44 34 42 36 40 37C38 38 36 37 35 35Z"
                  fill="#2D2D2D"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground leading-snug whitespace-nowrap">
                Get guidance & support
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
