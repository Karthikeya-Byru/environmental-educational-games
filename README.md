# Environmental Educational Games

This repository contains six interactive educational games built with Phaser.js. These games are designed to teach environmental concepts in a fun and engaging way. The games are responsive and can be integrated into a frontend and backend system.

## Games Included
1. **SortingWasteGame**: Drag and drop waste items into the correct bins.
2. **PlasticRunGame**: An endless runner game to collect plastic and avoid obstacles.
3. **ThreeRsGame**: Answer questions about reducing, reusing, and recycling.
4. **EwasteGame**: Learn proper disposal methods for e-waste.
5. **CompostGame**: Identify items that can be composted.
6. **FinalQuizGame**: A quiz to test knowledge from all the games.

## Prerequisites
- Node.js installed on your system.
- A frontend framework (e.g., React) for integration.
- A backend (e.g., Node.js with Express) for serving the games and handling data.

## Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/environmental-educational-games.git
cd environmental-educational-games
```

### 2. Install Dependencies
If you plan to use a Node.js server, ensure you have `package.json` configured. Install dependencies:
```bash
npm install
```

### 3. Run the Server
Start a local server to serve the games:
```bash
node server.js
```
The games will be available at `http://localhost:3000`.

### 4. Integrate with Frontend
- Copy the game files (`*.js` and `*.html`) into your frontend project.
- Use an iframe or a React component to embed the games.

### 5. Integrate with Backend
- Use your backend to serve the game files.
- Add API endpoints to save scores or user progress.

## File Structure
```
.
├── SortingWasteGame.js
├── PlasticRunGame.js
├── ThreeRsGame.js
├── EwasteGame.js
├── CompostGame.js
├── FinalQuizGame.js
├── index.html
├── server.js
└── README.md
```

## Notes
- Ensure the server is running on the same domain as your frontend to avoid CORS issues.
- Modify `server.js` to serve additional assets if needed.

## License
This project is licensed under the MIT License.
