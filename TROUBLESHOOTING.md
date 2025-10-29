# Troubleshooting Guide

## Common Issues and Solutions

### 1. Application Running Too Long / Hanging

**Root Cause**: Existing Node.js processes blocking ports or MongoDB connection timeout

**Solutions**:
```bash
# Option 1: Use the automated startup script
npm start

# Option 2: Manual cleanup
taskkill /F /IM node.exe
npm run dev

# Option 3: Use batch file
start.bat
```

### 2. Port Already in Use

**Error**: `EADDRINUSE: address already in use :::3000` or `:::9999`

**Solution**:
```bash
# Kill processes using the ports
netstat -ano | findstr :3000
netstat -ano | findstr :9999
taskkill /F /PID [PID_NUMBER]
```

### 3. MongoDB Connection Issues

**Error**: `Database connection error`

**Solutions**:
- App will continue with in-memory fallback storage
- To fix MongoDB:
```bash
# Start MongoDB service
net start MongoDB

# Or check if running
tasklist /FI "IMAGENAME eq mongod.exe"
```

### 4. 500 Server Error

**Root Cause**: Missing dependencies or server startup issues

**Solution**:
```bash
# Reinstall dependencies
npm run install-deps

# Use clean start
npm run clean-start
```

### 5. Client Won't Load

**Check**:
- Frontend runs on http://localhost:3000
- Backend runs on http://localhost:9999
- Both should start automatically with `npm run dev`

## Quick Start Commands

```bash
# Recommended: Automated startup with cleanup
npm start

# Alternative: Direct development mode
npm run dev

# Emergency: Clean restart
npm run clean-start
```

## Environment Setup

Ensure your `.env` file in `/server` contains:
```
PORT=9999
MONGODB_URI=mongodb://localhost:27017/ai-interview-platform
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=your-openai-api-key-here
NODE_ENV=development
```