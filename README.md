# AI-Powered Interview Preparation Platform

An AI-driven web platform that helps users prepare for technical and HR interviews through interactive mock sessions, real-time feedback, and personalized performance analytics.

## Features

- **User Authentication**: JWT-based secure login/signup
- **Mock Interview Modules**: HR, Technical, and Behavioral interviews
- **AI-Powered Evaluation**: Real-time feedback using OpenAI GPT
- **Performance Analytics**: Track progress and improvement areas
- **Interactive Dashboard**: Overview of interview history and scores

## Tech Stack

- **Frontend**: React, Redux Toolkit, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI Integration**: OpenAI API
- **Authentication**: JWT + bcrypt

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AI-Powered-Interview-Preparation-Platform
   ```

2. **Install dependencies**
   ```bash
   npm run install-deps
   ```

3. **Environment Setup**
   - Copy `server/.env` and update:
     - `MONGODB_URI`: Your MongoDB connection string
     - `OPENAI_API_KEY`: Your OpenAI API key
     - `JWT_SECRET`: A secure secret key

4. **Start the application**
   ```bash
   npm run dev
   ```

   This runs both frontend (http://localhost:3000) and backend (http://localhost:5000)

### Seeding Sample Questions

```bash
cd server
node -e "require('./utils/seedQuestions')().then(() => process.exit())"
```

## Project Structure

```
ai-interview-platform/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── redux/          # State management
│   │   └── utils/          # Utility functions
├── server/                 # Node.js Backend
│   ├── controllers/        # Route handlers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   └── utils/             # Utility functions
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Interview
- `GET /api/interview/questions` - Fetch questions by category
- `POST /api/interview/evaluate` - Submit answer for AI evaluation

## Usage

1. **Register/Login**: Create an account or login
2. **Choose Interview Type**: Select HR, Technical, or Behavioral
3. **Answer Questions**: Type or speak your responses
4. **Get AI Feedback**: Receive detailed evaluation and suggestions
5. **Track Progress**: View performance analytics on dashboard

## Future Enhancements

- Speech-to-text integration
- Video analysis for behavioral assessment
- Advanced analytics with charts
- Admin panel for question management
- Resume-based question generation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request