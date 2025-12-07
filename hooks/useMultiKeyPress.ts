import { useState, useEffect } from 'react';

export const useMultiKeyPress = (targetKeys: string[], callback: () => void) => {
  const [keysPressed, setKeysPressed] = useState<Set<string>>(new Set());

  useEffect(() => {
    const downHandler = ({ key }: KeyboardEvent) => {
      setKeysPressed(prev => {
        const newSet = new Set(prev);
        newSet.add(key.toLowerCase());
        return newSet;
      });
    };

    const upHandler = ({ key }: KeyboardEvent) => {
      setKeysPressed(prev => {
        const newSet = new Set(prev);
        newSet.delete(key.toLowerCase());
        return newSet;
      });
    };

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  }, []);

  useEffect(() => {
    // Check if all target keys are pressed
    const allPressed = targetKeys.every(k => keysPressed.has(k.toLowerCase()));
    if (allPressed) {
      callback();
    }
  }, [keysPressed, targetKeys, callback]);
};