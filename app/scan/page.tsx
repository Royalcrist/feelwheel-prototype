"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft, HelpCircle, Camera, Activity } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function ScanPage() {
  const router = useRouter();
  const [isScanning] = useState(true);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-5 text-white">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Scan Anna&apos;s Wheel</h1>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10"
        >
          <HelpCircle className="w-6 h-6" />
        </Button>
      </header>

      {/* Camera Viewfinder */}
      <div className="flex-1 relative flex items-center justify-center p-5">
        {/* Camera preview simulation — warm dark surface */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 40%, oklch(0.22 0.01 85) 0%, oklch(0.14 0.005 85) 55%, oklch(0.1 0 0) 100%)
            `,
          }}
        />

        {/* Scanner Frame with Corner Brackets */}
        <div className="relative z-10 w-80 h-80">
          {/* Corner Brackets */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-white rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-white rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white rounded-br-2xl" />

          {/* Center guide circle with Plutchik wheel */}
          <div className="absolute inset-8 border-2 border-dashed border-white/50 rounded-full flex items-center justify-center overflow-hidden">
            {/* Physical wheel detected by camera */}
            <div className="relative w-44 h-44">
              <Image
                src="/wheel-preview.svg"
                alt="Emotion wheel detected"
                fill
                className="opacity-80"
                style={{ filter: "blur(0.5px)" }}
              />
            </div>
            {/* Scanning spinner overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white" />
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-32 left-0 right-0 text-center px-5">
          <p className="text-white text-sm mb-2">Emotion wheel detected</p>
          {isScanning && (
            <p className="text-orange-400 text-xs animate-pulse flex items-center justify-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              Detecting colors...
            </p>
          )}
        </div>
      </div>

      {/* Scan Button */}
      <div className="p-5 pb-10">
        <Button
          size="lg"
          className="w-full h-16 text-lg font-semibold"
          disabled
        >
          <Camera className="w-6 h-6 mr-2" />
          SCANNING...
        </Button>
      </div>
    </div>
  );
}
