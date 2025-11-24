import type { LucideIcon } from 'lucide-react';
import { Music, Star, Moon, Bird, Waves } from 'lucide-react';

export interface Lullaby {
  id: string;
  title: string;
  icon: LucideIcon;
  audioSrc: string;
}

export const lullabies: Lullaby[] = [
  {
    id: 'twinkle-twinkle',
    title: 'Twinkle, Twinkle',
    icon: Star,
    audioSrc: 'https://cdn.jsdelivr.net/gh/zenith-wing/demos-and-assets@main/assets/audio/lullaby/twinkle-twinkle-lullaby.mp3',
  },
  {
    id: 'brahms-lullaby',
    title: 'Brahms\' Lullaby',
    icon: Moon,
    audioSrc: 'https://cdn.jsdelivr.net/gh/zenith-wing/demos-and-assets@main/assets/audio/lullaby/brahms-lullaby.mp3',
  },
  {
    id: 'rock-a-bye-baby',
    title: 'Rock-a-bye Baby',
    icon: Bird,
    audioSrc: 'https://cdn.jsdelivr.net/gh/zenith-wing/demos-and-assets@main/assets/audio/lullaby/rock-a-bye-baby-lullaby.mp3',
  },
  {
    id: 'hush-little-baby',
    title: 'Hush, Little Baby',
    icon: Music,
    audioSrc: 'https://cdn.jsdelivr.net/gh/zenith-wing/demos-and-assets@main/assets/audio/lullaby/hush-little-baby-lullaby.mp3',
  },
  {
    id: 'all-the-pretty-horses',
    title: 'Pretty Little Horses',
    icon: Waves,
    audioSrc: 'https://cdn.jsdelivr.net/gh/zenith-wing/demos-and-assets@main/assets/audio/lullaby/all-the-pretty-little-horses.mp3',
  },
];
