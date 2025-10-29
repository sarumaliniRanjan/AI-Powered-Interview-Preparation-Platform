# How to Get MongoDB Atlas Connection String

## Step 1: Create Account
1. Go to https://www.mongodb.com/atlas
2. Click "Try Free"
3. Sign up with email

## Step 2: Create Cluster
1. Choose "M0 Sandbox" (FREE)
2. Select "AWS" provider
3. Choose closest region
4. Click "Create Cluster"

## Step 3: Create Database User
1. Click "Database Access" in left menu
2. Click "Add New Database User"
3. Username: `aiuser`
4. Password: `aipass123`
5. Select "Read and write to any database"
6. Click "Add User"

## Step 4: Allow IP Access
1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere"
4. Click "Confirm"

## Step 5: Get Connection String
1. Click "Database" in left menu
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with `aipass123`

## Step 6: Update .env File
```
MONGODB_URI=mongodb+srv://aiuser:aipass123@cluster0.xxxxx.mongodb.net/ai-interview-platform?retryWrites=true&w=majority
```

## Example Connection String:
```
mongodb+srv://aiuser:aipass123@cluster0.abc12.mongodb.net/ai-interview-platform?retryWrites=true&w=majority
```