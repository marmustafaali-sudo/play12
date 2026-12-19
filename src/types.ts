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
  testersCount: number;
  targetTesters: number;
  currentDay: number;
  targetDays: number;
  karmaReward: number;
  createdAt: string;
  isOwn?: boolean;
  feedbacks: FeedbackNote[];
}

export interface TesterMembership {
  appId: string;
  joinedAt: string;
  daysCompleted: number;
  checkinDates: string[]; // YYYY-MM-DD
}

export interface UserProfile {
  name: string;
  handle: string;
  karma: number;
  memberships: Record<string, TesterMembership>;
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
}
