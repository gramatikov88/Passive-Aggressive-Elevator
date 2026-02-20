export interface MoveResult {
  nextFloor: number;
  ruleDescription: string;
  isWin: boolean;
  effectType: 'neutral' | 'good' | 'bad' | 'chaos';
}

export interface LogEntry {
  id: number;
  from: number;
  buttonPressed: number;
  to: number;
  message: string;
}

export enum GameState {
  PLAYING,
  WON,
  LOST // Optional if we add a turn limit
}