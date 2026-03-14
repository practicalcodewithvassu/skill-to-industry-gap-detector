# System Architecture & Design Document

## 📐 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                       CLIENT LAYER                              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  React.js Frontend Application                           │  │
│  │  - Home Page (Landing)                                   │  │
│  │  - Profile Page (Skill Input)                            │  │
│  │  - Analysis Page (Gap Detection)                         │  │
│  │  - Roadmap Page (Learning Path)                          │  │
│  │  - Components (Charts, Forms, Cards)                     │  │
│  │  - Services (API Calls)                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└───────────────┬─────────────────────────────────────────────────┘
                │ HTTP/REST (JSON)
                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API LAYER                                    │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Express.js REST API                                     │  │
│  │  - '/api/students' - Student Management                  │  │
│  │  - '/api/roles' - Role Management                        │  │
│  │  - '/api/analysis' - Skill Analysis & Roadmaps           │  │
│  │                                                          │  │
│  │  Middleware:                                             │  │
│  │  - CORS Protection                                       │  │
│  │  - Request Validation                                    │  │
│  │  - Error Handling                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└───────────────┬─────────────────────────────────────────────────┘
                │ Mongoose ODM
                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BUSINESS LOGIC LAYER                          │
│                                                                 │
│  ┌────────────────────┐  ┌────────────────────┐               │
│  │  Controllers       │  │  Services          │               │
│  │  - Student Ctrl    │  │  - Skill Gap       │               │
│  │  - Role Ctrl       │  │    Detection       │               │
│  │  - Analysis Ctrl   │  │  - AI Roadmap      │               │
│  │                    │  │  - Resume Parser   │               │
│  └────────────────────┘  └────────────────────┘               │
│                                                                 │
│  Core Algorithm: Skill Gap Detection                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Input: Student Skills, Role Requirements                │  │
│  │ Process:                                                 │  │
│  │   1. Match skills (intersection)                         │  │
│  │   2. Find gaps (difference)                              │  │
│  │   3. Calculate readiness score                           │  │
│  │   4. Generate recommendations                            │  │
│  │ Output: Analysis Data                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└───────────────┬─────────────────────────────────────────────────┘
                │ Database Queries
                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  MongoDB Database                                        │  │
│  │  Collections:                                            │  │
│  │  - students (User profiles & skills)                     │  │
│  │  - roles (Job roles & requirements)                      │  │
│  │  - roadmaps (Learning paths)                             │  │
│  │  - skillanalysis (Analysis results)                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Database Schema Design

