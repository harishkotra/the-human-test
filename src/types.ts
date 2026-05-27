export interface LevelDef {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  instruction: string;
}

export interface GameState {
  currentLevelIndex: number; // 0 to 9
  startTime: number | null;
  endTime: number | null;
  elapsedTime: number; // in seconds
  isRunning: boolean;
  isCompleted: boolean;
  mistakes: number;
  personalBest: number | null; // in seconds
  failedAttemptsAtCurrentLevel: number;
  lastBestBeaten: boolean;
}

export type ThemeType = 'windows' | 'sterile';
