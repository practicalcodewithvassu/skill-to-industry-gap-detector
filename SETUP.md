# Installation & Setup Guide

## 📋 Prerequisites

Before you start, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Cloud) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional) - [Download](https://git-scm.com/)

## 🚀 Quick Start

### Step 1: Clone or Download the Project

```bash
# Clone the repository (if using git)
git clone <repository-url>
cd "Skill to industry gap detector"

# Or if downloaded as ZIP, extract and navigate to the folder
```

### Step 2: Setup MongoDB

#### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   mongod
   
   # macOS/Linux
   brew services start mongodb-community
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
   ```

### Step 3: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# For Windows:
copy .env.example .env

# For macOS/Linux:
cp .env.example .env
```

#### Configure Backend `.env` file:
```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/skill-gap-detector
# OR if using MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skill-gap-detector?retryWrites=true&w=majority

# Frontend URL (for CORS)
CORS_ORIGIN=http://localhost:3000

# Optional: AI APIs (for future features)
OPENAI_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

#### Seed the Database with Initial Roles:

```bash
# From backend directory
npm run seed
# OR
node seed.js
```

This will populate the database with 10 industry roles.

#### Start Backend Server:
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

Expected output:
```
✅ MongoDB Connected: localhost
Server running on port 5000
```

### Step 4: Frontend Setup

In a **new terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file
# For Windows:
copy .env.example .env

# For macOS/Linux:
cp .env.example .env
```

#### Configure Frontend `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Start Frontend Server:
```bash
npm start
```

Expected output:
```
Compiled successfully!
You can now view the app in the browser at http://localhost:3000
```

## ✅ Verify Installation

1. **Backend Health Check**:
   Open browser and go to: `http://localhost:5000/api/health`
   
   You should see:
   ```json
   {
     "success": true,
     "message": "Server is running"
   }
   ```

2. **Frontend Loading**:
   Go to: `http://localhost:3000`
   
   You should see the home page with "Skill Gap Detector" header

## 🎯 First Steps & Testing

### Create a Test Profile:
1. On home page, enter email: `test@example.com`
2. Click "Get Started"
3. Fill in your details:
   - Name: Your name
   - Degree: Bachelor of Technology
   - Year: 3rd
4. Add some skills: Python, JavaScript, React, MongoDB
5. Click "Save Profile"

### Run Skill Gap Analysis:
1. Go to "Analysis" tab or click "Next: Analyze Gaps"
2. Select a role (e.g., "Full Stack Developer")
3. Click "Analyze My Skills"
4. View your readiness score and gaps

### Generate Learning Roadmap:
1. After analysis, click "Generate Learning Roadmap"
2. View the step-by-step learning plan
3. Mark steps as completed
4. Download the roadmap

## 🔧 Configuration Files

### Backend Files to Know
- `server.js` - Main server entry point
- `config/db.js` - MongoDB connection
- `models/` - Data schemas
- `controllers/` - Business logic
- `routes/` - API endpoints
- `services/` - Core algorithms

### Frontend Files to Know
- `src/App.js` - Main app component with routing
- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/services/api.js` - API calls
- `src/charts/` - Visualization components

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: 
- Make sure MongoDB is running
- Check your MONGODB_URI in .env
- If using Atlas, verify connection string is correct

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**:
```bash
# Kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**:
- Check CORS_ORIGIN in backend .env matches frontend URL
- Default should be: `CORS_ORIGIN=http://localhost:3000`

### Dependency Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Or if using yarn
rm -rf node_modules yarn.lock
yarn install
```

### Resume Upload Not Working
```
Error: ENOENT: no such file or directory, open 'uploads/resumes'
```
**Solution**:
```bash
# Create uploads directory in backend
cd backend
mkdir -p uploads/resumes
```

## 📚 API Testing

### Using Postman or cURL

#### Test Get All Roles:
```bash
curl http://localhost:5000/api/roles/all
```

#### Test Create Student:
```bash
curl -X POST http://localhost:5000/api/students/profile \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "degree": "Bachelor of Technology",
    "skills": ["Python", "JavaScript", "React"]
  }'
```

#### Test Analysis:
```bash
curl -X POST http://localhost:5000/api/analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "studentEmail": "john@example.com",
    "roleName": "Full Stack Developer"
  }'
```

## 🌐 Accessing the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB**: localhost:27017 (if local)

## 📦 Useful npm Scripts

### Backend
```bash
npm start          # Start server (production)
npm run dev        # Start with nodemon (development)
npm run seed       # Seed database with roles
```

### Frontend
```bash
npm start          # Start dev server
npm build          # Build for production
npm test           # Run tests
npm run eject      # Eject from create-react-app
```

## 🔐 Environment Variables Summary

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - Database connection URL
- `NODE_ENV` - Environment (development/production)
- `CORS_ORIGIN` - Frontend URL for CORS
- `OPENAI_API_KEY` - Optional: For AI features
- `GEMINI_API_KEY` - Optional: For AI features

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL

## 🎉 You're Ready!

Now you can:
1. ✅ Create student profiles
2. ✅ Upload and parse resumes
3. ✅ Compare skills with 10+ industry roles
4. ✅ Generate personalized learning roadmaps
5. ✅ Track learning progress

Happy learning! 🚀

## 📞 Need Help?

- Check the main [README.md](../README.md)
- Review API documentation in README
- Check browser console for frontend errors
- Check terminal for backend errors

## 🚀 Next Steps

1. **Deploy Backend**:
   - Heroku, AWS, DigitalOcean, or Render

2. **Deploy Frontend**:
   - Vercel, Netlify, GitHub Pages

3. **Add AI Features**:
   - Connect OpenAI or Gemini API
   - Implement AI-powered roadmap generation

4. **Enhance Features**:
   - Add user authentication
   - Implement job board integration
   - Add peer comparison features
