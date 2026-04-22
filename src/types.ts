export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverUrl: string;
}

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

export interface Position {
  x: number;
  y: number;
}
