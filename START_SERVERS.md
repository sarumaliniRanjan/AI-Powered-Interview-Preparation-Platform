# How to Start Both Servers

## Method 1: Use npm run dev (Recommended)
```bash
cd AI-Powered-Interview-Preparation-Platform
npm run dev
```
This starts both frontend and backend automatically.

## Method 2: Start Manually (Two Terminals)

### Terminal 1 - Backend Server
```bash
cd AI-Powered-Interview-Preparation-Platform/server
npm start
```
Should show: "Server running on port 9999"

### Terminal 2 - Frontend Server  
```bash
cd AI-Powered-Interview-Preparation-Platform/client
npm start
```
Should show: "Local: http://localhost:3000"

## Verify Both Are Running
- Backend: http://localhost:9999/api/health
- Frontend: http://localhost:3000

## If npm run dev doesn't work:
1. Check package.json in root folder has dev script
2. Install concurrently: `npm install concurrently --save-dev`
3. Or start manually with two terminals