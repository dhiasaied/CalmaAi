/**
 * Constantes de l'application
 * Centralise toutes les valeurs magiques et configurations
 */

export const APP_CONSTANTS = {
  // Storage keys
  STORAGE_KEYS: {
    JOURNAL: 'calmaai_journal_entries',
    USER: 'calmaai_user',
    PREFERENCES: 'calmaai_preferences'
  },

  // Chart configuration
  CHART: {
    MOOD_RANGE: {
      MIN: -100,
      MAX: 100
    },
    DAYS_TO_DISPLAY: 30,
    COLORS: {
      PRIMARY: 'rgba(147, 51, 234, 1)',
      PRIMARY_ALPHA: 'rgba(147, 51, 234, 0.2)',
      BACKGROUND_COLORS: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)',
        'rgba(255, 159, 64, 0.6)',
        'rgba(199, 199, 199, 0.6)',
        'rgba(83, 102, 255, 0.6)',
        'rgba(255, 99, 255, 0.6)',
        'rgba(99, 255, 132, 0.6)'
      ]
    }
  },

  // Time periods
  TIME_PERIODS: {
    WEEK_DAYS: 7,
    MONTH_DAYS: 30
  },

  // Streak thresholds
  STREAK: {
    FIRE_THRESHOLD: 7,
    STAR_THRESHOLD: 3
  },

  // Mood thresholds
  MOOD: {
    HAPPY_THRESHOLD: 50,
    NEUTRAL_THRESHOLD: 0,
    SAD_THRESHOLD: -50
  },

  // Analysis delays (ms)
  ANALYSIS: {
    DELAY: 1000,
    MIN_DELAY: 500,
    MAX_DELAY: 2000
  },

  // Default preferences
  DEFAULT_PREFERENCES: {
    theme: 'light',
    musicEnabled: true,
    musicVolume: 50,
    notificationsEnabled: true,
    language: 'fr'
  }
} as const;

