
import { Photo, Album } from './types';

export const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000",
    title: "Still Moments",
    subtitle: "Visual Poet / Photography by Claudiu"
  },
  {
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000",
    title: "The Quiet Hour",
    subtitle: "Portrait & Fine Art Photography"
  }
];

export const ALBUMS: Album[] = [
  {
    id: "milan-edit",
    title: "The Milan Edit",
    date: "OCT 2024",
    coverUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000",
    description: "High fashion meets Italian architecture.",
    photos: [
      { id: "e1", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1000", title: "Midnight Silk", category: "Piece 01", date: "12.10.24" },
      { id: "e2", url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000", title: "Concrete Jungle", category: "Piece 02", date: "14.10.24" },
      { id: "e3", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000", title: "The Gaze", category: "Piece 03", date: "15.10.24" },
    ]
  },
  {
    id: "tuscan-hills",
    title: "Tuscan Vows",
    date: "JUN 2024",
    coverUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
    description: "Intimate wedding documentation in Tuscany.",
    photos: [
      { id: "w1", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000", title: "The Dance", category: "Frame 01", date: "05.06.24" },
      { id: "w2", url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000", title: "The Feast", category: "Frame 02", date: "06.06.24" },
    ]
  },
  {
    id: "noir-studies",
    title: "Noir Studies",
    date: "JAN 2024",
    coverUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000",
    description: "A deep dive into monochromatic shadows.",
    photos: [
      { id: "n1", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000", title: "Paris Noir", category: "Study 01", date: "22.01.24" },
    ]
  },
  {
    id: "raw-portrait",
    title: "Raw Portraits",
    date: "MAR 2024",
    coverUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000",
    description: "Unfiltered human emotion.",
    photos: []
  }
];

export const STANDALONE_PHOTOS: Photo[] = [
  { id: "s1", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000", title: "Parisian Nightfall", category: "Personal Pieces", date: "11.08.24" },
  { id: "s2", url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000", title: "Mist Over Tatras", category: "Visual Journal", date: "04.09.24" },
  { id: "s3", url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1000", title: "Ethereal Flame", category: "Artistic Series", date: "15.02.24" },
  { id: "s4", url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1000", title: "Nature's Geometry", category: "Botanical Study", date: "20.05.24" },
  { id: "s5", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000", title: "Sunlight Forest", category: "Atmosphere", date: "01.07.24" },
  { id: "s6", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000", title: "Alpine Serenity", category: "Landscape", date: "30.09.24" },
];
