# Skill-to-Industry Gap Detector

## 🚨 Problem Statement

In today's fast-evolving job market, students and professionals often struggle to identify their skill gaps relative to industry demands. Many lack clear guidance on what skills to learn, how to prioritize them, and how to track progress toward career goals. This leads to inefficient learning, mismatched job applications, and missed opportunities. Our app bridges this gap by providing AI-powered skill analysis, personalized roadmaps, and interactive tools to help users align their skills with real-world job requirements.

## 🎯 Features

### Core Features
- **Skill Gap Analysis**: Compare your skills with 10+ industry roles
- **Readiness Score**: Get a percentage score showing how ready you are for a role
- **Interactive Dashboard**: Visualize your strengths and weaknesses
- **Learning Roadmap**: AI-powered personalized learning paths with resources and projects
- **Resume Parser**: Auto-extract skills from your resume (PDF/TXT)
- **Progress Tracking**: Track your learning progress with real-time updates
- **Trending Skills**: See which skills are trending in each industry role
- **Skill Quiz**: Take interactive quizzes to assess your current skill levels
- **Achievements & Badges**: Earn badges for completing roadmaps and milestones
- **Daily Skill Tips**: Get daily tips on emerging skills and learning resources
- **Multi-Role Comparison**: Compare your skills against multiple roles simultaneously
- **Career Insights**: AI-generated advice on career paths and job market trends
- **AI Career Advisor Chatbot**: Get instant career advice through an interactive chatbot
- **Shareable Skill Profiles**: Generate public links to showcase your skills to employers
- **Dark Mode**: Toggle between light and dark themes for comfortable viewing
- **Export Reports**: Download skill analysis reports in JSON or text format
- **Settings & Preferences**: Comprehensive user settings for notifications, privacy, and preferences
- **Toast Notifications**: Real-time feedback for user actions
- **Loading Skeletons**: Professional loading states for better UX
- **Professional Footer**: Enterprise-ready footer with links and branding

### Supported Roles
- Full Stack Developer
- Frontend Developer
- Backend Developer
- Data Scientist
- AI/ML Engineer
- DevOps Engineer
- Cloud Architect
- IoT Engineer
- Cybersecurity Analyst
- Mobile App Developer

## 🏗️ System Architecture

```
Frontend (React.js)
    ↓
REST API (Express.js)
    ↓
Node.js Backend
    ↓
Skill Gap Detection Engine
    ↓
MongoDB Database
```

## 📦 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Multer** - File upload handling
- **PDF-Parse** - PDF parsing for resume extraction
- **natural** - NLP library for skill extraction

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Context API** - Global state management
- **localStorage** - Client-side data persistence

## 📁 Project Structure

```
skill-gap-detector/
├── backend/
│   ├── models/
│   │   ├── Student.js
│   │   ├── Role.js
│   │   ├── Roadmap.js
│   │   └── SkillAnalysis.js
│   ├── controllers/
│   │   ├── studentController.js
│   │   ├── roleController.js
│   │   └── analysisController.js
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   ├── roleRoutes.js
│   │   └── analysisRoutes.js
│   ├── services/
│   │   ├── skillGapDetectionService.js
│   │   ├── aiRoadmapService.js
│   │   └── resumeParserService.js
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SkillInputForm.jsx
│   │   │   ├── ReadinessScoreCard.jsx
│   │   │   ├── LearningRoadmap.jsx
│   │   │   ├── CareerAdvisor.jsx
│   │   │   ├── ExportReport.jsx
│   │   │   ├── LoadingSkeleton.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── DarkModeToggle.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── AnalysisPage.jsx
│   │   │   ├── RoadmapPage.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── SharedProfilePage.jsx
│   │   ├── charts/
│   │   │   ├── SkillReadinessChart.jsx
│   │   │   ├── SkillProgressChart.jsx
│   │   │   └── RoleComparisonChart.jsx
│   │   ├── context/
│   │   │   └── ToastContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── data/
│   └── roles.json
└── README.md
```

## � How to Use the App

### Step-by-Step Guide

1. **Visit the Home Page**: Open the app in your browser. You'll see an overview of the app's features.

2. **Register or Login**: Click "Register" to create an account or "Login" if you already have one. (Currently uses simple local storage for demo purposes.)

3. **Set Up Your Profile**: After logging in, go to the "Profile" page. Enter your current skills, experience level, and career goals.

4. **Upload Resume (Optional)**: In the Profile page, upload your resume (PDF or TXT) to auto-extract skills using our AI parser.

5. **Take Skill Quiz**: Navigate to the "Analysis" page and take the interactive skill quiz to get an accurate assessment of your abilities.

6. **View Analysis**: See your readiness score and skill gaps compared to your target roles. Visualize data with charts.

7. **Follow Learning Roadmap**: Get a personalized roadmap with step-by-step learning resources, projects, and milestones.

8. **Track Progress**: Mark completed steps in your roadmap and earn achievements/badges.

9. **Daily Tips**: Check the home page or dashboard for daily skill tips and trending industry insights.

10. **Compare Roles**: Use the multi-role comparison feature to see how you stack up against multiple career paths.

11. **View Achievements**: In your profile, see your earned badges and progress toward new ones.

12. **Chat with Career Advisor**: Click the chat bubble in the bottom-right corner for instant career advice.

