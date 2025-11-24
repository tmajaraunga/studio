"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Timer, TimerOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Lullaby } from '@/lib/lullabies';

interface PlayerControlsProps {
  activeSong: Lullaby | null;
  isPlaying: boolean;
  isReady: boolean;
  onPlayPause: () => void;
  timerDuration: number;
  onSetTimer: (minutes: number) => void;
  timeLeft: number | null;
}

const timerOptions = [0, 15, 30, 45, 60];

function formatTime(seconds: number): string {
  if (seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PlayerControls({
  activeSong,
  isPlaying,
  isReady,
  onPlayPause,
  timerDuration,
  onSetTimer,
  timeLeft,
}: PlayerControlsProps) {
  if (!activeSong) return null;

  return (
    <Card className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-3xl p-3 md:p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-5 duration-500">
      <div className="flex items-center justify-between gap-2 md:gap-4">
        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground truncate">Now Playing</p>
          <p className="font-bold text-sm md:text-base truncate">{activeSong.title}</p>
        </div>

        {/* Play/Pause Button */}
        <Button
          onClick={onPlayPause}
          size="icon"
          className="w-12 h-12 md:w-14 md:h-14 rounded-full flex-shrink-0"
          disabled={!isReady}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 fill-primary-foreground" />
          ) : (
            <Play className="w-6 h-6 fill-primary-foreground" />
          )}
        </Button>

        {/* Timer Controls */}
        <div className="flex-1 flex flex-col items-end">
           <div className="flex items-center gap-1 md:gap-2">
            {timerOptions.map((duration) => (
              <Button
                key={duration}
                variant={timerDuration === duration ? 'default' : 'ghost'}
                size="sm"
                className="h-8 px-2 md:px-3"
                onClick={() => onSetTimer(duration)}
                aria-pressed={timerDuration === duration}
              >
                {duration === 0 ? <TimerOff className="w-4 h-4" /> : `${duration}m`}
              </Button>
            ))}
          </div>
          {timeLeft !== null && (
             <div className="flex items-center text-xs text-muted-foreground mt-1 gap-1">
                <Timer className="w-3 h-3"/>
                <span>{formatTime(timeLeft)}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
