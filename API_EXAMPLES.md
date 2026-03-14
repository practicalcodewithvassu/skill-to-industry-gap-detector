/**
 * Sample API Requests & Testing Guide
 * Copy and paste these into Postman or use with cURL
 */

// ========================================
// STUDENT ENDPOINTS
// ========================================

/**
 * 1. CREATE/UPDATE STUDENT PROFILE
 * POST /api/students/profile
 */
{
  "name": "Raj Kumar",
  "email": "raj@example.com",
  "degree": "Bachelor of Technology",
  "currentYear": "3rd",
  "skills": ["Python", "JavaScript", "React", "MongoDB", "SQL"],
  "coursesCompleted": ["Data Structures", "Web Development", "Databases"],
  "projects": [
    {
      "title": "Todo App with React",
      "description": "MERN stack todo application",
      "technologies": ["React", "Express", "MongoDB"],
      "link": "https://github.com/example/todo-app"
    }
  ],
  "interests": ["Web Development", "Data Science"]
}

/**
 * 2. GET STUDENT PROFILE
 * GET /api/students/profile?email=raj@example.com
 */
// No body needed

/**
 * 3. GET ALL STUDENTS
 * GET /api/students/all
 */
// No body needed

/**
 * 4. ADD SKILLS TO PROFILE
 * POST /api/students/skills/add
 */
{
  "email": "raj@example.com",
  "skills": ["Docker", "Git", "AWS"],
  "proficiency": [
    { "skill": "Docker", "level": "Beginner" },
    { "skill": "Git", "level": "Advanced" },
    { "skill": "AWS", "level": "Intermediate" }
  ]
}

/**
 * 5. REMOVE SKILL FROM PROFILE
 * POST /api/students/skills/remove
 */
{
  "email": "raj@example.com",
  "skill": "SQL"
}

/**
 * 6. UPLOAD RESUME
 * POST /api/students/resume/upload
 * (Use multipart/form-data with file upload)
 */
// Form Data:
// - email: raj@example.com
// - resume: <file>

/**
 * 7. DELETE STUDENT PROFILE
 * DELETE /api/students/profile?email=raj@example.com
 */
// No body needed

// ========================================
// ROLE ENDPOINTS
// ========================================

/**
 * 1. GET ALL ROLES
 * GET /api/roles/all
 */
// No body needed

/**
 * 2. GET ROLE BY ID
 * GET /api/roles/id/64d4e5f3a1b2c3d4e5f6a7b8
 */
// No body needed

/**
 * 3. GET ROLE BY NAME
 * GET /api/roles/name?roleName=Full Stack Developer
 */
// No body needed

/**
 * 4. GET ROLES BY CATEGORY
 * GET /api/roles/category?category=Full Stack
 */
// No body needed

/**
 * 5. CREATE NEW ROLE
 * POST /api/roles/create
 */
{
  "roleName": "DevOps Engineer",
  "category": "DevOps",
  "requiredSkills": ["Docker", "Kubernetes", "AWS", "CI/CD", "Git"],
  "description": "Manage infrastructure and deployment pipelines",
  "averageSalary": 105000,
  "jobOpenings": 6000,
  "growthRate": "High",
  "trendingSkills": ["Kubernetes", "AWS", "Docker"],
  "recommendedProjects": [
    {
      "title": "Docker Multi-container Setup",
      "description": "Dockerize a MERN application",
      "technologies": ["Docker", "Docker-compose"]
    }
  ]
}

/**
 * 6. UPDATE ROLE
 * PUT /api/roles/update/64d4e5f3a1b2c3d4e5f6a7b8
 */
{
  "roleName": "Senior DevOps Engineer",
  "jobOpenings": 7500
}

/**
 * 7. DELETE ROLE
 * DELETE /api/roles/delete/64d4e5f3a1b2c3d4e5f6a7b8
 */
// No body needed

/**
 * 8. GET TRENDING SKILLS
 * GET /api/roles/trending/skills
 */
// No body needed

// ========================================
// ANALYSIS ENDPOINTS
// ========================================

/**
 * 1. ANALYZE SKILL GAPS
 * POST /api/analysis/analyze
 */
{
  "studentEmail": "raj@example.com",
  "roleName": "Full Stack Developer"
}

// Response Example:
{
  "success": true,
  "message": "Analysis completed",
  "data": {
    "analysisId": "64d4e5f3a1b2c3d4e5f6a7b8",
    "matchedSkills": ["Python", "JavaScript", "React", "MongoDB"],
    "missingSkills": ["Git", "AWS", "Docker"],
    "partialSkills": [
      { "student": "Python", "role": "Node.js", "category": "backend" }
    ],
    "readinessScore": 65,
    "strengthAreas": ["React", "MongoDB"],
    "weakAreas": ["Git", "AWS"],
    "recommendations": [
      "Learn the 3 missing crucial skills.",
      "Strengthen weak areas before applying to jobs.",
      "Prioritize learning: Git, AWS, Docker"
    ],
    "estimatedTimeToReady": "2-3 months"
  }
}

