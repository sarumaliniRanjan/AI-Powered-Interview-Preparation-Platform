# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create new cluster (free tier)
4. Create database user:
   - Username: `aiuser`
   - Password: `aipass123`
5. Add IP address: `0.0.0.0/0` (allow all)
6. Get connection string and update .env

## Option 2: Local MongoDB

1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB service
4. Update .env: `MONGODB_URI=mongodb://localhost:27017/ai-interview-platform`

## Option 3: Use Current Fallback System

The app already works without MongoDB using in-memory storage.
No additional setup needed.