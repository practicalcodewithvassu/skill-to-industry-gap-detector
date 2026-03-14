/**
 * Resume Parser Service
 * Extracts skills from uploaded resume documents
 */

const fs = require('fs');
const pdfParse = require('pdf-parse');
const natural = require('natural');

class ResumeParserService {
  /**
   * Extract text from PDF resume
   */
  static async extractTextFromPDF(filePath) {
    try {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } catch (error) {
      throw new Error(`PDF parsing failed: ${error.message}`);
    }
  }

  /**
   * Extract skills from resume text
   */
  static async extractSkillsFromText(text) {
    const skillDatabase = this._getSkillDatabase();
    const lowercaseText = text.toLowerCase();
    const foundSkills = new Set();

    // Search for skills in text
    for (const skill of skillDatabase) {
      const skillRegex = new RegExp(`\\b${skill}\\b`, 'gi');
      if (skillRegex.test(lowercaseText)) {
        foundSkills.add(skill);
      }
    }

    // NLP-based skill extraction
    const nlpSkills = this._extractSkillsWithNLP(text);
    nlpSkills.forEach(skill => foundSkills.add(skill));

    return Array.from(foundSkills);
  }

  /**
   * Extract text from plain text resume
   */
  static async extractTextFromFile(filePath) {
    try {
      const text = fs.readFileSync(filePath, 'utf-8');
      return text;
    } catch (error) {
      throw new Error(`File reading failed: ${error.message}`);
    }
  }

  /**
   * Main method to parse resume and extract skills
   */
  static async parseResume(filePath) {
    let text;

    if (filePath.endsWith('.pdf')) {
      text = await this.extractTextFromPDF(filePath);
    } else if (filePath.endsWith('.txt')) {
      text = await this.extractTextFromFile(filePath);
    } else {
      throw new Error('Unsupported file format. Please upload PDF or TXT.');
    }

    const skills = await this.extractSkillsFromText(text);
    const sections = this._parseSections(text);

    return {
      skills,
      sections,
      rawText: text,
    };
  }

  /**
   * NLP-based skill extraction using tokenization
   */
  static _extractSkillsWithNLP(text) {
    const tokenizer = new natural.WordTokenizer();
    const tokens = tokenizer.tokenize(text);
    const skillPatterns = [
      'proficient',
      'skilled',
      'expert',
      'experience',
      'developer',
      'engineer',
      'working',
      'build',
      'developing',
    ];

    const skills = [];
    skillPatterns.forEach(pattern => {
      const regex = new RegExp(`${pattern}\\s+in\\s+([\\w\\s,]+)`, 'gi');
      let match;
      while ((match = regex.exec(text)) !== null) {
        skills.push(match[1].trim());
      }
    });

    return skills;
  }

  /**
   * Parse resume sections
   */
  static _parseSections(text) {
    const sections = {
      education: [],
      experience: [],
      skills: [],
      projects: [],
    };

    const educationRegex = /education(.*?)(?=projects|experience|skills|$)/is;
    const experienceRegex = /experience(.*?)(?=education|projects|skills|$)/is;
    const projectsRegex = /projects(.*?)(?=education|experience|skills|$)/is;
    const skillsRegex = /skills(.*?)(?=education|experience|projects|$)/is;

    const educationMatch = text.match(educationRegex);
    if (educationMatch) sections.education.push(educationMatch[1].trim());

    const experienceMatch = text.match(experienceRegex);
    if (experienceMatch) sections.experience.push(experienceMatch[1].trim());

    const projectsMatch = text.match(projectsRegex);
    if (projectsMatch) sections.projects.push(projectsMatch[1].trim());

    const skillsMatch = text.match(skillsRegex);
    if (skillsMatch) sections.skills.push(skillsMatch[1].trim());

    return sections;
  }

  /**
   * Comprehensive skill database
   */
  static _getSkillDatabase() {
    return [
      // Programming Languages
      'Python',
      'JavaScript',
      'Java',
      'C++',
      'C#',
      'PHP',
      'Ruby',
      'Go',
      'Rust',
      'TypeScript',
      'Kotlin',
      'Swift',
      'R',
      'MATLAB',
      'Scala',
      'Perl',

      // Frontend
      'React',
      'Vue',
      'Angular',
      'HTML',
      'CSS',
      'jQuery',
      'Bootstrap',
      'Tailwind',
      'Webpack',
      'Babel',
      'Next.js',
      'Gatsby',
      'Svelte',

      // Backend
      'Node.js',
      'Express',
      'Django',
      'Flask',
      'FastAPI',
      'Spring Boot',
      'Laravel',
      'Rails',
      'ASP.NET',
      'GraphQL',
      'REST',

      // Databases
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'SQLite',
      'Oracle',
      'DynamoDB',
      'Cassandra',
      'ElasticSearch',
      'Firebase',
      'SQL',

      // AI/ML
      'TensorFlow',
      'PyTorch',
      'Keras',
      'Scikit-learn',
      'OpenCV',
      'NLP',
      'NLTK',
      'Transformers',
      'Pandas',
      'NumPy',
      'SciPy',
      'Deep Learning',
      'Machine Learning',
      'Neural Networks',
      'Reinforcement Learning',

      // DevOps
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitHub Actions',
      'CI/CD',
      'AWS',
      'Google Cloud',
      'Azure',
      'Terraform',
      'Ansible',
      'Nginx',
      'Apache',

      // Version Control
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',

      // Testing
      'JUnit',
      'Jest',
      'Pytest',
      'Mocha',
      'Chai',
      'Selenium',
      'Jasmine',

      // Other Tools
      'Linux',
      'Windows',
      'Mac',
      'Agile',
      'Scrum',
      'Jira',
      'Figma',
      'Postman',
      'Git',
      'SVN',
      'Microservices',
      'API',
      'RESTful',
      'SOAP',
      'WebSocket',
      'SSL/TLS',
      'OAuth',
      'JWT',
      'Design Patterns',
      'SOLID Principles',
      'System Design',
    ];
  }
}

module.exports = ResumeParserService;
