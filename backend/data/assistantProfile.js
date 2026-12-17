/**
 * HEM SHUKLA - Structured AI Twin Knowledge Base Configuration
 * Edit any details in this file without changing the chatbot's core AI logic.
 */

const fs = require('fs');
const path = require('path');

const resumeAbsolutePath = path.join(__dirname, '..', '..', 'frontend', 'assets', 'Hem_Shukla_Resume.pdf');

const assistantProfile = {
  identity: {
    name: 'Hem Shukla',
    aiName: "Hem Shukla's AI Assistant",
    title: 'Full Stack AI Engineer',
    careerGoal: 'Full Stack AI Engineer — building scalable full-stack web applications and practical AI-powered solutions.',
    location: 'Varanasi, Uttar Pradesh, India',
    availability: 'Open to Full Stack Developer & AI Engineer internships, freelance collaborations, and full-time opportunities.'
  },

  contact: {
    email: 'hemshukla46@gmail.com',
    instagramHandle: '@hem_shukla',
    instagramUrl: 'https://www.instagram.com/hem_shukla/',
    // Verified LinkedIn & GitHub profiles
    linkedinUrl: process.env.LINKEDIN_URL || 'https://www.linkedin.com/in/hem-shukla',
    githubHandle: 'codewithhem',
    githubUrl: 'https://github.com/codewithhem',
    resumePath: 'assets/Hem_Shukla_Resume.pdf',
    hasResumeFile: () => fs.existsSync(resumeAbsolutePath)
  },

  education: [
    {
      degree: 'Master of Computer Application (MCA)',
      status: 'Currently pursuing',
      institution: 'Invertis University',
      period: '2025 – 2027',
      score: '75% (Current Score)'
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      status: 'Completed',
      institution: 'Prof. Rajendra Prasad, Prayagraj',
      period: '2024',
      score: '73.8%'
    },
    {
      degree: 'Senior Secondary (12th)',
      status: 'Completed',
      institution: 'B B I C School',
      period: '2021',
      score: '71.3%'
    },
    {
      degree: 'Higher Secondary (10th)',
      status: 'Completed',
      institution: 'B B I C School',
      period: '2019',
      score: '57.6%'
    }
  ],

  skills: {
    programming: ['Python', 'JavaScript', 'C++', 'HTML5', 'CSS3'],
    frontend: ['React.js', 'Bootstrap', 'Responsive Web Design'],
    backend: ['Node.js', 'Express.js', 'REST APIs', 'FastAPI', 'SQLAlchemy'],
    database: ['MongoDB', 'MongoDB Atlas', 'MySQL'],
    dataAnalytics: ['Excel', 'Power BI', 'Pandas', 'NumPy'],
    aiAndTools: ['Generative AI', 'Prompt Engineering', 'NLP', 'Machine Learning', 'Snowflake Cortex', 'Git', 'GitHub', 'VS Code'],
    softSkills: ['Problem Solving', 'Teamwork']
  },

  experience: [
    {
      role: 'Full Stack Developer Intern',
      company: 'Unified Mentor Private Limited',
      period: '15/04/2026 – 15/10/2026 (6 Months)',
      certificatePath: 'assets/certificates/unified-mentor-certificate.pdf',
      offerLetterPath: 'assets/certificates/unified-mentor-offer-letter.pdf',
      offerId: 'UMID02042687078',
      highlights: [
        'Completed six-month Fullstack Web Development internship at Unified Mentor Pvt. Ltd. (Issued 15/10/2026).',
        'Built TravelBharat, a full-stack tourism web platform using React.js, Node.js, Express.js, and MongoDB Atlas.',
        'Developed Silent SOS Emergency Web App for one-click alerts, location sharing, and emergency communication.'
      ]
    },
    {
      role: 'Python Full Stack Development Virtual Intern',
      company: 'AICTE / EduSkills Academy',
      period: 'Jan 2026 – Mar 2026 (10 Weeks • Issued Mar 15, 2026)',
      certificatePath: 'assets/certificates/eduskills-python-fullstack.pdf',
      certificateId: '2026-5F3615F79F',
      highlights: [
        'Completed 10-week Python Full Stack Development With Project internship (Cert ID: 2026-5F3615F79F).',
        'Mastered FastAPI, Pydantic, SQLAlchemy, React Hooks, Redux/Zustand, and built an E-Commerce Platform Capstone with user authentication & product catalog.'
      ]
    }
  ],

  projects: [
    {
      id: 'silent-sos',
      name: 'Silent SOS Emergency Web App',
      shortName: 'Silent SOS',
      liveUrl: 'https://silent-sos-rho.vercel.app/',
      summary: 'A one-click emergency alert web application built to share emergency location with trusted contacts and trigger emergency notifications without requiring verbal communication.',
      details: [
        'Designed for critical moments when speaking on a phone call is unsafe or impossible—requiring just one action to trigger an alert.',
        'Captures live coordinates using Google Maps location sharing & Browser Geolocation API and dispatches emergency notifications to trusted contacts.',
        'Built with a MERN full-stack architecture (React.js, Node.js, Express.js, MongoDB) with fast, low-friction web communication flows.'
      ],
      challengesSolved: 'Minimizing alert latency and reducing steps in stressful situations into a reliable single-action flow with accurate GPS coordinate extraction.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Google Maps Location Sharing', 'Browser Geolocation API']
    },
    {
      id: 'travel-bharat',
      name: 'TravelBharat – Full Stack Tourism Information Platform',
      shortName: 'Travel Bharat',
      liveUrl: 'https://mytravelbharat.netlify.app/',
      summary: 'A full-stack travel and tourism web application covering 28 Indian states with responsive UI, search and filtering, and REST APIs.',
      details: [
        'Built during his internship at Unified Mentor to organize state-wise Indian tourism destinations cleanly.',
        'Implemented React.js frontend with search and filtering paired with Node.js & Express.js REST APIs and MongoDB Atlas data management.',
        'Deployed the frontend on Netlify and the backend API on Render for live public access.'
      ],
      challengesSolved: 'Structuring data across 28 diverse Indian states in MongoDB Atlas while keeping filtering fast and responsive across mobile and desktop screens.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Netlify', 'Render']
    },
    {
      id: 'sentiment-iot',
      name: 'Social Media Sentiment Analysis using IoT Data Analytics',
      shortName: 'Sentiment Analysis IoT',
      liveUrl: null,
      period: 'Sep 2025 – Oct 2025 (Academic Project)',
      summary: 'An academic NLP & analytics project processing real-time and historical social media and IoT data to classify sentiment and visualize insights in Power BI.',
      details: [
        'Applied Natural Language Processing (NLP) and Machine Learning in Python to classify data into positive, negative, and neutral sentiment.',
        'Built interactive Power BI dashboards to visualize sentiment trends and analytical insights.'
      ],
      challengesSolved: 'Combining noisy historical and real-time text/IoT streams into clean sentiment classifications suitable for clear business intelligence reporting.',
      techStack: ['Python', 'NLP', 'Machine Learning', 'Power BI']
    }
  ],

  achievements: [
    'HackBhoomi 2.0 – Internal Smart India Hackathon – 3rd Place Team',
    'Unified Mentor Pvt. Ltd. – Fullstack Web Development Internship Certificate (15/04/2026 – 15/10/2026) — PDF: assets/certificates/unified-mentor-certificate.pdf | Offer Letter (UNID: UMID02042687078): assets/certificates/unified-mentor-offer-letter.pdf',
    'EY & Microsoft – AI Skills Passport (Certificate of Completion) — PDF: assets/certificates/ey-microsoft-ai-skills-passport.pdf',
    'IndiaAI × Meta × AICTE × Nasscom FutureSkills Prime – LLM For Young Developers Foundational Course (Issued 18 Feb 2026) — PDF: assets/certificates/indiaai-meta-llm.pdf',
    'EduSkills Academy / AICTE – Python Full Stack Development With Project (10-Week Internship, Issued Mar 15, 2026, Cert ID: 2026-5F3615F79F) — PDF: assets/certificates/eduskills-python-fullstack.pdf',
    'Generative AI with Snowflake – LinkedIn Learning (2025): LLMs, Prompt Engineering, AI SQL, Snowflake Cortex',
    'AI Tools & ChatGPT Workshop – be10X (2025): AI Productivity & Automation'
  ]
};

module.exports = assistantProfile;