13. **Share Your Profile**: Generate a shareable link in your profile to showcase your skills to potential employers.
14. **Export Reports**: In the analysis page, download your skill report as JSON or text file.
15. **Customize Settings**: Access settings to manage notifications, privacy, and preferences.
16. **Toggle Dark Mode**: Use the theme switcher in the header for comfortable viewing.
17. **Get Real-time Feedback**: Toast notifications provide instant feedback for all your actions.
18. **Professional Experience**: Enjoy loading skeletons and a professional footer for an enterprise-ready experience.
### Tips for Best Results
- Be honest in your skill assessments for accurate gap analysis.
- Regularly update your profile as you learn new skills.
- Use the roadmap to set weekly learning goals.
- Share your achievements on social media to stay motivated.

## �🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skill-gap-detector
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Student Endpoints
- `POST /api/students/profile` - Create/update student profile
- `GET /api/students/profile` - Get student profile
- `GET /api/students/all` - Get all students
- `POST /api/students/skills/add` - Add skills to profile
- `POST /api/students/skills/remove` - Remove skill from profile
- `POST /api/students/resume/upload` - Upload and parse resume

### Role Endpoints
- `GET /api/roles/all` - Get all roles
- `GET /api/roles/id/:id` - Get role by ID
- `GET /api/roles/name` - Get role by name
- `GET /api/roles/category` - Get roles by category
- `POST /api/roles/create` - Create new role
- `PUT /api/roles/update/:id` - Update role
- `DELETE /api/roles/delete/:id` - Delete role
- `GET /api/roles/trending/skills` - Get trending skills

### Analysis Endpoints
- `POST /api/analysis/analyze` - Analyze skill gaps
- `GET /api/analysis/history` - Get analysis history
- `GET /api/analysis/analysis/:analysisId` - Get analysis details
- `POST /api/analysis/roadmap/generate` - Generate learning roadmap
- `GET /api/analysis/roadmap` - Get existing roadmap
- `PUT /api/analysis/roadmap/step-status` - Update roadmap step status
- `POST /api/analysis/compare` - Compare multiple roles

## 🔧 Database Schema

### Student Collection
```javascript
{
  name: String,
  email: String (unique),
  degree: String,
  currentYear: String,
  skills: [String],
  proficiency: Map<String, String>,
  coursesCompleted: [String],
  projects: [{title, description, technologies, link}],
  interests: [String],
  resumeUrl: String,
  resumeExtractedSkills: [String],
  targetRole: String,
  analysisHistory: [{roleId, timestamp, results}]
}
```

### Role Collection
```javascript
{
  roleName: String,
  category: String,
  requiredSkills: [String],
  skillLevels: Map,
  description: String,
  averageSalary: Number,
  jobOpenings: Number,
  growthRate: String,
  recommendedProjects: [{title, description, technologies}],
  trendingSkills: [String],
  marketDemand: Number
}
```

### Roadmap Collection
```javascript
{
  studentId: ObjectId,
  roleId: ObjectId,
  steps: [{
    stepNumber: Number,
    skill: String,
    description: String,
    duration: String,
    difficulty: String,
    resources: [{title, type, link, duration}],
    projects: [{title, description, technologies}],
    status: String
  }],
  totalDuration: String,
  aiGenerated: Boolean
}
```

## 🎓 Skill Gap Detection Algorithm

The algorithm works in the following steps:

1. **Skill Matching**: Compares student skills with role requirements
2. **Readiness Score Calculation**:
   - Base score: (matched_skills / total_required_skills) * 100
   - Proficiency boost: +5-15% based on proficiency level
   - Final score: min(base_score + proficiency_boost, 100)

3. **Gap Identification**:
   - Matched skills (student has them)
   - Missing skills (student doesn't have)
   - Partial skills (similar category but not exact)

4. **Recommendations**: Generated based on:
   - Readiness score threshold
   - Missing critical skills
   - Learning time estimates

## 💡 Usage Examples

### 1. User Registration & Profile Creation
- User enters email on home page
- Fills profile with education and skills
- Can upload resume for auto skill extraction
- System stores profile in MongoDB

### 2. Skill Gap Analysis
- User selects a target role
- System compares user skills with role requirements
- Displays readiness score with visual charts
- Shows matched, missing, and partial skills

### 3. Learning Roadmap Generation
- Based on analysis results
- Creates step-by-step learning plan
- Includes:
  - Courses and resources
  - Practice projects
  - Time estimates
  - Difficulty levels

### 4. Progress Tracking
- User marks learning steps as complete
- System updates roadmap progress
- Shows overall completion percentage

## 🎯 Demo Account
- Email: `demo@example.com`
- Access: Click "Try Demo" on home page

## 🔐 Security Features

- Input validation on frontend and backend
- CORS protection
- MongoDB injection prevention
- File upload validation
- Environment variable protection

## 📊 Visualization Components

- **Pie Chart**: Skill breakdown (matched/missing/partial)
- **Bar Chart**: Skill progress comparison
- **Radar Chart**: Multi-role comparison
- **Progress Bars**: Readiness score display

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
cd backend
git add .
git commit -m "Deploy"
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build folder to Vercel/Netlify
```

## 📝 Future Enhancements

- [ ] AI-powered resume parsing with NLP
- [ ] Integration with job boards (LinkedIn, Indeed)
- [ ] Peer comparison analytics
- [ ] Mock interview preparation
- [ ] Certificate tracking
- [ ] Community forums
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and insights
- [ ] Gamification (badges, streaks)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: support@skillgapdetector.com

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- MongoDB documentation and tutorials
- React.js community
- Recharts for visualization
- Tailwind CSS for styling
- All contributors and beta testers

---

**Built with ❤️ for career development**

Start your journey to becoming industry-ready today! 🚀
