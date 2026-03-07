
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
  { id: "p1", url: "/images-optimized/_MG_8993-1200w.webp", title: "Golden Hour Portrait", category: "Portrait Series", date: "06.02.26" },
  { id: "p2", url: "/images-optimized/_MG_9089-1200w.webp", title: "Urban Elegance", category: "Fashion Editorial", date: "06.02.26" },
  { id: "p3", url: "/images-optimized/_MG_9098-1200w.webp", title: "Natural Light Study", category: "Portrait Collection", date: "06.02.26" },
  { id: "p4", url: "/images-optimized/_MG_9113-1200w.webp", title: "Minimalist Aesthetic", category: "Fine Art", date: "06.02.26" },
  { id: "p5", url: "/images-optimized/_MG_9162-1200w.webp", title: "Timeless Moment", category: "Portrait Series", date: "06.02.26" },
  { id: "p6", url: "/images-optimized/_MG_9219-1200w.webp", title: "Contemporary Vision", category: "Editorial", date: "06.02.26" },
  { id: "p7", url: "/images-optimized/_MG_9336-1200w.webp", title: "Authentic Expression", category: "Portrait Study", date: "06.02.26" },
  { id: "p8", url: "/images-optimized/_MG_9353-1200w.webp", title: "Light and Shadow", category: "Fine Art Series", date: "06.02.26" },
  { id: "p9", url: "/images-optimized/_MG_9357-1200w.webp", title: "Candid Moment", category: "Documentary", date: "06.02.26" },
  { id: "p10", url: "/images-optimized/_MG_9372-1200w.webp", title: "Refined Elegance", category: "Fashion", date: "06.02.26" },
  { id: "p11", url: "/images-optimized/_MG_9373-1200w.webp", title: "Modern Portrait", category: "Editorial Series", date: "06.02.26" },
  { id: "p12", url: "/images-optimized/_MG_9480-1200w.webp", title: "Artistic Vision", category: "Fine Art", date: "06.02.26" },
  { id: "p13", url: "/images-optimized/_MG_9610-1200w.webp", title: "Sophisticated Style", category: "Fashion Editorial", date: "06.02.26" },
  { id: "p14", url: "/images-optimized/_MG_9736-1200w.webp", title: "Natural Beauty", category: "Portrait Collection", date: "06.02.26" },
  { id: "p15", url: "/images-optimized/_MG_9769-1200w.webp", title: "Captured Essence", category: "Portrait Series", date: "06.02.26" },
  { id: "p16", url: "/images-optimized/_MG_9804-1200w.webp", title: "Timeless Grace", category: "Fine Art Portrait", date: "06.02.26" },
  { id: "p17", url: "/images-optimized/_MG_9913-1200w.webp", title: "Serene Moment", category: "Portrait Series", date: "06.02.26" },
  { id: "p18", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.55.35 AM-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p19", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.55.36 AM (1)-800w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p20", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.55.36 AM-800w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p21", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.55.42 AM-800w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p22", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.56.21 AM-800w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p23", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.56.32 AM (1)-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p24", url: "/images-optimized/WhatsApp Image 2026-02-18 at 9.56.32 AM-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p25", url: "/images-optimized/_MG_0250-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p26", url: "/images-optimized/_MG_0256-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p27", url: "/images-optimized/_MG_0281-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p28", url: "/images-optimized/_MG_0379-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p29", url: "/images-optimized/_MG_0503-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p30", url: "/images-optimized/_MG_0515-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p31", url: "/images-optimized/_MG_0521-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p32", url: "/images-optimized/_MG_0560-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p33", url: "/images-optimized/_MG_0275-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p34", url: "/images-optimized/_MG_0295-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p35", url: "/images-optimized/_MG_0312-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p36", url: "/images-optimized/_MG_0332-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p37", url: "/images-optimized/_MG_0339-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p38", url: "/images-optimized/_MG_0356-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p39", url: "/images-optimized/_MG_0374-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p40", url: "/images-optimized/_MG_0384-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p41", url: "/images-optimized/_MG_0395-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p42", url: "/images-optimized/_MG_0398-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p43", url: "/images-optimized/_MG_0429-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p44", url: "/images-optimized/_MG_0444-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p45", url: "/images-optimized/_MG_0460-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p46", url: "/images-optimized/_MG_0462-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p47", url: "/images-optimized/_MG_0465-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p48", url: "/images-optimized/_MG_0474-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p49", url: "/images-optimized/_MG_0482-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p50", url: "/images-optimized/_MG_0488-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p51", url: "/images-optimized/_MG_0511-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p52", url: "/images-optimized/_MG_0524-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p53", url: "/images-optimized/_MG_0525-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p54", url: "/images-optimized/_MG_0527-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p55", url: "/images-optimized/_MG_0528-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p56", url: "/images-optimized/_MG_0532-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p57", url: "/images-optimized/_MG_0534-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p58", url: "/images-optimized/_MG_0537-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p59", url: "/images-optimized/_MG_0558-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p60", url: "/images-optimized/_MG_0566-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "22.02.26" },
  { id: "p61", url: "/images-optimized/_MG_1081-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p62", url: "/images-optimized/_MG_1085-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p63", url: "/images-optimized/_MG_1109-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p64", url: "/images-optimized/_MG_1110-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p65", url: "/images-optimized/_MG_1113-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p66", url: "/images-optimized/_MG_1120-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p67", url: "/images-optimized/_MG_1126-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p68", url: "/images-optimized/_MG_1129-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p69", url: "/images-optimized/_MG_1147-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p70", url: "/images-optimized/_MG_1151-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p71", url: "/images-optimized/_MG_1160-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p72", url: "/images-optimized/_MG_1179-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p73", url: "/images-optimized/_MG_1215-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p74", url: "/images-optimized/_MG_1226-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p75", url: "/images-optimized/_MG_1230-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p76", url: "/images-optimized/_MG_1237-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p77", url: "/images-optimized/_MG_1238-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p78", url: "/images-optimized/_MG_1241-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p79", url: "/images-optimized/_MG_1249-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p80", url: "/images-optimized/_MG_1257-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p81", url: "/images-optimized/_MG_1282-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p82", url: "/images-optimized/_MG_1285-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p83", url: "/images-optimized/_MG_1287-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p84", url: "/images-optimized/_MG_1289-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p85", url: "/images-optimized/_MG_1291-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
  { id: "p86", url: "/images-optimized/_MG_1296-1200w.webp", title: "New Portrait", category: "Latest Collection", date: "07.03.26" },
];
// Combined array of all photos for masonry gallery
export const ALL_PHOTOS: Photo[] = STANDALONE_PHOTOS;
