/**
 * AI Learning Roadmap Generator Service
 * Uses OpenAI/Gemini API to generate personalized learning roadmaps
 */

const Roadmap = require('../models/Roadmap');

class AIRoadmapService {
  /**
   * Generate learning roadmap using AI
   */
  static async generateRoadmap(studentProfile, roleProfile, analysisData) {
    const roadmapSteps = this._createStructuredRoadmap(
      studentProfile,
      roleProfile,
      analysisData
    );

    // If AI API keys are available, enhance with AI
    const totalDuration = this._calculateTotalDuration(roadmapSteps);

    return {
      steps: roadmapSteps,
      totalDuration,
      aiGenerated: false, // Set to true if using AI API
    };
  }

  /**
   * Create structured roadmap with resources and projects
   */
  static _createStructuredRoadmap(studentProfile, roleProfile, analysisData) {
    const { missingSkills, weakAreas } = analysisData;
    const allSkillsToLearn = [...new Set([...missingSkills, ...weakAreas])].slice(0, 8);

    const skillResources = this._getSkillResources();
    const projectIdeas = this._getProjectIdeas(roleProfile.category);

    const steps = allSkillsToLearn.map((skill, index) => ({
      stepNumber: index + 1,
      skill,
      description: this._getSkillDescription(skill),
      duration: this._estimateSkillDuration(skill),
      difficulty: this._assessDifficulty(skill),
      resources: skillResources[skill.toLowerCase()] || [
        {
          title: `Learn ${skill} - Official Documentation`,
          type: 'Documentation',
          link: 'https://docs.example.com',
          duration: '1 week',
        },
      ],
      projects: this._selectRelevantProjects(skill, projectIdeas),
      status: 'Not Started',
    }));

    return steps;
  }

  /**
   * Skill resource mappings
   */
  static _getSkillResources() {
    return {
      react: [
        {
          title: 'The Complete React Course 2024',
          type: 'Course',
          link: 'https://www.udemy.com/course/react-the-complete-guide/',
          duration: '3-4 weeks',
        },
        {
          title: 'React Official Documentation',
          type: 'Documentation',
          link: 'https://react.dev',
          duration: '1 week',
        },
        {
          title: 'React Pattern Mini-Projects',
          type: 'YouTube',
          link: 'https://youtube.com/results?search_query=react+tutorial',
          duration: '2 weeks',
        },
      ],
      python: [
        {
          title: 'Python for Everybody',
          type: 'Course',
          link: 'https://www.coursera.org/learn/python',
          duration: '2-3 weeks',
        },
        {
          title: 'Complete Python Bootcamp',
          type: 'Course',
          link: 'https://www.udemy.com/course/complete-python-bootcamp/',
          duration: '4-5 weeks',
        },
        {
          title: 'Python Official Tutorial',
          type: 'Documentation',
          link: 'https://python.org/tutorial',
          duration: '1-2 weeks',
        },
      ],
      'machine learning': [
        {
          title: 'Andrew Ng ML Specialization',
          type: 'Course',
          link: 'https://www.coursera.org/specializations/machine-learning-introduction',
          duration: '4 weeks',
        },
        {
          title: 'ML Basics with TensorFlow',
          type: 'Course',
          link: 'https://www.udemy.com/course/machine-learning-a-z/',
          duration: '5-6 weeks',
        },
        {
          title: 'Hands-on ML with Scikit-Learn',
          type: 'Book',
          link: 'https://www.oreilly.com/library/view/hands-on-machine-learning',
          duration: '3-4 weeks',
        },
      ],
      nodejs: [
        {
          title: 'The Complete Node.js Developer Course',
          type: 'Course',
          link: 'https://www.udemy.com/course/nodejs-the-complete-guide/',
          duration: '3-4 weeks',
        },
        {
          title: 'Node.js Official Documentation',
          type: 'Documentation',
          link: 'https://nodejs.org/docs/',
          duration: '1-2 weeks',
        },
        {
          title: 'Express.js Tutorial Series',
          type: 'YouTube',
          link: 'https://youtube.com/results?search_query=expressjs+tutorial',
          duration: '2 weeks',
        },
      ],
      tensorflow: [
        {
          title: 'TensorFlow for Deep Learning',
          type: 'Course',
          link: 'https://www.deeplearning.ai/',
          duration: '4 weeks',
        },
        {
          title: 'TensorFlow Official Documentation',
          type: 'Documentation',
          link: 'https://www.tensorflow.org/',
          duration: '2 weeks',
        },
        {
          title: 'Deep Learning Specialization',
          type: 'Course',
          link: 'https://www.coursera.org/specializations/deep-learning',
          duration: '5 weeks',
        },
      ],
      docker: [
        {
          title: 'Docker for Developers',
          type: 'Course',
          link: 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/',
          duration: '2 weeks',
        },
        {
          title: 'Docker Official Documentation',
          type: 'Documentation',
          link: 'https://docs.docker.com/',
          duration: '1 week',
        },
        {
          title: 'Docker Hands-on Projects',
          type: 'YouTube',
          link: 'https://youtube.com',
          duration: '2 weeks',
        },
      ],
      kubernetes: [
        {
          title: 'Kubernetes Complete Course',
          type: 'Course',
          link: 'https://www.udemy.com/course/learn-kubernetes/',
          duration: '3 weeks',
        },
        {
          title: 'Kubernetes Official Docs',
          type: 'Documentation',
          link: 'https://kubernetes.io/docs/',
          duration: '1-2 weeks',
        },
      ],
      git: [
        {
          title: 'Git Complete Tutorial',
          type: 'Course',
          link: 'https://git-scm.com/book/en/v2',
          duration: '1 week',
        },
        {
          title: 'GitHub Documentation',
          type: 'Documentation',
          link: 'https://docs.github.com/',
          duration: '3-4 days',
        },
      ],
    };
  }

