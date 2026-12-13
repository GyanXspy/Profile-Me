export interface SkillService {
  number: string;
  name: string;
  description: string;
  tags: string[];
}

export interface ProjectImages {
  col1Top: string;
  col1Bottom: string;
  col2Tall: string;
}

export interface ProjectItem {
  number: string;
  category: string;
  duration: string;
  name: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  images: ProjectImages;
  fallbackImages?: ProjectImages;
}

export interface EducationItem {
  degree: string;
  institution: string;
  metric: string;
  duration: string;
}

export interface CertificationItem {
  title: string;
  year: string;
  details: string;
}

export const PERSONAL_INFO = {
  shortName: 'gyana',
  fullName: 'Gyana Ranjan Patra',
  roleTitle: 'AI & Full-Stack Engineer',
  heroTagline:
    'an ai & full-stack engineer driven by building intelligent systems and scalable backends',
  phone: '+91-9692426076',
  email: 'gyanaranjanpatra780@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gyana-ranjan-patra-a53823286',
  github: 'https://github.com/GyanXspy',
  portraitUrl:
    'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png',
  aboutParagraph:
    "Pursuing a B.Tech in Computer Science & Engineering at ITER Bhubaneswar (CGPA 8.0/10, 2027), I engineer multi-agent LLM workflows, resilient Spring Boot and FastAPI backends, and cloud-native deployments on AWS. Let's build something extraordinary together!",
};

export const MARQUEE_IMAGES: string[] = [
  '/marquee/tech-1.jpg',
  '/marquee/tech-2.jpg',
  '/marquee/tech-3.jpg',
  '/marquee/tech-4.jpg',
  '/marquee/tech-5.jpg',
  '/marquee/tech-6.jpg',
  '/marquee/tech-7.jpg',
  '/marquee/tech-8.jpg',
  '/marquee/tech-1.jpg',
  '/marquee/tech-3.jpg',
  '/marquee/tech-5.jpg',
  '/marquee/tech-6.jpg',
  '/marquee/tech-8.jpg',
  '/marquee/tech-2.jpg',
  '/marquee/tech-4.jpg',
  '/marquee/tech-7.jpg',
  '/marquee/tech-1.jpg',
  '/marquee/tech-4.jpg',
  '/marquee/tech-6.jpg',
  '/marquee/tech-2.jpg',
  '/marquee/tech-8.jpg',
];

export const ABOUT_DECORATIONS = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const SERVICES: SkillService[] = [
  {
    number: '01',
    name: 'AI & LLM Systems',
    description:
      'Architecting multi-agent pipelines, RAG assistants, and automated five-pillar evaluation engines with LangChain, LangGraph, Gemini, and ChromaDB.',
    tags: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'Gemini'],
  },
  {
    number: '02',
    name: 'Backend Engineering',
    description:
      'Building high-throughput REST APIs, real-time SSE and WebSocket streams, and secure enterprise microservices using Spring Boot, FastAPI, and Node.js.',
    tags: ['Java', 'Spring Boot', 'FastAPI', 'Node.js', 'SSE / WebSockets'],
  },
  {
    number: '03',
    name: 'Frontend Architecture',
    description:
      'Crafting responsive, accessible, and data-rich user interfaces with React.js, TypeScript, HTML, Tailwind CSS, and interactive Streamlit dashboards.',
    tags: ['React.js', 'JavaScript', 'HTML', 'Tailwind CSS', 'Streamlit'],
  },
  {
    number: '04',
    name: 'Cloud & DevOps',
    description:
      'Deploying containerized workloads and automated CI/CD pipelines across AWS EC2, ECS, Lambda, RDS, and IAM with Docker, Jenkins, Git, and Linux.',
    tags: ['AWS (EC2, ECS, IAM)', 'Docker', 'Jenkins', 'Git', 'Linux'],
  },
  {
    number: '05',
    name: 'Databases & Security',
    description:
      'Designing relational and vector data models in SQL, MySQL, and NoSQL alongside JWT, Google OAuth2, Spring Security, RBAC, and API rate limiting.',
    tags: ['SQL', 'MySQL', 'NoSQL', 'Spring Security', 'JWT & OAuth2'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'AI / RAG Evaluation',
    duration: 'Oct 2026 – Nov 2026',
    name: 'Research Analyzer & Evaluation Engine',
    techStack: ['LangGraph', 'FastAPI', 'ChromaDB', 'Streamlit', 'Python'],
    highlights: [
      'End-to-end RAG assistant with automated 5-pillar scoring (Faithfulness, Relevance, Context, Correctness, Completeness) achieving a 90.5% quality score across 30 consecutive trials.',
      'Chunk-level batching with rate-limited backoff for ChromaDB indexing, paired with async FastAPI endpoints and a Streamlit Evaluation Lab.',
    ],
    githubUrl: 'https://github.com/GyanXspy/Research-Analyzer-Evaluation-Engine',
    images: {
      col1Top: '/projects/research-analyzer/1.png',
      col1Bottom: '/projects/research-analyzer/2.png',
      col2Tall: '/projects/research-analyzer/3.png',
    },
    fallbackImages: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      col2Tall:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    },
  },
  {
    number: '02',
    category: 'Multi-Agent AI',
    duration: 'May 2026 – Jul 2026',
    name: 'Multi-Agent Financial Research Analyst',
    techStack: ['Python', 'FastAPI', 'LangChain', 'Gemini', 'React'],
    highlights: [
      'Six concurrent AI agents extract financials, filings, and market news to synthesize an investment thesis in minutes, streamed live via SSE and WebSockets.',
      'Secured with JWT authentication, Google OAuth2, role-based access control (RBAC), and API rate limiting.',
    ],
    githubUrl: 'https://github.com/GyanXspy/Multi-Agent-Financial-Research-Analyst',
    images: {
      col1Top: '/projects/financial-analyst/1.png',
      col1Bottom: '/projects/financial-analyst/2.png',
      col2Tall: '/projects/financial-analyst/3.png',
    },
    fallbackImages: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      col2Tall:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    },
  },
  {
    number: '03',
    category: 'Backend & Security',
    duration: 'September 2025',
    name: 'QR-Based Student Attendance System',
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL'],
    highlights: [
      'Spring Boot backend for student registration, subject enrollment, timetable management, and QR code session generation & verification.',
      'Relational schema across 7 JPA/Hibernate entities in MySQL with role-based student and teacher access control via Spring Security.',
    ],
    githubUrl: 'https://dynamic-qr-frontend-omt7.onrender.com/',
    images: {
      col1Top: '/projects/attendance-system/1.png',
      col1Bottom: '/projects/attendance-system/2.png',
      col2Tall: '/projects/attendance-system/3.png',
    },
    fallbackImages: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      col2Tall:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology – Computer Science & Engineering',
    institution: 'Institute of Technical Education & Research (ITER), Bhubaneswar',
    metric: 'CGPA: 8.0 / 10',
    duration: 'Expected Graduation: 2027',
  },
  {
    degree: 'Higher Secondary',
    institution: 'Jawahar Navodaya Vidyalaya, Dhenkanal',
    metric: 'Percentage: 66.3%',
    duration: '2021 – 2023',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Cloud Practitioner Certification',
    year: '2025',
    details:
      'Demonstrated knowledge of cloud infrastructure, distributed deployment models, and scalable service architecture (EC2, ECS, Lambda, RDS, IAM).',
  },
  {
    title: 'Smart India Hackathon Participant',
    year: '2025',
    details:
      'Designed and prototyped scalable software solutions under strict time constraints in a competitive team environment.',
  },
];
