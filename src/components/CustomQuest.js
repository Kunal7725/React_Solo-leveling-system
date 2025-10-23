import React, { useState } from 'react';

const CustomQuest = ({ state, saveState }) => {
  const [questName, setQuestName] = useState('');
  const [questXp, setQuestXp] = useState('');

  const addCustomQuest = () => {
    if (!questName || !questXp || isNaN(questXp)) {
      alert('Please fill all fields with valid data!');
      return;
    }

    const newCustomQuest = {
      key: `custom_${Date.now()}`,
      name: `${questName} (Lv${state.level})`,
      baseXp: parseInt(questXp),
      xp: parseInt(questXp) + state.level * 5,
      camera: questName.toLowerCase().includes('push') || questName.toLowerCase().includes('sit')
    };

    const difficultyMultiplier = 1 + (state.level - 1) * 0.3;
    const scaledCustomQuests = [...state.customQuests, newCustomQuest].map(q => ({
      ...q,
      name: q.name.replace(/Lv\d+/, `Lv${state.level}`),
      xp: Math.floor((q.baseXp + state.level * 5) * difficultyMultiplier)
    }));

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

    const newState = {
      ...state,
      customQuests: [...state.customQuests, newCustomQuest],
      dailyQuests: [...baseQuests, ...scaledCustomQuests],
      completedQuests: []
    };

    saveState(newState);
    setQuestName('');
    setQuestXp('');
  };

  return (
    <div className="custom-quest">
      <h3>Create Custom Quest</h3>
      <input
        type="text"
        placeholder="Quest Name (e.g., Squats x20)"
        value={questName}
        onChange={(e) => setQuestName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Base XP Reward (e.g., 20)"
        value={questXp}
        onChange={(e) => setQuestXp(e.target.value)}
      />
      <button onClick={addCustomQuest}>Add Quest</button>
    </div>
  );
};

export default CustomQuest;