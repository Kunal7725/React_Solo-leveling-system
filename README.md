# Solo System Simulator - React Version

A React-based fitness gamification app that converts your workouts into an RPG-style leveling system.

## Features

- **User Authentication**: Login/Register system with local storage
- **RPG-Style Progression**: Level up, gain XP, and allocate stat points
- **Daily Quests**: Auto-generated fitness challenges that scale with your level
- **Custom Quests**: Create your own workout challenges
- **Camera Integration**: Use webcam for exercise verification
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js      # Main game interface
│   ├── Login.js          # Authentication component
│   ├── PlayerStats.js    # Stats and level display
│   ├── QuestList.js      # Daily quests management
│   └── CustomQuest.js    # Custom quest creation
├── hooks/
│   ├── useAuth.js        # Authentication logic
│   └── useGameState.js   # Game state management
├── App.js                # Main app with routing
└── index.js              # React entry point
```

## How to Play

1. **Register/Login**: Create an account or login with existing credentials
2. **Complete Quests**: Perform exercises to gain XP and level up
3. **Allocate Stats**: Use stat points to improve your character
4. **Create Custom Quests**: Add your own workout challenges
5. **Daily Reset**: New quests are generated each day

## Technologies Used

- React 18
- React Router DOM
- Local Storage for data persistence
- CSS3 with responsive design
- WebRTC for camera access