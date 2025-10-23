import React from 'react';

const PlayerStats = ({ state, onAllocateStat }) => {
  return (
    <div className="stats">
      <h3>Player Stats</h3>
      <div className="level-up">Level: {state.level}</div>
      <div className="xp-bar">
        <div 
          className="xp-fill" 
          style={{ width: `${(state.xp / state.xpToNext) * 100}%` }}
        />
      </div>
      <div>XP: {state.xp} / {state.xpToNext}</div>
      <div className="stat-row">Strength: <span>{state.strength}</span></div>
      <div className="stat-row">Agility: <span>{state.agility}</span></div>
      <div className="stat-row">Vitality: <span>{state.vitality}</span></div>
      <div className="stat-row">Intelligence: <span>{state.intelligence}</span></div>
      <div>Stat Points: {state.statPoints}</div>
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        <button onClick={() => onAllocateStat('strength')}>+STR</button>
        <button onClick={() => onAllocateStat('agility')}>+AGI</button>
        <button onClick={() => onAllocateStat('vitality')}>+VIT</button>
        <button onClick={() => onAllocateStat('intelligence')}>+INT</button>
      </div>
    </div>
  );
};

export default PlayerStats;