  /**
   * Project ideas for different roles
   */
  static _getProjectIdeas(category) {
    const projectDatabase = {
      'Software Development': [
        {
          title: 'Build a Todo App with CRUD Operations',
          description: 'Create a full-stack todo application with database integration',
          technologies: ['React', 'Node.js', 'MongoDB'],
        },
        {
          title: 'Personal Portfolio Website',
          description: 'Showcase your projects and skills with a responsive website',
          technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
        },
        {
          title: 'Real-time Chat Application',
          description: 'Build a messaging app with WebSocket support',
          technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
        },
        {
          title: 'E-commerce Application',
          description: 'Complete shopping platform with authentication and payments',
          technologies: ['React', 'Express', 'MongoDB', 'Stripe'],
        },
      ],
      'Data Science': [
        {
          title: 'Iris Flower Classification',
          description: 'ML model to classify iris species using decision trees',
          technologies: ['Python', 'Scikit-learn', 'Pandas'],
        },
        {
          title: 'Stock Price Prediction',
          description: 'Time series analysis and forecasting with LSTM',
          technologies: ['Python', 'TensorFlow', 'Pandas'],
        },
        {
          title: 'Customer Churn Prediction',
          description: 'Classification model to predict customer retention',
          technologies: ['Python', 'Scikit-learn', 'Matplotlib'],
        },
      ],
      'AI/ML': [
        {
          title: 'CNN Image Classification',
          description: 'Build CNN model for CIFAR-10 dataset',
          technologies: ['TensorFlow', 'Python', 'PyTorch'],
        },
        {
          title: 'NLP Sentiment Analysis',
          description: 'Sentiment classifier for movie reviews',
          technologies: ['TensorFlow', 'Python', 'NLP'],
        },
        {
          title: 'GPT Fine-tuning Project',
          description: 'Fine-tune language model for specific domain',
          technologies: ['OpenAI', 'Python', 'Transformers'],
        },
      ],
      'DevOps': [
        {
          title: 'Docker Multi-container Setup',
          description: 'Dockerize a MERN application',
          technologies: ['Docker', 'Docker-compose'],
        },
        {
          title: 'Kubernetes Deployment',
          description: 'Deploy application to Kubernetes cluster',
          technologies: ['Kubernetes', 'Docker'],
        },
        {
          title: 'CI/CD Pipeline Setup',
          description: 'Create GitHub Actions or Jenkins pipeline',
          technologies: ['GitHub Actions', 'Jenkins'],
        },
      ],
      'Frontend': [
        {
          title: 'Interactive Dashboard',
          description: 'Build a data visualization dashboard',
          technologies: ['React', 'Chart.js', 'TypeScript'],
        },
        {
          title: 'Responsive Mobile App',
          description: 'Create mobile-first responsive design',
          technologies: ['React', 'Tailwind CSS', 'Mobile'],
        },
      ],
      'Backend': [
        {
          title: 'RESTful API Design',
          description: 'Build scalable backend API',
          technologies: ['Node.js', 'Express', 'MongoDB'],
        },
        {
          title: 'GraphQL Server',
          description: 'GraphQL API implementation',
          technologies: ['GraphQL', 'Node.js', 'Apollo'],
        },
      ],
    };

    return projectDatabase[category] || projectDatabase['Software Development'];
  }

