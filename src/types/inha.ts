export type AppTab = 'home' | 'detail' | 'create' | 'chat' | 'profile';

export interface MenuSpec {
  name: string;
  priceKrw: number;
}

export interface SpotItem {
  id: string;
  title: string;
  shortName: string;
  area: '인하대 후문' | '동인천·신포동' | '도서관 앞·학생회관' | '인하문화의거리';
  categoryBadge: string;
  badgeTone: 'peach' | 'lavender';
  filterCategory: string;
  priceLabel: string;
  estimatedBudgetKrw: number;
  walkTimeLabel: string;
  verifiedSummary: string;
  verifiedCount: number;
  savedCount: number;
  liveSeatStatus: string;
  remainingSeats?: number;
  heroImage: string;
  galleryImages: { url: string; caption: string }[];
  menus: MenuSpec[];
  seatSpec: string;
  tips: string;
  address: string;
  tags: string[];
  mapCoords: { x: number; y: number };
  isSaved?: boolean;
  isVisited?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'peer' | 'me';
  text?: string;
  timestamp: string;
  attachedSpot?: {
    id: string;
    name: string;
    subtitle: string;
    image: string;
  };
}

export interface ReviewItem {
  id: string;
  spotId: string;
  spotName: string;
  priceKrw: number;
  comment: string;
  image: string;
  verifiedAt: string;
}

export interface StudentProfile {
  nickname: string;
  email: string;
  department: string;
  studentYear: string;
  level: number;
  levelTitle: string;
  progressPercent: number;
  points: number;
  nextLevelPoints: number;
  visitIndexPercent: number;
  checkinCount: number;
  helpfulCount: number;
  visitedCount: number;
  savedCount: number;
  avatar: string;
  stamps: { id: string; label: string; tone: 'lavender' | 'peach'; icon: 'ticket' | 'utensil' | 'umbrella' }[];
}
