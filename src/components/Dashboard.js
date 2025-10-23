import React, { useState, useRef } from 'react';
import { useGameState } from '../hooks/useGameState';
import PlayerStats from './PlayerStats';
import QuestList from './QuestList';
import CustomQuest from './CustomQuest';
import './Dashboard.css';

const Dashboard = ({ onLogout, currentUser }) => {
  const { state, saveState } = useGameState();
  const [webcamActive, setWebcamActive] = useState(false);
  const videoRef = useRef(null);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setWebcamActive(true);
      }
    } catch (err) {
      alert('Camera access denied. Please allow webcam access.');
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setWebcamActive(false);
    }
  };

  const completeQuest = async (questKey) => {
    if (state.completedQuests.includes(questKey)) {
      alert('Quest already completed today!');
      return;
    }

    const quest = state.dailyQuests.find(q => q.key === questKey);
    
    if (quest.camera) {
      await startWebcam();
      alert(`Perform ${quest.name} in front of the camera! (Click OK to simulate completion.)`);
      stopWebcam();
    } else if (quest.gps) {
      alert(`Start running ${quest.name}! (Click OK to simulate GPS tracking completion.)`);
    }

    const newState = {
      ...state,
      xp: state.xp + quest.xp,
      completedQuests: [...state.completedQuests, questKey]
    };

    checkLevelUp(newState);
    alert(`Quest Complete! Gained ${quest.xp} XP!`);
  };

  const checkLevelUp = (currentState) => {
    let newState = { ...currentState };
    
    while (newState.xp >= newState.xpToNext) {
      newState.xp -= newState.xpToNext;
      newState.level++;
      newState.statPoints += 3;
      newState.xpToNext = Math.floor(newState.xpToNext * 1.5);
      alert(`Level Up! You reached Level ${newState.level}. +3 Stat Points.`);
    }
    
    saveState(newState);
  };

  const allocateStat = (stat) => {
    if (state.statPoints <= 0) {
      alert('No stat points available!');
      return;
    }
    
    const newState = {
      ...state,
      [stat]: state[stat] + 1,
      statPoints: state.statPoints - 1
    };
    
    saveState(newState);
  };

  return (
    <div className="system-container">
      <div className="header">
        【SYSTEM】 
        <span id="userInfo">Hunter: {currentUser}</span>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>
      
      <PlayerStats 
        state={state} 
        onAllocateStat={allocateStat} 
      />
      
      <QuestList 
        state={state} 
        onCompleteQuest={completeQuest}
        saveState={saveState}
      />
      
      <CustomQuest 
        state={state} 
        saveState={saveState} 
      />
      
      <video 
        ref={videoRef} 
        autoPlay 
        style={{ 
          display: webcamActive ? 'block' : 'none',
          width: '100%',
          maxHeight: '200px',
          borderRadius: '5px',
          marginTop: '10px'
        }} 
      />
    </div>
  );
};

export default Dashboard;