/**
 * 2. GET ANALYSIS HISTORY
 * GET /api/analysis/history?studentEmail=raj@example.com
 */
// No body needed

/**
 * 3. GET ANALYSIS BY ID
 * GET /api/analysis/analysis/64d4e5f3a1b2c3d4e5f6a7b8
 */
// No body needed

/**
 * 4. GENERATE LEARNING ROADMAP
 * POST /api/analysis/roadmap/generate
 */
{
  "studentEmail": "raj@example.com",
  "roleName": "Full Stack Developer"
}

// Response Example:
{
  "success": true,
  "message": "Roadmap generated successfully",
  "data": {
    "_id": "64d4e5f3a1b2c3d4e5f6a7b8",
    "studentId": "64d4e5f3a1b2c3d4e5f6a7b7",
    "roleId": "64d4e5f3a1b2c3d4e5f6a7b9",
    "steps": [
      {
        "stepNumber": 1,
        "skill": "Git",
        "description": "Version control and collaborative development workflows",
        "duration": "1 week",
        "difficulty": "Beginner",
        "resources": [
          {
            "title": "Git Complete Tutorial",
            "type": "Course",
            "link": "https://git-scm.com/book/en/v2",
            "duration": "1 week"
          }
        ],
        "projects": [
          {
            "title": "Personal Portfolio Website",
            "description": "Showcase your projects with a responsive website",
            "technologies": ["HTML", "CSS", "JavaScript", "React"]
          }
        ],
        "status": "Not Started"
      }
    ],
    "totalDuration": "3 months (12 weeks)",
    "aiGenerated": false
  }
}

/**
 * 5. GET ROADMAP
 * GET /api/analysis/roadmap?studentEmail=raj@example.com&roleName=Full Stack Developer
 */
// No body needed

/**
 * 6. UPDATE ROADMAP STEP STATUS
 * PUT /api/analysis/roadmap/step-status
 */
{
  "roadmapId": "64d4e5f3a1b2c3d4e5f6a7b8",
  "stepNumber": 1,
  "status": "Completed"  // or "In Progress"
}

/**
 * 7. COMPARE MULTIPLE ROLES
 * POST /api/analysis/compare
 */
{
  "studentEmail": "raj@example.com",
  "roleNames": [
    "Full Stack Developer",
    "Frontend Developer",
    "Data Scientist"
  ]
}

// Response Example:
{
  "success": true,
  "data": [
    {
      "roleName": "Full Stack Developer",
      "matchedSkills": ["React", "MongoDB"],
      "missingSkills": ["Git", "AWS", "Docker"],
      "readinessScore": 65
    },
    {
      "roleName": "Frontend Developer",
      "matchedSkills": ["React", "JavaScript"],
      "missingSkills": ["TypeScript", "Webpack"],
      "readinessScore": 72
    },
    {
      "roleName": "Data Scientist",
      "matchedSkills": ["Python"],
      "missingSkills": ["Machine Learning", "Statistics", "SQL"],
      "readinessScore": 40
    }
  ]
}

// ========================================
// HEALTH CHECK
// ========================================

/**
 * CHECK API HEALTH
 * GET /api/health
 */
// Response:
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-03-12T10:30:45.123Z"
}

// ========================================
// CURL EXAMPLES
// ========================================

/**
 * Create Student with cURL
 */
curl -X POST http://localhost:5000/api/students/profile \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Raj Kumar",
    "email": "raj@example.com",
    "degree": "Bachelor of Technology",
    "currentYear": "3rd",
    "skills": ["Python", "JavaScript", "React"]
  }'

/**
 * Get All Roles with cURL
 */
curl http://localhost:5000/api/roles/all

/**
 * Analyze Skill Gaps with cURL
 */
curl -X POST http://localhost:5000/api/analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "studentEmail": "raj@example.com",
    "roleName": "Full Stack Developer"
  }'

/**
 * Generate Roadmap with cURL
 */
curl -X POST http://localhost:5000/api/analysis/roadmap/generate \
  -H "Content-Type: application/json" \
  -d '{
    "studentEmail": "raj@example.com",
    "roleName": "Full Stack Developer"
  }'

// ========================================
// POSTMAN COLLECTION
// ========================================

/**
 * Import this into Postman as a collection
 */
{
  "info": {
    "name": "Skill Gap Detector API",
    "description": "Complete API testing collection",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Student Endpoints",
      "item": [
        {
          "name": "Create Profile",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/students/profile"
          }
        },
        {
          "name": "Get Profile",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/students/profile?email=raj@example.com"
          }
        }
      ]
    },
    {
      "name": "Role Endpoints",
      "item": [
        {
          "name": "Get All Roles",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/roles/all"
          }
        }
      ]
    },
    {
      "name": "Analysis Endpoints",
      "item": [
        {
          "name": "Analyze Skills",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/analysis/analyze"
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api"
    }
  ]
}
