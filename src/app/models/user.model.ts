export interface User {
  id: string;
  name: string;
  email: string;
  preferences: UserPreferences;
  createdAt: Date;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  musicEnabled: boolean;
  musicVolume: number;
  notificationsEnabled: boolean;
  language: string;
}

