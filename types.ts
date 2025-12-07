export enum CipherMethod {
  CAESAR = 'CAESAR',
  REVERSE = 'REVERSE',
  REVERSE_CAESAR = 'REVERSE_CAESAR',
  BASE64 = 'BASE64'
}

export interface PuzzleState {
  original: string;
  encrypted: string;
  method: CipherMethod;
  shiftAmount?: number; // For Caesar
}

export interface ChatMessage {
  id: string;
  text: string;
  encryptedText: string;
  isMine: boolean;
  timestamp: number;
}