# Project Summary

## AI-Powered Interview Preparation Platform

**Type**: Full-stack web application  
**Purpose**: Interactive mock interview platform with AI feedback

## Tech Stack
- **Frontend**: React + Redux + TailwindCSS (Port 3001)
- **Backend**: Node.js + Express (Port 9999)  
- **Database**: MongoDB
- **AI**: OpenAI GPT API

## Key Features
- JWT authentication
- Mock interviews (HR/Technical/Behavioral)
- Real-time AI evaluation
- Performance analytics dashboard

## Project Structure
```
├── client/          # React frontend
├── server/          # Node.js backend
├── package.json     # Root scripts
└── README.md        # Full documentation
```

## Quick Start
```bash
npm run install-deps
npm run dev
```

## Access Points
- Frontend: http://localhost:3001
- Backend API: http://localhost:9999
- Health Check: http://localhost:9999/api/health

## Environment Required
- MongoDB URI
- OpenAI API Key
- JWT Secret

## Status
✅ Core functionality implemented  
🔄 Ready for deployment