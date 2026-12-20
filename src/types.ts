export type Language = 'tr' | 'en';

export type AppCategory =
  | 'games'
  | 'tools'
  | 'productivity'
  | 'education'
  | 'lifestyle'
  | 'finance';

export interface FeedbackNote {
  id: string;
  author: string;
  text: string;
  device: string;
  createdAt: string;
}

export interface TestApp {
  id: string;
  name: string;
  packageId: string;
  developerName: string;
  developerHandle: string;
  category: AppCategory;
  descriptionTr: string;
  descriptionEn: string;
  googleGroupUrl: string;
  playWebUrl: string;
  playAndroidUrl: string;
  accentColor: string;
  iconUrl: string;
  isListed: boolean;
  instructions: string;
  testersCount: number;
  targetTesters: number;
  currentDay: number;
  targetDays: number;
  karmaReward: number;
  createdAt: string;
  isOwn?: boolean;
  feedbacks: FeedbackNote[];
}

export interface PackMember {
  appId: string;
  name: string;
  packageId: string;
  developerName: string;
  iconUrl: string;
  accentColor: string;
  googleGroupUrl: string;
  playWebUrl: string;
  isOwn: boolean;
}

export interface Pack {
  id: string;
  name: string;
  status: 'open' | 'active' | 'completed';
  maxSlots: number;
  durationDays: number;
  currentDay: number;
  isUserMember: boolean;
  todayCheckedAppIds: string[];
  totalCheckins: number;
  members: PackMember[];
}

export interface TesterMembership {
  appId: string;
  joinedAt: string;
  daysCompleted: number;
  checkinDates: string[];
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  handle: string;
  karma: number;
  reputation: number;
  strikes: number;
  setupCompleted: boolean;
}

export interface NewAppInput {
  name: string;
  packageId: string;
  developerName: string;
  category: AppCategory;
  descriptionTr: string;
  descriptionEn: string;
  googleGroupUrl: string;
  playWebUrl: string;
  playAndroidUrl: string;
  accentColor: string;
  iconUrl?: string;
  instructions?: string;
  listNow?: boolean;
}
