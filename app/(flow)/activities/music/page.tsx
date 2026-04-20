"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowLeft, Play, Pause, SkipForward, Volume2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function MoodMusicPage() {
  const router = useRouter();
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const playlist = [
    {
      title: "Happy Clouds",
      artist: "Calm Kids",
      duration: "3:24",
      emoji: "☁️",
      color: "from-blue-400 to-cyan-400",
      mood: "Calming"
    },
    {
      title: "Rainbow Dance",
      artist: "Joyful Tunes",
      duration: "2:45",
      emoji: "🌈",
      color: "from-yellow-400 to-orange-400",
      mood: "Uplifting"
    },
    {
      title: "Forest Friends",
      artist: "Nature Sounds",
      duration: "4:12",
      emoji: "🌳",
      color: "from-green-400 to-emerald-400",
      mood: "Peaceful"
    },
    {
      title: "Star Wishes",
      artist: "Dreamy Kids",
      duration: "3:56",
      emoji: "⭐",
      color: "from-purple-400 to-pink-400",
      mood: "Relaxing"
    },
  ];

  const currentSong = playlist[currentSongIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Auto-play next song
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 200); // Simulate progress

    return () => clearInterval(interval);
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    setProgress(0);
  };

  const formatTime = (percentage: number) => {
    const [minutes, seconds] = currentSong.duration.split(":").map(Number);
    const totalSeconds = minutes * 60 + seconds;
    const currentSeconds = Math.floor((totalSeconds * percentage) / 100);
    const currentMinutes = Math.floor(currentSeconds / 60);
    const remainingSeconds = currentSeconds % 60;
    return `${currentMinutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-semibold">Mood Music</h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-20">
        <div className="max-w-md mx-auto space-y-6">
          {/* Info Banner */}
          <Card className="p-4 border-0 shadow-none bg-gradient-to-r from-orange-50 to-yellow-50">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🎵</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  Curated for Happy & Trusting feelings
                </p>
                <p className="text-xs text-muted-foreground">
                  {playlist.length} calming songs
                </p>
              </div>
            </div>
          </Card>

          {/* Album Art */}
          <div className="flex justify-center">
            <div className="relative">
              <div
                className={`w-64 h-64 rounded-3xl bg-gradient-to-br ${currentSong.color} flex items-center justify-center shadow-2xl transition-all duration-500 ${
                  isPlaying ? "scale-105" : "scale-100"
                }`}
                style={{
                  boxShadow: isPlaying
                    ? "0 20px 60px rgba(0, 0, 0, 0.2)"
                    : "0 10px 30px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className="text-center text-white">
                  <div
                    className={`text-8xl mb-4 transition-transform duration-300 ${
                      isPlaying ? "animate-bounce" : ""
                    }`}
                  >
                    {currentSong.emoji}
                  </div>
                </div>
              </div>

              {/* Playing Indicator */}
              {isPlaying && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                    <div className="flex gap-0.5">
                      <div className="w-1 h-3 bg-white rounded-full animate-pulse" />
                      <div
                        className="w-1 h-3 bg-white rounded-full animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <div
                        className="w-1 h-3 bg-white rounded-full animate-pulse"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                    Now Playing
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Song Info */}
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold text-foreground">
              {currentSong.title}
            </h2>
            <p className="text-sm text-muted-foreground">{currentSong.artist}</p>
            <div className="inline-block px-3 py-1 bg-muted/30 rounded-full text-xs font-medium text-foreground">
              {currentSong.mood}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(progress)}</span>
              <span>{currentSong.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 py-4">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-0 shadow-none"
              onClick={handleNext}
            >
              <SkipForward className="w-5 h-5" />
            </Button>

            <Button
              size="icon"
              className="h-16 w-16 rounded-full shadow-lg"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="w-7 h-7" fill="currentColor" />
              ) : (
                <Play className="w-7 h-7" fill="currentColor" />
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-0 shadow-none"
            >
              <Volume2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Playlist */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Playlist
            </h3>
            <div className="space-y-2">
              {playlist.map((song, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSongIndex(index);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className={`w-full p-4 rounded-2xl transition-all text-left ${
                    index === currentSongIndex
                      ? "bg-primary/10 border-2 border-primary"
                      : "bg-muted/30 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{song.emoji}</div>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${
                          index === currentSongIndex
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {song.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {song.artist} • {song.duration}
                      </p>
                    </div>
                    {index === currentSongIndex && isPlaying && (
                      <div className="flex gap-0.5">
                        <div className="w-0.5 h-4 bg-primary rounded-full animate-pulse" />
                        <div
                          className="w-0.5 h-4 bg-primary rounded-full animate-pulse"
                          style={{ animationDelay: "0.2s" }}
                        />
                        <div
                          className="w-0.5 h-4 bg-primary rounded-full animate-pulse"
                          style={{ animationDelay: "0.4s" }}
                        />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tips */}
          <Card className="p-4 border-0 shadow-none bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex gap-3">
              <div className="text-xl">💡</div>
              <div>
                <p className="text-sm font-medium text-foreground">Tip:</p>
                <p className="text-xs text-muted-foreground">
                  Music can help regulate emotions. Let your child listen for
                  5-10 minutes during calm time.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

