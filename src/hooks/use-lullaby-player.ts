"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import * as Tone from 'tone';
import type { Lullaby } from '@/lib/lullabies';
import { useToast } from './use-toast';

export function useLullabyPlayer(lullabies: Lullaby[]) {
  const [activeSong, setActiveSong] = useState<Lullaby | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [timerDuration, setTimerDuration] = useState(0); // in minutes
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const player = useRef<Tone.Player | null>(null);
  const volume = useRef<Tone.Volume | null>(null);
  const sleepTimerId = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalId = useRef<NodeJS.Timer | null>(null);

  const { toast } = useToast();

  const cleanup = useCallback(() => {
    if (player.current) {
      player.current.stop();
      player.current.dispose();
      player.current = null;
    }
    if (volume.current) {
      volume.current.dispose();
      volume.current = null;
    }
    if (sleepTimerId.current) {
      clearTimeout(sleepTimerId.current);
    }
    if (countdownIntervalId.current) {
      clearInterval(countdownIntervalId.current);
    }
    setIsPlaying(false);
    setIsReady(false);
    setTimeLeft(null);
  }, []);

  const playSong = useCallback(
    (song: Lullaby) => {
      cleanup();
      setIsReady(false);
      setActiveSong(song);

      try {
        volume.current = new Tone.Volume(0).toDestination();
        player.current = new Tone.Player({
          url: song.audioSrc,
          loop: true,
          onload: () => {
            setIsReady(true);
            setIsPlaying(true);
            player.current?.start();
            if (timerDuration > 0) {
              startSleepTimer(timerDuration);
            }
          },
          onerror: (error) => {
            console.error("Error loading audio:", error);
            toast({
              variant: "destructive",
              title: "Playback Error",
              description: "Could not load the selected song. Please try another.",
            });
            setActiveSong(null);
          },
        }).connect(volume.current);
      } catch (error) {
        console.error("Error initializing Tone.js player:", error);
        toast({
          variant: "destructive",
          title: "Audio Error",
          description: "There was a problem setting up the audio player.",
        });
      }
    },
    [cleanup, timerDuration, toast]
  );
  
  const startSleepTimer = useCallback((minutes: number) => {
    if (sleepTimerId.current) clearTimeout(sleepTimerId.current);
    if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);

    setTimerDuration(minutes);

    if (minutes > 0 && isPlaying) {
      const fadeOutTime = 5; // seconds
      const durationMs = minutes * 60 * 1000;
      setTimeLeft(durationMs / 1000);

      countdownIntervalId.current = setInterval(() => {
        setTimeLeft(prev => (prev ? prev - 1 : null));
      }, 1000);

      sleepTimerId.current = setTimeout(() => {
        if (volume.current) {
          volume.current.volume.rampTo(-Infinity, fadeOutTime);
        }
        if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);
        
        setTimeout(() => {
          cleanup();
          setActiveSong(null);
        }, fadeOutTime * 1000);

      }, durationMs);
    }
  }, [cleanup, isPlaying]);

  const handleSongSelect = useCallback(async (song: Lullaby) => {
      if (activeSong?.id === song.id) {
        if(isPlaying) {
          player.current?.stop();
          setIsPlaying(false);
          if (sleepTimerId.current) clearTimeout(sleepTimerId.current);
          if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);
          setTimeLeft(null);
        } else if (isReady) {
          player.current?.start();
          setIsPlaying(true);
          if (timerDuration > 0) startSleepTimer(timerDuration);
        }
        return;
      }
      
      if (Tone.context.state !== 'running') {
        await Tone.start();
      }
      playSong(song);
    }, [activeSong, isPlaying, isReady, timerDuration, playSong, startSleepTimer]);
  
  const handlePlayPause = useCallback(() => {
    if (!player.current || !isReady) return;

    if (isPlaying) {
      player.current.stop();
      setIsPlaying(false);
      if (sleepTimerId.current) clearTimeout(sleepTimerId.current);
      if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);
      setTimeLeft(null);
    } else {
      player.current.start();
      setIsPlaying(true);
      if (timerDuration > 0) startSleepTimer(timerDuration);
    }
  }, [isPlaying, isReady, timerDuration, startSleepTimer]);

  const handleSetTimer = useCallback((minutes: number) => {
    setTimerDuration(minutes);
    if (sleepTimerId.current) clearTimeout(sleepTimerId.current);
    if (countdownIntervalId.current) clearInterval(countdownIntervalId.current);
    setTimeLeft(null);

    if (minutes > 0 && isPlaying) {
        startSleepTimer(minutes);
    }
  }, [isPlaying, startSleepTimer]);


  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return {
    activeSong,
    isPlaying,
    isReady,
    timeLeft,
    timerDuration,
    handleSongSelect,
    handlePlayPause,
    handleSetTimer,
  };
}