### Students Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  degree: String,
  currentYear: String,
  skills: [String],                    // e.g., ["React", "Python"]
  proficiency: {                        // Skill -> Level mapping
    "React": "Advanced",
    "Python": "Intermediate"
  },
  coursesCompleted: [String],
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    link: String
  }],
  interests: [String],
  resumeUrl: String,
  resumeExtractedSkills: [String],
  targetRole: String,
  analysisHistory: [{                   // Track analysis over time
    roleId: ObjectId,
    timestamp: Date,
    results: {
      readinessScore: Number,
      matchedSkills: [String],
      missingSkills: [String]
    }
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Roles Collection
```javascript
{
  _id: ObjectId,
  roleName: String (unique),
  category: String,                     // e.g., "Full Stack"
  requiredSkills: [String],            // Must-have skills
  skillLevels: {                        // Skill -> Required Level
    "React": "Advanced",
    "Node.js": "Advanced"
  },
  description: String,
  averageSalary: Number,               // For market insights
  jobOpenings: Number,                 // Market demand
  growthRate: String,                  // e.g., "High", "Very High"
  recommendedProjects: [{
    title: String,
    description: String,
    technologies: [String]
  }],
  trendingSkills: [String],           // Skills gaining demand
  marketDemand: Number,                // Percentage (0-100)
  createdAt: Date,
  updatedAt: Date
}
```

### Roadmaps Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: Student),
  roleId: ObjectId (ref: Role),
  steps: [{
    stepNumber: Number,
    skill: String,
    description: String,
    duration: String,                  // e.g., "3 weeks"
    difficulty: String,                // "Beginner", "Intermediate", "Advanced"
    resources: [{
      title: String,
      type: String,                    // "Course", "YouTube", "Book", etc.
      link: String,
      duration: String
    }],
    projects: [{
      title: String,
      description: String,
      technologies: [String]
    }],
    status: String                     // "Not Started", "In Progress", "Completed"
  }],
  totalDuration: String,               // e.g., "3 months"
  aiGenerated: Boolean,
  generatedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### SkillAnalysis Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: Student),
  roleId: ObjectId (ref: Role),
  matchedSkills: [String],             // Skills student has
  missingSkills: [String],             // Skills student lacks
  partialSkills: [{                    // Similar skills
    student: String,
    role: String,
    category: String
  }],
  readinessScore: Number,              // 0-100
  strengthAreas: [String],             // Top 5 strong areas
  weakAreas: [String],                 // Top 5 areas to improve
  recommendations: [String],           // Actionable advice
  estimatedTimeToReady: String,        // e.g., "2-3 months"
  analysisDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔄 Data Flow Diagrams

### User Registration & Profile Creation Flow
```
┌─────────────────┐
│  User Input     │
│  Email & Skills │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│  Frontend Validation        │
│  - Email format             │
│  - Skills not empty         │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  POST /api/students/profile │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Backend Validation         │
│  - Input sanitization       │
│  - Email uniqueness check   │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Save to MongoDB            │
│  students collection        │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Return Saved Profile       │
│  to Frontend                │
└─────────────────────────────┘
```

### Skill Gap Analysis Flow
```
┌──────────────────────┐
│  User selects Role   │
│  Full Stack Dev      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────┐
│  POST /api/analysis/analyze      │
│  (email, roleName)               │
└──────────┬───────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Fetch Student Profile from DB         │
│  studentSkills: [React, Python, ...]   │
└──────────┬─────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Fetch Role from DB                    │
│  roleSkills: [React, Node, Mongo, ...] │
└──────────┬─────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Run Detection Algorithm               │
│                                        │
│  1. Matched = intersection(A, B)       │
│  2. Missing = B - A                    │
│  3. Score = (Matched/Total) * 100      │
│  4. Adjust by proficiency level        │
└──────────┬─────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Generate Recommendations              │
│  Based on readiness score              │
└──────────┬─────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Save Analysis to DB                   │
│  skillanalysis collection              │
└──────────┬─────────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Return Results to Frontend            │
│  (Score, chart data, recommendations) │
└────────────────────────────────────────┘
```

### Learning Roadmap Generation Flow
```
┌──────────────────────────────────┐
│  User Requests Roadmap           │
│  (after completing analysis)     │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  POST /api/analysis/roadmap/generate │
│  (email, roleName)                   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  Fetch Latest Analysis Results       │
│  (missing skills, weak areas)        │
└──────────┬───────────────────────────┘
           │
           ▼
┌────────────────────────────────────────┐
│  Generate Roadmap Steps                │
│  For each missing/weak skill:          │
│  - Find duration                       │
│  - Get learning resources              │
│  - Suggest practice projects           │
│  - Set difficulty level                │
└──────────┬─────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Create Roadmap Document            │
│  - Organize steps sequentially      │
│  - Calculate total duration         │
│  - Prioritize by difficulty         │
└──────────┬────────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  Save to DB                          │
│  roadmaps collection                 │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  Return Roadmap to Frontend          │
│  (clickable steps with resources)    │
└──────────────────────────────────────┘
```

## 🎨 Frontend Component Architecture

```
App
├── Header (Navigation)
├── Routes
│   ├── HomePage
│   │   ├── Hero Section
│   │   ├── Features Section
│   │   └── Footer
│   ├── ProfilePage
│   │   ├── ProfileForm
│   │   │   ├── NameInput
│   │   │   ├── EmailInput
│   │   │   ├── DegreeSelect
│   │   │   └── YearSelect
│   │   ├── SkillInputForm
│   │   │   ├── SkillInput
│   │   │   └── SkillsList
│   │   └── ResumeUploadWidget
│   ├── AnalysisPage
│   │   ├── RoleSelector
│   │   ├── AnalyzeButton
│   │   └── (if results)
│   │       ├── ReadinessScoreCard
│   │       ├── SkillReadinessChart (Pie)
│   │       ├── SkillsList
│   │       │   ├── MatchedSkills
│   │       │   ├── MissingSkills
│   │       │   └── PartialSkills
│   │       ├── Recommendations
│   │       └── GenerateRoadmapButton
│   └── RoadmapPage
│       ├── RoadmapHeader
│       ├── DownloadButton
│       ├── LearningRoadmap
│       │   └── RoadmapSteps[]
│       │       ├── StepHeader
│       │       ├── (on expand)
│       │       │   ├── Resources
│       │       │   ├── Projects
│       │       │   └── StatusButtons
│       │       └── ProgressBar
│       ├── StatsCards
│       └── MotivationSection
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────┐
│       INPUT VALIDATION LAYER            │
│                                         │
│  Frontend:                              │
│  - Form validation                      │
│  - Email format check                   │
│  - Max length checks                    │
│                                         │
│  Backend:                               │
│  - express-validator middleware         │
│  - Sanitize inputs                      │
│  - Type checking                        │
└─────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│       CORS PROTECTION LAYER             │
│                                         │
│  - Only allow from CORS_ORIGIN          │
│  - Credentials support enabled          │
│  - Preflight request handling           │
└─────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│       ERROR HANDLING LAYER              │
│                                         │
│  - Try-catch blocks in controllers      │
│  - Global error middleware              │
│  - Meaningful error messages            │
│  - No sensitive data exposure           │
└─────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│       DATABASE LAYER                    │
│                                         │
│  - Mongoose schema validation           │
│  - MongoDB injection prevention         │
│  - Indexed email field                  │
│  - Data type enforcement                │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────┐
│         PRODUCTION DEPLOYMENT           │
└─────────────────────────────────────────┘
           │                       │
           ▼                       ▼
    ┌────────────────┐    ┌──────────────┐
    │  Frontend      │    │   Backend    │
    │  (Vercel)      │    │   (Heroku)   │
    │                │    │              │
    │  - Optimized   │    │  - Scaled    │
    │  - Cached      │    │  - Monitored │
    │  - CDN enabled │    │  - Auto-heal │
    └────────┬───────┘    └──────┬───────┘
             │                   │
             │ HTTPS/TLS         │
             └───────────┬───────┘
                         │
                         ▼
             ┌──────────────────────┐
             │   MongoDB Atlas      │
             │   (Cloud Database)   │
             │                      │
             │  - Replication      │
             │  - Backups          │
             │  - Monitoring       │
             └──────────────────────┘
```

## 📈 Scalability Considerations

### Horizontal Scaling
- **Load Balancing**: Multiple backend instances behind load balancer
- **Database Sharding**: Partition student data by region/year
- **Caching Layer**: Redis for frequently accessed roles data

### Vertical Scaling
- Database indexing on email, roleName
- API response pagination
- Lazy loading of analysis history

### Performance Optimization
- API response time: <200ms
- Database query optimization
- Frontend bundle size optimization
- Image/asset compression

## 🔧 Technology Choices & Justification

| Component | Technology | Reason |
|-----------|-----------|--------|
| Frontend | React.js | Component-based, large ecosystem, easy state management |
| Backend | Express.js | Lightweight, flexible, industry-standard |
| Database | MongoDB | Schema flexibility for evolving data, JSON-like documents |
| ODM | Mongoose | Schema validation, middleware hooks, population |
| Visualization | Recharts | Easy to implement, no dependencies, responsive |
| Styling | Tailwind CSS | Utility-first, rapid development, small bundle size |
| State Management | localStorage | Simple for this use case, no auth complexity yet |

## 🎯 Key Design Patterns Used

1. **MVC Pattern**: Separation of models, controllers, and views
2. **Service Layer Pattern**: Business logic in services
3. **Repository Pattern**: Database abstraction (via Mongoose)
4. **Factory Pattern**: API client factory in services
5. **Strategy Pattern**: Different detection algorithms
6. **Observer Pattern**: React state updates

## 📚 References & Standards

- REST API Design: RESTful conventions
- MongoDB Best Practices: Indexing, query optimization
- React Best Practices: Functional components, hooks
- Security: OWASP guidelines

---

This architecture is designed to be scalable, maintainable, and ready for production deployment with minimal changes.
