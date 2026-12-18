/**
 * HEM SHUKLA - Portfolio Configuration
 * Centralized, fully editable configuration derived from Hem Shukla's Updated Resume.
 */

const NBK_CONFIG = {
  // Backend API Routing (Supports Frontend on Vercel + Backend on Render, as well as local dev)
  api: {
    // Update this only if your Render backend URL changes
    productionBaseUrl: "https://myportfolio-4su0.onrender.com",
    getBaseUrl() {
      if (typeof window === "undefined") return "";
      const host = window.location.hostname || "";
      // Use relative "/api/..." when running locally or directly on Render
      if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".onrender.com")) {
        return "";
      }
      return (this.productionBaseUrl || "").replace(/\/+$/, "");
    }
  },

  profile: {
    name: "Hem Shukla",
    initials: "HS",
    role: "Full Stack AI Engineer",
    careerGoal: "Full Stack AI Engineer",
    location: "Varanasi, Uttar Pradesh, India",
    email: "hemshukla46@gmail.com",
    instagramHandle: "@hem_shukla",
    resumeUrl: "assets/Hem_Shukla_Resume.pdf",
    statusBadge: "AVAILABLE FOR WORK",
    headlineTag: "FULL STACK AI ENGINEER • VARANASI, UP",
    headlineMain: "DESIGN. BUILD. DEPLOY.",
    headlineSubtitle: "Turning bold ideas into fast, living web experiences —",
    headlineYear: "crafted cleanly, shipped to production.",
    exploreBtnText: "Explore Projects",
    avatar: "assets/avatar.jpg?v=trophy",
    socialLinks: {
      github: "https://github.com/codewithhem",
      linkedin: "https://www.linkedin.com/in/hem-shukla",
      instagram: "https://www.instagram.com/hem_shukla/",
      email: "mailto:hemshukla46@gmail.com"
    }
  },

  skills: {
    programming: ["Python", "JavaScript", "C++", "HTML5", "CSS3"],
    frontend: ["React.js", "Bootstrap", "Responsive Web Design"],
    backend: ["Node.js", "Express.js", "REST APIs", "FastAPI", "SQLAlchemy"],
    database: ["MongoDB", "MySQL"],
    dataAnalytics: ["Excel", "Power BI", "Pandas", "NumPy"],
    aiTools: ["Generative AI", "Prompt Engineering", "Snowflake Cortex", "Git", "GitHub", "VS Code"],
    other: ["Problem Solving", "Teamwork"]
  },

  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Unified Mentor Private Limited",
      period: "Apr 2026 – Oct 2026 (6 Months)",
      certificateUrl: "assets/certificates/unified-mentor-certificate.pdf",
      offerLetterUrl: "assets/certificates/unified-mentor-offer-letter.pdf",
      offerLetterId: "UMID02042687078",
      points: [
        "Contributing to end-to-end development of live web applications.",
        "Built TravelBharat, a full-stack tourism platform (React.js, Node.js, Express.js, MongoDB Atlas).",
        "Developed Silent SOS Emergency Web Application for one-click alerts, location sharing with trusted contacts, and emergency notifications."
      ]
    },
    {
      role: "Python Full Stack Development Virtual Intern",
      company: "AICTE / EduSkills",
      period: "Jan 2026 – Mar 2026 (10 Weeks)",
      certificateUrl: "assets/certificates/eduskills-python-fullstack.pdf",
      certificateId: "2026-5F3615F79F",
      points: [
        "Completed a 10-week internship focused on Python, FastAPI, Pydantic, SQLAlchemy, React Hooks & Redux/Zustand.",
        "Completed Capstone Project: E-commerce Platform with User Authentication and Product Catalog."
      ]
    }
  ],

  achievements: [
    {
      title: "HackBhoomi 2.0 – Internal Smart India Hackathon",
      award: "3rd Place Team 🏆",
      year: "Smart India Hackathon",
      description: "Secured 3rd place in internal Smart India Hackathon qualifiers, designing and prototyping real-world full-stack web solutions with team collaboration under strict deadlines."
    },
    {
      title: "AI Skills Passport",
      award: "EY & Microsoft – Certificate of Completion",
      year: "2026",
      certificateUrl: "assets/certificates/ey-microsoft-ai-skills-passport.pdf",
      description: "Completed EY and Microsoft's AI Skills Passport covering general AI foundations and employability sections across Technology, Sustainability, Business & Entrepreneurship."
    },
    {
      title: "LLM For Young Developers – Foundational Course",
      award: "IndiaAI × Meta × AICTE × Nasscom FutureSkills Prime",
      year: "18 Feb 2026",
      certificateUrl: "assets/certificates/indiaai-meta-llm.pdf",
      description: "Completed foundational Large Language Models certification under IndiaAI, Meta, AICTE, and Nasscom FutureSkills Prime."
    },
    {
      title: "Python Full Stack Development With Project",
      award: "EduSkills Academy / AICTE (ID: 2026-5F3615F79F)",
      year: "15 Mar 2026",
      certificateUrl: "assets/certificates/eduskills-python-fullstack.pdf",
      description: "10-week virtual internship focused on FastAPI, Pydantic, SQLAlchemy, React, Redux/Zustand, and E-Commerce Platform Capstone."
    },
    {
      title: "Generative AI with Snowflake",
      award: "LinkedIn Learning (2025)",
      year: "2025",
      description: "Mastered LLMs, Prompt Engineering, AI SQL, and Snowflake Cortex for building intelligent modern data applications."
    },
    {
      title: "AI Tools & ChatGPT Workshop",
      award: "be10X (2025)",
      year: "2025",
      description: "Focused on AI Productivity & Automation workflows for faster software development."
    }
  ],

  education: [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Invertis University",
      period: "2025 – 2027 (Pursuing)",
      score: "Current Score: 75%"
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Prof. Rajendra Prasad, Prayagraj",
      period: "Completed 2024",
      score: "Score: 73.8%"
    },
    {
      degree: "Senior Secondary (12th)",
      institution: "B B I C School",
      period: "Completed 2021",
      score: "Score: 71.3%"
    },
    {
      degree: "Higher Secondary (10th)",
      institution: "B B I C School",
      period: "Completed 2019",
      score: "Score: 57.6%"
    }
  ],

  navigation: [
    { id: "intro", label: "Intro", href: "#intro" },
    { id: "approach", label: "Skills", href: "#approach" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "projects", label: "Works", href: "#projects" },
    { id: "achievements", label: "Hackathon", href: "#achievements" },
    { id: "about", label: "About", href: "#about" }
  ],

  projects: [
    {
      id: "work-travelbharat-01",
      slug: "travelbharat",
      title: "TravelBharat – Full Stack Tourism Information Platform",
      category: "KEY CONTRIBUTION",
      specialty: "FULL STACK",
      year: "2026",
      liveLink: "https://mytravelbharat.netlify.app/",
      description: "Built a full-stack tourism web application covering 28 Indian states with responsive UI and REST APIs. Integrated MongoDB Atlas for data management with search and filtering, and deployed frontend on Netlify and backend on Render.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Netlify", "Render"],
      accentColor: "#38bdf8",
      images: [
        { semanticId: "work-travelbharat-image-01", url: "assets/projects/travelbharat-1.svg", alt: "TravelBharat – 28 States Tourism Platform" },
        { semanticId: "work-travelbharat-image-02", url: "assets/projects/travelbharat-2.svg", alt: "TravelBharat – Search & Filtering Engine" },
        { semanticId: "work-travelbharat-image-03", url: "assets/projects/travelbharat-3.svg", alt: "TravelBharat – Netlify & Render Architecture" }
      ],
      caseStudyLink: "https://mytravelbharat.netlify.app/"
    },
    {
      id: "work-silent-sos-01",
      slug: "silent-sos",
      title: "Silent SOS Emergency Web Application",
      category: "SAFETY TECH",
      specialty: "REAL-TIME",
      year: "2026",
      liveLink: "https://silent-sos-rho.vercel.app/",
      description: "One-click emergency alert web application that shares live emergency location (Google Maps & Browser Geolocation API) with trusted contacts and triggers instant emergency notifications without requiring verbal communication.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Maps Location Sharing", "Browser Geolocation API"],
      accentColor: "#ef4444",
      images: [
        { semanticId: "work-silent-sos-image-01", url: "assets/projects/silent-sos-1.svg", alt: "Silent SOS – One-Action Emergency Trigger" },
        { semanticId: "work-silent-sos-image-02", url: "assets/projects/silent-sos-2.svg", alt: "Silent SOS – Live Geolocation Tracking" },
        { semanticId: "work-silent-sos-image-03", url: "assets/projects/silent-sos-3.svg", alt: "Silent SOS – Alert Dispatch Flow" }
      ],
      caseStudyLink: "https://silent-sos-rho.vercel.app/"
    },
    {
      id: "work-sentiment-iot-01",
      slug: "social-media-sentiment-iot",
      title: "Social Media Sentiment Analysis using IoT Data Analytics",
      category: "ACADEMIC PROJECT",
      specialty: "NLP & POWER BI",
      year: "Sep – Oct 2025",
      liveLink: "#projects",
      description: "Processed real-time and historical social media and IoT data using NLP to classify sentiment (positive/negative/neutral). Built interactive Power BI dashboards to visualize sentiment trends and insights.",
      tech: ["Python", "NLP", "Machine Learning", "Power BI"],
      accentColor: "#c084fc",
      images: [
        { semanticId: "work-sentiment-iot-image-01", url: "assets/projects/sentiment-iot-1.svg", alt: "Sentiment Analysis with IoT – Overview" },
        { semanticId: "work-sentiment-iot-image-02", url: "assets/projects/sentiment-iot-2.svg", alt: "Sentiment Analysis – Multi-Class ML Engine" },
        { semanticId: "work-sentiment-iot-image-03", url: "assets/projects/sentiment-iot-3.svg", alt: "Sentiment Analysis – Power BI Dashboard" }
      ],
      caseStudyLink: "#projects"
    }
  ],

  about: {
    badge: "ABOUT HEM SHUKLA",
    heading: "Building from Varanasi, coding for impact.",
    name: "Hem Shukla",
    title: "FULL STACK AI ENGINEER • MCA @ INVERTIS UNIVERSITY",
    portraitSemanticId: "about-portrait",
    portraitImage: "assets/avatar.jpg?v=trophy",
    bio: "I’m a Full Stack & AI Developer pursuing my MCA at Invertis University, focused on building fast, scalable, and user-centric web applications. During my Web Development internship at Unified Mentor, I engineered production solutions including TravelBharat and Silent SOS, backed by AICTE EduSkills Python Full Stack training and a 3rd Place finish at HackBhoomi 2.0 (SIH).",
    contactEmail: "hemshukla46@gmail.com",
    contactCtaTitle: "Interested in working together?",
    contactCtaBtn: "Get in touch",
    contactMailto: "mailto:hemshukla46@gmail.com"
  },

  footer: {
    brandMark: "— HEM SHUKLA —",
    copyright: `© ${new Date().getFullYear()} Hem Shukla. All rights reserved.`,
    location: "Varanasi, Uttar Pradesh, India"
  }
};

if (typeof window !== "undefined") {
  window.NBK_CONFIG = NBK_CONFIG;
}
