import { CipherMethod, PuzzleState } from '../types';

export const generatePuzzle = (text: string, stage: number = 1): PuzzleState => {
  let method = CipherMethod.REVERSE;
  let encrypted = '';
  let shiftAmount = 0;

  if (stage === 1) {
    // Stage 1: Reverse only
    method = CipherMethod.REVERSE;
    encrypted = text.split('').reverse().join('');
  } else if (stage === 2) {
    // Stage 2: Caesar Cipher (Shift 1 for simplicity as requested, or random small amount)
    method = CipherMethod.CAESAR;
    shiftAmount = 1; // Fixed to 1 as per user request "1文字ずらし"
    encrypted = caesarCipher(text, shiftAmount);
  } else if (stage === 3) {
    // Stage 3: Reverse + Caesar
    method = CipherMethod.REVERSE_CAESAR;
    shiftAmount = 1;
    const shifted = caesarCipher(text, shiftAmount);
    encrypted = shifted.split('').reverse().join('');
  }

  return {
    original: text,
    encrypted,
    method,
    shiftAmount
  };
};

const caesarCipher = (str: string, shift: number): string => {
  return str.split('').map(char => {
    const code = char.charCodeAt(0);
    // Simple shift logic
    return String.fromCharCode(code + shift);
  }).join('');
};

export const simulatePublicKeyEncrypt = (text: string): string => {
  // Simulate a complex looking hash/encryption
  return btoa(unescape(encodeURIComponent(text))).split('').reverse().join('') + '=XYZ';
};

export const simulateDigitalSignature = (text: string): string => {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `SIG-${Math.abs(hash).toString(16).toUpperCase()}-${Date.now().toString(36)}`;
};