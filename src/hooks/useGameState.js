import { useState, useEffect, useCallback } from 'react';

const initialState = {
  level: 1,
  xp: 0,
  xpToNext: 100,
  strength: 10,
  agility: 10,
  vitality: 10,
  intelligence: 10,
  statPoints: 0,
  customQuests: [],
  dailyQuests: [],
  completedQuests: [],
  lastReset: new Date().toDateString(),
  dailyQuestCount: 0,
  lastQuestGenerated: 0
};

export const useGameState = () => {
  const [state, setState] = useState(() => 
    JSON.parse(localStorage.getItem('soloSystem')) || initialState
  );

  const saveState = useCallback((newState) => {
    localStorage.setItem('soloSystem', JSON.stringify(newState));
    setState(newState);
  }, []);

  const generateDailyQuests = useCallback(() => {
    const difficultyMultiplier = 1 + (state.level - 1) * 0.3;
    const baseQuests = [
      { 
        key: 'pushups', 
        name: `Push-ups x${Math.floor((50 + state.level * 3) * difficultyMultiplier)}`, 
        xp: Math.floor((20 + state.level * 5) * difficultyMultiplier), 
        camera: true 
      },
      { 
        key: 'situps', 
        name: `Sit-ups x${Math.floor((40 + state.level * 2) * difficultyMultiplier)}`, 
        xp: Math.floor((20 + state.level * 5) * difficultyMultiplier), 
        camera: true 
      },
      { 
        key: 'run', 
        name: `Run ${((10 + state.level * 0.2) * difficultyMultiplier).toFixed(1)}km`, 
        xp: Math.floor((30 + state.level * 10) * difficultyMultiplier), 
        gps: true 
      }
    ];

    const scaledCustomQuests = state.customQuests.map(q => ({
      ...q,
      name: q.name.replace(/Lv\d+/, `Lv${state.level}`),
      xp: Math.floor((q.baseXp + state.level * 5) * difficultyMultiplier)
    }));

    const newState = {
      ...state,
      dailyQuests: [...baseQuests, ...scaledCustomQuests],
      completedQuests: [],
      dailyQuestCount: 0
    };
    
    saveState(newState);
  }, [state, saveState]);

  const checkDailyReset = useCallback(() => {
    const now = new Date().toDateString();
    if (state.lastReset !== now) {
      const newState = {
        ...state,
        lastReset: now,
        dailyQuestCount: 0,
        lastQuestGenerated: 0
      };
      setState(newState);
      generateDailyQuests();
      return true;
    }
    return false;
  }, [state, generateDailyQuests]);

  useEffect(() => {
    checkDailyReset();
    const interval = setInterval(checkDailyReset, 60000);
    return () => clearInterval(interval);
  }, [checkDailyReset]);

  return {
    state,
    saveState,
    generateDailyQuests,
    checkDailyReset
  };
};