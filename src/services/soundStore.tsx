import React, { createContext, useContext, useEffect, useState } from 'react';
import { SoundCue, soundEngine, SoundMode } from './soundEngine';

const SOUND_STORAGE_KEY = 'interactup_sound_mode';

function loadInitialSoundMode(): SoundMode {
  if (typeof window === 'undefined') return 'funny';
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (
      saved === 'funny' ||
      saved === 'futuristic' ||
      saved === 'minimal' ||
      saved === 'silent'
    ) {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'funny';
}

interface SoundContextValue {
  soundMode: SoundMode;
  setSoundMode: (mode: SoundMode) => void;
  playCue: (cue: SoundCue) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundMode, setSoundModeState] = useState<SoundMode>(loadInitialSoundMode);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundMode);
    } catch {
      // ignore
    }
  }, [soundMode]);

  const setSoundMode = (mode: SoundMode) => {
    setSoundModeState(mode);
    if (mode !== 'silent') {
      soundEngine.play('click', mode);
    }
  };

  const playCue = (cue: SoundCue) => {
    soundEngine.play(cue, soundMode);
  };

  return (
    <SoundContext.Provider value={{ soundMode, setSoundMode, playCue }}>
      {children}
    </SoundContext.Provider>
  );
};

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used inside SoundProvider');
  return ctx;
}