  /**
   * Select relevant projects for a skill
   */
  static _selectRelevantProjects(skill, allProjects) {
    return allProjects
      .filter(project =>
        project.technologies.some(tech =>
          tech.toLowerCase().includes(skill.toLowerCase()) ||
          skill.toLowerCase().includes(tech.toLowerCase())
        )
      )
      .slice(0, 2);
  }

  /**
   * Get skill description
   */
  static _getSkillDescription(skill) {
    const descriptions = {
      react: 'Learn to build interactive UIs with React components, hooks, and state management',
      python: 'Master Python programming fundamentals for web dev, data science, and AI',
      'machine learning': 'Understand ML algorithms, model training, and evaluation',
      nodejs: 'Build server-side applications with Node.js and Express.js',
      tensorflow: 'Deep learning framework for building neural networks',
      docker: 'Containerization for scalable and portable applications',
      kubernetes: 'Orchestrate containerized applications at scale',
      git: 'Version control and collaborative development workflows',
    };

    return descriptions[skill.toLowerCase()] || `Master the ${skill} skill for your career growth`;
  }

  /**
   * Estimate duration for learning a skill
   */
  static _estimateSkillDuration(skill) {
    const durations = {
      git: '1 week',
      html: '2 weeks',
      css: '2 weeks',
      javascript: '3 weeks',
      react: '4 weeks',
      nodejs: '4 weeks',
      python: '3 weeks',
      'machine learning': '6 weeks',
      tensorflow: '5 weeks',
      docker: '3 weeks',
      kubernetes: '4 weeks',
      'deep learning': '8 weeks',
    };

    return durations[skill.toLowerCase()] || '3-4 weeks';
  }

  /**
   * Assess difficulty level
   */
  static _assessDifficulty(skill) {
    const easySkills = ['git', 'html', 'css', 'javascript'];
    const mediumSkills = ['react', 'nodejs', 'python', 'docker'];
    const hardSkills = ['tensorflow', 'kubernetes', 'machine learning', 'deep learning'];

    if (easySkills.includes(skill.toLowerCase())) return 'Beginner';
    if (mediumSkills.includes(skill.toLowerCase())) return 'Intermediate';
    return 'Advanced';
  }

  /**
   * Calculate total duration
   */
  static _calculateTotalDuration(steps) {
    const durationWeeks = steps.reduce((total, step) => {
      const match = step.duration.match(/(\d+)/);
      const weeks = match ? parseInt(match[1]) : 3;
      return total + weeks;
    }, 0);

    const months = Math.ceil(durationWeeks / 4);
    return `${months} months (${durationWeeks} weeks)`;
  }

  /**
   * Save roadmap to database
   */
  static async saveRoadmap(studentId, roleId, roadmapData) {
    const roadmap = new Roadmap({
      studentId,
      roleId,
      ...roadmapData,
    });

    return await roadmap.save();
  }

  /**
   * Get roadmap for student and role
   */
  static async getRoadmap(studentId, roleId) {
    return await Roadmap.findOne({ studentId, roleId });
  }

  /**
   * Update roadmap step status
   */
  static async updateStepStatus(roadmapId, stepNumber, status) {
    return await Roadmap.findByIdAndUpdate(
      roadmapId,
      {
        $set: { 'steps.$[elem].status': status },
      },
      {
        arrayFilters: [{ 'elem.stepNumber': stepNumber }],
        new: true,
      }
    );
  }
}

module.exports = AIRoadmapService;
