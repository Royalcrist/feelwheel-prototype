"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, Lock, Download, Info, HelpCircle, LogOut } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();

  const settingsSections = [
    {
      title: "Preferences",
      items: [
        { icon: <Bell className="w-5 h-5" />, label: "Notifications", description: "Set check-in reminders" },
        { icon: <HelpCircle className="w-5 h-5" />, label: "Help & Support", description: "Get guidance" },
      ]
    },
    {
      title: "Privacy & Data",
      items: [
        { icon: <Lock className="w-5 h-5" />, label: "Privacy Controls", description: "Manage your data" },
        { icon: <Download className="w-5 h-5" />, label: "Export Data", description: "Download your scans" },
      ]
    },
    {
      title: "About",
      items: [
        { icon: <Info className="w-5 h-5" />, label: "About FeelWheel", description: "Version 1.0.0" },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b-0">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Settings</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Main Content */}
      <main className="px-6 py-6 space-y-6">
        {/* User Profile Card */}
        <Card className="p-6 shadow-none border-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
              U
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground text-lg">User</h3>
              <p className="text-sm text-muted-foreground">user@example.com</p>
            </div>
          </div>
        </Card>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-2">
              {section.title}
            </h3>
            
            <Card className="divide-y shadow-none border-0">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className="w-full p-5 flex items-center gap-4 hover:bg-muted/30 transition-colors text-left"
                >
                  <div className="text-muted-foreground">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="text-muted-foreground">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </Card>
          </div>
        ))}

        {/* Stats Card */}
        <Card className="p-6 shadow-none bg-gradient-to-br from-purple-50 to-pink-50 border-0">
          <h3 className="text-base font-semibold text-foreground mb-4">Your Stats</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">12</div>
              <p className="text-xs text-muted-foreground mt-1">Total Scans</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">7</div>
              <p className="text-xs text-muted-foreground mt-1">This Week</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">4</div>
              <p className="text-xs text-muted-foreground mt-1">Streak Days</p>
            </div>
          </div>
        </Card>

        {/* Sign Out Button */}
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full text-destructive hover:text-destructive border-0 shadow-none"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sign Out
        </Button>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground pb-6">
          FeelWheel v1.0.0 • Supporting children's emotional wellness
        </p>
      </main>
    </div>
  );
}

