
export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  WON = 'WON'
}

export interface GuessRecord {
  value: number;
  result: 'too_high' | 'too_low' | 'correct';
  timestamp: number;
}

export interface RangeOption {
  label: string;
  max: number;
}

export const RANGES: RangeOption[] = [
  { label: '1 tot 10', max: 10 },
  { label: '1 tot 50', max: 50 },
  { label: '1 tot 100', max: 100 },
  { label: '1 tot 1500', max: 1500 },
  { label: '1 tot 15000', max: 15000 }
];
