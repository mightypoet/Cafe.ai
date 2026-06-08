export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'brand' | 'admin';
  xp: number;
  level: string;
  walletBalance: number;
}

export interface Restaurant {
  id: string;
  name: string;
  coverImage: string;
  rating: number;
  tags: string[];
  isOpen: boolean;
  address: string;
}

export interface Offer {
  id: string;
  restaurantId: string;
  title: string;
  description: string;
  xpReward: number;
}
