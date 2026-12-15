export const profileData = {
  // Personal Information
  name: 'Lakshya Sharma',
  title: 'QA Automation Engineer',
  email: 'lakshyasharmaqa@gmail.com',
  phone: '+91 9649975469',
  location: 'Jaipur, India',
  domain: 'lakshyasharmaqa.dev',

  // Social Links
  social: {
    linkedin: 'https://linkedin.com/in/lakshyasharmaqa',
    github: 'https://github.com/LakshyaQA',
    email: 'lakshyasharmaqa@gmail.com',
  },

  // Hero Section
  hero: {
    headline: 'QA Automation Engineer | SDET',
    subheadline: 'Playwright · TypeScript · Appium · WebdriverIO · Selenium · PyTest · Postman',
    description:
      'QA Automation Engineer with hands-on experience designing and optimizing end-to-end testing frameworks across Web, Mobile, and API systems.',
    typingText: [
      'Web Automation',
      'Mobile Automation',
      'API Systems',
      'Playwright E2E Automation',
      'CI/CD Pipelines',
      'Performance Testing',
    ],
  },

  // About Section
  about: {
    summary:
      'QA Automation Engineer with hands-on experience designing and optimizing end-to-end testing frameworks across Web, Mobile, and API systems. Proficient in Playwright, TypeScript, Appium, WebdriverIO, Selenium, PyTest, and Postman. Skilled in building modular Page Object Models, refactoring legacy test execution setups using JSON configurations, and embedding automated test suites into build pipelines to ensure release stability.',
    personalIntro:
      'Passionate about building robust QA processes, I leverage automation, performance testing, and prompt engineering to reduce bugs early, enhance efficiency, and deliver reliable, high-performance software.',
  },

  // Skills
  skills: {
    'Test Automation': {
      technologies: [
        'Selenium',
        'Pytest',
        'Appium',
        'Playwright',
        'BrowserStack',
        'SDET Practices',
        'WebDriverIO',
        'Mocha',
      ],
      proficiency: 95,
    },
    'API Testing': {
      technologies: ['REST Assured', 'Postman', 'Swagger', 'Requests Library', 'SQL Validation'],
      proficiency: 90,
    },
    'Testing Types': {
      technologies: [
        'Functional',
        'End-to-End',
        'Regression',
        'Sanity',
        'JMeter/Locust',
        'Performance & Security (OWASP)',
      ],
      proficiency: 85,
    },
    'CI/CD & DevOps': {
      technologies: [
        'Azure Pipelines',
        'Jenkins',
        'GitHub Actions',
        'GitLab CI',
        'Docker',
        'Kubernetes',
        'Git (YML)',
      ],
      proficiency: 80,
    },
    Languages: {
      technologies: ['TypeScript', 'Core Java', 'Python', 'SQL'],
      proficiency: 85,
    },
    'AI & Prompting': {
      technologies: ['Prompt Engineering', 'Agentic AI', 'AI Model Validation', 'Generative AI'],
      proficiency: 80,
    },
    'Agile & Tracking': {
      technologies: [
        'JIRA',
        'Zephyr',
        'Confluence',
        'BrowserStack',
        'Azure DevOps',
        'Azure Test Plan',
        'Scrum',
        'Test Planning',
        'Bug Tracking',
      ],
      proficiency: 90,
    },
  },

  // Experience
  experience: [
    {
      company: 'QGINDIA SOFTWARE PRIVATE LIMITED',
      role: 'QA Automation Engineer',
      duration: 'October 2025 – Present',
      location: 'Jaipur, India',
      logo: '/api/placeholder/60/60',
      achievements: [
        'Architected and built a scalable web UI framework from scratch using Playwright and TypeScript, covering 20+ critical business workflows with Page Object Models (POM).',
        'Refactored an existing mobile test framework using Appium, WebdriverIO, and Mocha, migrating 15+ core test suites across 2 mobile OS platforms (Android & iOS) via JSON configuration files.',
        'Configured 5+ web and mobile regression suites within CI/CD workflows, automating triggers on daily code commits to accelerate build validation.',
        'Validated 30+ REST API endpoints using Postman, verifying status codes, JSON payload schemas, and headers across 2-week sprint cycles.',
        'Managed complete defect life cycles in JIRA, tracking 40+ functional defects through resolution in collaboration with development teams.',
      ],
      projects: ['smiONE: Fintech Payment System'],
    },
    {
      company: 'IIHT-Techademy Learning Solutions Pvt. Ltd.',
      role: 'QA Automation Engineer',
      duration: 'August 2023 – September 2025',
      location: 'Pune, India',
      logo: '/api/placeholder/60/60',
      achievements: [
        'Maintained a hybrid test automation framework using Selenium, Python, and PyTest, scaling execution across 50+ test scripts for an AI-based proctoring web application.',
        'Conducted backend validation by analyzing asynchronous Kafka event streams, persistent WebSocket connections, and executing 20+ complex SQL queries across relational database tables.',
        'Supported performance load testing using JMeter, assisting senior engineers in executing scenarios with 100+ virtual user loads to evaluate system response bottlenecks.',
        'Executed 10+ API test collections via Postman to perform continuous smoke and sanity checks across 3 release environments.',
        'Coordinated sprint testing, defect tracking, and UAT execution using JIRA and Zephyr across 10+ major application software releases.',
      ],
      projects: [
        'AEYE - AI Proctoring System',
        'YAKSHA - Assessment Platform',
        'Techademy Campus Portal',
      ],
    },
  ],

  // QA Playground URL
  qaPlaygroundUrl: 'https://lakshyatesthub.vercel.app/login',

  // Personal Projects (Non-Professional)
  projects: [
    {
      id: 1,
      name: 'QA Playground',
      category: 'E2E',
      description:
        'An interactive sandbox for practicing real-world QA automation — featuring secure login flows, dashboards, data tables, file uploads, modals, sliders, and product gallery filtering with full data-testid coverage.',
      problem:
        'QA engineers lack a realistic, safe environment to practice and demonstrate advanced automation scenarios.',
      solution:
        'Built a full-featured testing sandbox with a mock network layer, state persistence, negative test flows, and 10+ automation scenarios across login, forms, tables, file upload, and complex UI widgets.',
      techStack: ['React', 'Vite', 'JavaScript', 'Playwright', 'Mock Network', 'CI/CD'],
      keyMetrics:
        'Covers 10+ industry-grade automation scenarios with full data-testid instrumentation.',
      githubUrl: 'https://github.com/LakshyaQA/LakshyaQALab',
      demoUrl: 'https://lakshyatesthub.vercel.app/login',
      image: '/api/placeholder/400/250',
      featured: true,
    },
    {
      id: 2,
      name: 'CarDekho Functional Automation',
      category: 'E2E',
      description:
        'Automated functional user journeys on the CarDekho platform using Selenium, Java, Maven, and TestNG.',
      problem:
        'Validating core flows like car selection and navigation manually was repetitive and error-prone.',
      solution:
        'Developed a modular automation suite using POM for end-to-end scenarios covering car selection and detail page validation.',
      techStack: ['Selenium', 'Java', 'Maven', 'TestNG', 'POM'],
      keyMetrics: 'Improved test accuracy and reduced manual validation effort by 65%.',
      githubUrl: 'https://github.com/LakshyaQA/ExlatProjectCarDekho',
      demoUrl: null,
      image: '/api/placeholder/400/250',
      featured: true,
    },
    {
      id: 3,
      name: 'I2V QA Testing Suite (IQTS)',
      category: 'API',
      description:
        'Web automation framework for CCTV control portals with API validation and CI/CD integration.',
      problem:
        'CCTV portals required high-reliability validation of camera control and user onboarding.',
      solution:
        'Built a robust API testing framework in Python/Pytest with Jenkins pipelines for automated reporting.',
      techStack: ['Python', 'Pytest', 'JMeter', 'Allure', 'API Testing', 'Jenkins'],
      keyMetrics: 'Achieved 95% API coverage and identified 23 critical bugs before production',
      githubUrl: 'https://github.com/LakshyaQA/i2v_qa',
      demoUrl: null,
      image: '/api/placeholder/400/250',
      featured: true,
    },
  ],

  // Professional Projects (Experience Summary)
  professionalProjects: [
    {
      name: 'smiONE: Fintech Payment System',
      description:
        'Fintech payment ecosystem requiring high security and cross-platform reliability.',
      role: 'Lead Mobile & Web Automation Engineer focusing on Appium and Playwright orchestration',
      techStack: ['Appium', 'Playwright', 'TypeScript', 'BrowserStack', 'Azure DevOps'],
      impact: '50% reduction in manual regression time and 95%+ release stability',
    },
    {
      name: 'AEYE - AI Proctoring System',
      description:
        'AI-powered proctoring solution with real-time monitoring and AI model validation.',
      role: 'Led automation & performance testing including WebSocket and load testing',
      techStack: ['Python', 'Selenium', 'JMeter', 'Kafka', 'Azure'],
      impact: 'Improved system stability by 30% and throughput by 20%',
    },
    {
      name: 'YAKSHA - Assessment Platform',
      description: 'Online assessment platform for technical and aptitude evaluations.',
      role: 'Implemented automation frameworks, database validation, and CI/CD integration',
      techStack: ['Selenium', 'Pytest', 'REST Assured', 'PostgreSQL', 'Jenkins'],
      impact: 'Achieved 95%+ platform reliability and reduced load times by 40%',
    },
  ],

  // Certifications
  certifications: [
    'ISTQB Certified Tester Foundation Level (CTFL)',
    'Generative AI Foundation - UpGrad',
  ],

  // Testimonials
  testimonials: [
    {
      name: 'Senior Manager',
      role: 'Technical Lead at Techademy',
      content:
        "Lakshya's automation frameworks significantly improved our release quality and reduced testing cycles. His attention to detail and proactive QA approach is exceptional.",
      avatar: '/api/placeholder/60/60',
    },
    {
      name: 'Project Manager',
      role: 'AEYE Project Team',
      content:
        'His expertise in AI testing and performance optimization was crucial to our success. Lakshya consistently delivered high-quality testing solutions under tight deadlines.',
      avatar: '/api/placeholder/60/60',
    },
  ],

  // Resume
  resume: {
    downloadUrl: '/LakshyaSharmaQAAutomationEngineerResume.pdf',
    highlights: [
      'Playwright & TypeScript E2E',
      'Appium & WebdriverIO Mobile',
      'Selenium & PyTest Hybrid',
      '30+ REST APIs & Kafka/WS',
      '5+ CI/CD Regression Suites',
      'ISTQB CTFL Certified',
    ],
  },

  // SEO Data
  seo: {
    title: 'Lakshya Sharma | QA Automation Engineer & SDET Portfolio',
    description:
      'QA Automation Engineer & SDET with hands-on experience in Playwright, TypeScript, Appium, WebdriverIO, Selenium, PyTest, and Postman across Web, Mobile, and API systems.',
    keywords:
      'QA Automation Engineer, SDET, Playwright, TypeScript, Appium, WebdriverIO, Selenium, PyTest, Postman, CI/CD, Jaipur QA, Lakshya Sharma',
    ogImage: '/og-image.jpg',
  },
}
