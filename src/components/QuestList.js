import React from 'react';

const QuestList = ({ state, onCompleteQuest, saveState }) => {
  const generateNewDailyQuest = () => {
    const now = Date.now();
    const timeSinceLastQuest = now - state.lastQuestGenerated;
    const hoursLeft = Math.ceil((86400000 - timeSinceLastQuest) / 3600000);
    
    if (timeSinceLastQuest < 86400000) {
      alert(`You must wait ${hoursLeft} more hour(s) before generating a new daily quest!`);
      return;
    }
    
    if (state.dailyQuestCount >= 3) {
      alert('Maximum daily quests reached! Complete existing quests or wait for tomorrow.');
      return;
    }
    
    const difficultyMultiplier = 1 + (state.level - 1) * 0.2;
    const questTypes = [
      { type: 'pushups', base: 30, camera: true },
      { type: 'situps', base: 25, camera: true },
      { type: 'squats', base: 35, camera: true },
      { type: 'plank', base: 60, camera: true },
      { type: 'walk', base: 5, gps: true }
    ];
    
    const randomQuest = questTypes[Math.floor(Math.random() * questTypes.length)];
    const amount = Math.floor(randomQuest.base * difficultyMultiplier * (1 + state.level * 0.1));
    const xpReward = Math.floor(15 * difficultyMultiplier * (1 + state.level * 0.2));
    
    const newQuest = {
      key: `daily_${Date.now()}`,
      name: randomQuest.type === 'walk' ? `Walk ${amount}km` : `${randomQuest.type.charAt(0).toUpperCase() + randomQuest.type.slice(1)} x${amount}`,
      xp: xpReward,
      camera: randomQuest.camera,
      gps: randomQuest.gps
    };
    
    const newState = {
      ...state,
      dailyQuests: [...state.dailyQuests, newQuest],
      dailyQuestCount: state.dailyQuestCount + 1,
      lastQuestGenerated: now
    };
    
    saveState(newState);
    alert(`New quest generated: ${newQuest.name} (${newQuest.xp} XP)`);
  };

  return (
    <div className="quests">
      <h3>Daily Quests</h3>
      <div>
        {state.dailyQuests.map(quest => (
          <div key={quest.key} className="quest-item">
            <span>{quest.name}</span>
            {state.completedQuests.includes(quest.key) ? (
              <span style={{ color: '#00ff00', fontWeight: 'bold' }}>Completed</span>
            ) : (
              <button onClick={() => onCompleteQuest(quest.key)}>
                {quest.camera ? 'Start Camera' : quest.gps ? 'Start GPS' : 'Complete'}
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={generateNewDailyQuest} style={{ marginTop: '10px' }}>
        Get New Daily Quest
      </button>
    </div>
  );
};

export default QuestList;