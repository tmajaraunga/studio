"use client";

import React from 'react';
import { lullabies } from '@/lib/lullabies';
import { useLullabyPlayer } from '@/hooks/use-lullaby-player';
import { PlayerControls } from '@/components/player-controls';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';

export default function Home() {
  const {
    activeSong,
    isPlaying,
    isReady,
    timeLeft,
    timerDuration,
    handleSongSelect,
    handlePlayPause,
    handleSetTimer,
  } = useLullabyPlayer(lullabies);

  return (
    <div className="bg-background text-foreground font-body min-h-screen">
      <main className="container mx-auto px-4 py-8 pb-48 md:pb-56">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
            SlumberTune
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Sweet dreams start with a song.
          </p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-5xl mx-auto">
          {lullabies.map((song) => {
            const Icon = song.icon;
            const isActive = activeSong?.id === song.id;
            const isLoading = isActive && !isReady;

            return (
              <Button
                key={song.id}
                variant="outline"
                onClick={() => handleSongSelect(song)}
                className={cn(
                  "h-auto aspect-square flex flex-col items-center justify-center p-4 gap-2 transition-all duration-300 transform hover:scale-105",
                  isActive
                    ? "bg-primary/20 border-primary shadow-lg"
                    : "bg-card hover:border-primary/50",
                )}
                aria-pressed={isActive}
              >
                {isLoading ? (
                  <Loader className="w-10 h-10 md:w-12 md:h-12 text-primary animate-spin" />
                ) : (
                  <Icon
                    className={cn(
                      "w-10 h-10 md:w-12 md:h-12 text-primary transition-transform",
                      isPlaying && isActive && "scale-110"
                    )}
                  />
                )}
                <span className="text-center text-sm md:text-base font-medium text-foreground">
                  {song.title}
                </span>
              </Button>
            );
          })}
        </div>
      </main>

      {activeSong && (
        <PlayerControls
          activeSong={activeSong}
          isPlaying={isPlaying}
          isReady={isReady}
          onPlayPause={handlePlayPause}
          timerDuration={timerDuration}
          onSetTimer={handleSetTimer}
          timeLeft={timeLeft}
        />
      )}
    </div>
  );
}
