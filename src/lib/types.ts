// Language and i18n types
export type Language = 'ar' | 'fr' | 'en';
export type Direction = 'rtl' | 'ltr';

export interface LanguageConfig {
  code: Language;
  name: string;
  nativeName: string;
  direction: Direction;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  language: Language;
  tier: 'free' | 'premium' | 'enterprise';
  createdAt: Date;
  emailVerified: boolean;
}

// Stock market types
export interface Stock {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high52Week: number;
  low52Week: number;
}

export interface MarketIndex {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface OPCVM {
  id: string;
  name: string;
  category: string;
  manager: string;
  nav: number;
  performance1Y: number;
  riskLevel: 1 | 2 | 3 | 4 | 5;
}

export interface Watchlist {
  id: string;
  name: string;
  items: string[];
}

export interface Notification {
  id: string;
  type: 'alert' | 'news' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
