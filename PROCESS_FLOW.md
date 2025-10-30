# Process Flow - AI Interview Platform

## User Journey Flow

### 1. Authentication Flow
```
User Access → Register/Login → JWT Token → Dashboard
```

### 2. Interview Process Flow
```
Dashboard → Select Interview Type → Fetch Questions → Answer Questions → AI Evaluation → Results & Feedback
```

### 3. System Architecture Flow
```
Frontend (React) → API Calls → Backend (Express) → Database (MongoDB) → AI Service (OpenAI)
```

## Detailed Process Steps

### Authentication Process
1. **User Registration**
   - Input: email, password, name
   - Process: bcrypt hash password → save to MongoDB
   - Output: JWT token

2. **User Login**
   - Input: email, password
   - Process: verify credentials → generate JWT
   - Output: authenticated session

### Interview Process
1. **Question Fetching**
   - Input: interview type (HR/Technical/Behavioral)
   - Process: query MongoDB questions collection
   - Output: random questions array

2. **Answer Evaluation**
   - Input: user answer, question context
   - Process: send to OpenAI API → analyze response
   - Output: score, feedback, suggestions

3. **Results Storage**
   - Input: interview data, scores
   - Process: save to user's interview history
   - Output: performance analytics

## API Flow
```
Client Request → Auth Middleware → Route Handler → Controller → Database/AI Service → Response
```

## Data Flow
```
User Input → Frontend Validation → API Call → Backend Processing → Database Storage → Response to Client
```

## Error Handling Flow
```
Error Occurs → Catch Block → Log Error → Send User-Friendly Message → Frontend Display
```