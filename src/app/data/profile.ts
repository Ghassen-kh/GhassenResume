/**
 * Single source of truth for everything shown on the site.
 * Update this file to update the resume; components only render it.
 */

export interface Link {
  label: string;
  href: string;
  handle: string;
}

export interface Highlight {
  title: string;
  points: string[];
}

export interface Project {
  name: string;
  summary: string;
  highlights: Highlight[];
}

export interface Role {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  projects?: Project[];
  points?: string[];
}

export interface Work {
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  size: 'wide' | 'tall' | 'normal' | 'full';
  icon: string;
  accent: string;
}

export interface SkillGroup {
  name: string;
  icon: string;
  items: string[];
}

export interface Language {
  name: string;
  level: string;
  /** 0–100, drives the meter */
  value: number;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  image?: string;
}

export interface Community {
  name: string;
  description: string;
  logo: string;
}

export const profile = {
  name: 'Ghassen Khalouaoui',
  role: 'Senior Software Engineer',
  stack: 'Angular · Spring Boot · AI tooling (MCP)',
  location: 'Tunis, Tunisia',
  photo: 'assets/ghassen.jpg',
  email: 'ghassen.khalouaoui@gmail.com',
  pitch:
    'I build enterprise Angular & Spring Boot products, the design systems that keep them consistent, ' +
    'and the AI tooling that helps teams ship them faster.',
  about: [
    'Senior Software Engineer with 5+ years of experience building enterprise Angular & Spring Boot ' +
      'applications and reusable design systems.',
    'At Seit Consulting I work on ASSUR3D, a CRM platform for French insurance brokers. I took it from ' +
      'Angular 11 to 20, architected its shared design system, and built the MCP-based tooling that ' +
      'lets AI assistants like Claude generate UI that already follows that system.',
    'My background is engineering at INSAT, where I started in computer vision and 3D facial ' +
      'recognition before moving to the web full time.',
  ],
  stats: [
    { value: '5+', label: 'years shipping enterprise software' },
    { value: '200+', label: 'users on the CRM I build' },
    { value: '11→20', label: 'Angular versions migrated in production' },
    { value: '4', label: 'languages spoken' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ghassen-khalouaoui/', handle: 'in/ghassen-khalouaoui' },
    { label: 'GitHub', href: 'https://github.com/Ghassen-kh', handle: 'Ghassen-kh' },
  ] satisfies Link[],
};

export const experience: Role[] = [
  {
    title: 'Software Engineer · Design Systems & AI Tooling (MCP)',
    company: 'Seit Consulting Tunisia',
    location: 'Mutuelle Ville, Tunis',
    start: '07/2021',
    end: 'Present',
    projects: [
      {
        name: 'ASSUR3D · Design Systems & AI Tooling',
        summary: 'Shared UI foundations and AI-assisted development for the ASSUR3D product family.',
        highlights: [
          {
            title: 'AI integration',
            points: [
              'Developed MCP-based AI tooling (Claude-compatible) that generates UI on top of the design system, speeding up work from prototype to backend and frontend components.',
              'Use AI-assisted engineering workflows day to day for rapid prototyping and debugging.',
            ],
          },
          {
            title: 'Design system',
            points: [
              'Architected and maintain a reusable design system (Storybook + Compodoc) adopted across multiple enterprise modules: better UI consistency, more component reuse, faster onboarding and delivery.',
            ],
          },
        ],
      },
      {
        name: 'ASSUR3D · CRM for insurance brokers in France',
        summary:
          'Designed and built a CRM handling contracts, clients, claims, insurers, extranets, documents and dynamic surveys (Angular 11→20 & Spring Boot).',
        highlights: [
          {
            title: 'Delivery',
            points: [
              'Built responsive, user-centric UI/UX used by 200+ users.',
              'Facilitated Agile ceremonies and cross-functional collaboration, improving sprint delivery predictability.',
            ],
          },
        ],
      },
      {
        name: 'Auto-Fill extension for insurance extranets',
        summary:
          'Chrome extension (Manifest V3) that automates insurer extranet workflows through DOM analysis, dynamic field mapping and survey data injection.',
        highlights: [
          {
            title: 'Engineering',
            points: [
              'Engineered smart DOM-analysis and field-matching algorithms for extranet forms.',
              'Integrated a customizable survey builder into the ASSUR3D app.',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'R&D Intern · Non-cooperative 3D facial recognition',
    company: 'Cocentris Tunisia',
    location: 'Marsa, Tunis',
    start: '02/2020',
    end: '01/2021',
    summary: 'Final-year R&D internship in biometrics and image processing, with INSAT.',
    points: [
      'Processed 3D point-cloud data captured with a ZED stereo camera.',
      'Image processing and facial-recognition algorithms in C++ with OpenCV.',
      '3D representation and computer graphics with OpenGL.',
      'Managed PostgreSQL databases (University of York “UOY 3D Face Database”).',
      'Integrated backend components in Java & Spring Boot and built an Angular app to visualize facial data.',
    ],
  },
];

export const work: Work[] = [
  {
    kicker: 'AI tooling',
    title: 'MCP server for design-system-aware UI generation',
    description:
      'Lets Claude and other MCP clients read the design system and generate screens and components that follow it, from prototype through to backend and frontend code.',
    tags: ['MCP', 'Claude', 'TypeScript', 'Angular'],
    size: 'wide',
    accent: 'violet',
    icon: 'sparkles',
  },
  {
    kicker: 'Design system',
    title: 'ASSUR3D UI kit',
    description:
      'Reusable Angular component library documented in Storybook + Compodoc, shared across enterprise modules.',
    tags: ['Angular', 'Storybook', 'SCSS'],
    size: 'tall',
    accent: 'teal',
    icon: 'layers',
  },
  {
    kicker: 'Product',
    title: 'Insurance broker CRM',
    description: 'Contracts, claims, insurers, documents and dynamic surveys for 200+ brokers in France.',
    tags: ['Angular 20', 'Spring Boot', 'PostgreSQL'],
    size: 'normal',
    accent: 'amber',
    icon: 'users',
  },
  {
    kicker: 'Automation',
    title: 'Extranet Auto-Fill',
    description: 'Manifest V3 extension mapping CRM data onto any insurer’s extranet forms.',
    tags: ['Chrome MV3', 'DOM analysis'],
    size: 'normal',
    accent: 'rose',
    icon: 'zap',
  },
  {
    kicker: 'Research',
    title: '3D face recognition',
    description: 'Point-cloud capture, landmark detection and recognition in uncontrolled environments.',
    tags: ['C++', 'OpenCV', 'OpenGL'],
    size: 'full',
    accent: 'sky',
    icon: 'scan',
  },
];

export const skills: SkillGroup[] = [
  {
    name: 'Frontend',
    icon: 'layout',
    items: ['Angular (11–20)', 'TypeScript', 'RxJS', 'NgRx', 'Angular Material', 'Storybook', 'SCSS', 'HTML5', 'CSS3'],
  },
  {
    name: 'Backend',
    icon: 'server',
    items: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST APIs', 'Microservices', 'PostgreSQL'],
  },
  {
    name: 'AI-augmented engineering',
    icon: 'sparkles',
    items: ['MCP integrations', 'Claude', 'AI-assisted development', 'Prompt engineering'],
  },
  {
    name: 'Tools & DevOps',
    icon: 'git',
    items: ['Git', 'Azure DevOps', 'CI/CD', 'Docker'],
  },
  {
    name: 'Testing',
    icon: 'check',
    items: ['JUnit', 'Jasmine', 'Karma'],
  },
];

export const education = {
  degree: 'Engineering diploma',
  school: 'National Institute of Applied Science and Technology (INSAT)',
  start: '09/2015',
  end: '02/2020',
  detail: 'Instrumentation & intelligent systems',
};

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native', value: 100 },
  { name: 'English', level: 'Professional', value: 80 },
  { name: 'French', level: 'Professional', value: 80 },
  { name: 'German', level: 'Beginner', value: 20 },
];

export const certificates: Certificate[] = [
  { title: 'Upper-Intermediate 3 General English', issuer: 'British Council Tunis', year: '2017', image: 'assets/upper_intermediate_3.jpg' },
  { title: 'Practitioner in NLP (Neuro-Linguistic Programming)', issuer: 'Psynapse', year: '2019', image: 'assets/praticien.jpg' },
  { title: 'Agile Scrum', issuer: 'Advancia Training', year: '2020', image: 'assets/agile.jpeg' },
  { title: 'Docker Essentials & Containerized Web Apps', issuer: 'Coursera', year: '2021', image: 'assets/docker.png' },
  { title: 'Computer Vision with OpenCV and Python', issuer: 'Coursera', year: '2020', image: 'assets/opencv.png' },
  { title: 'HTML, CSS, and JavaScript for Web Developers', issuer: 'Coursera', year: '2020', image: 'assets/web.png' },
  { title: 'Modern C++ Multithreading', issuer: 'Udemy', year: '2022', image: 'assets/c++.jpg' },
  { title: 'Generation Leaders program', issuer: 'BIAT Foundation for Youth', year: '2015–2020', image: 'assets/leaders.jpeg' },
  { title: 'Level 8 General English', issuer: 'Amideast Tunisia', year: '2018', image: 'assets/amideast.jpeg' },
  { title: 'Fundamental skills of coaching (NLP)', issuer: 'Psynapse', year: '2018', image: 'assets/coaching.jpg' },
];

export const community: Community[] = [
  { name: 'INSAT Aerobotix', description: 'Robotics club', logo: 'assets/aerobotix.png' },
  { name: 'Junior Entreprise INSAT', description: 'Student consulting association', logo: 'assets/junior.png' },
  { name: 'Aeroday', description: 'Robotics competition at INSAT', logo: 'assets/aeroday.jpg' },
  { name: 'BIAT Foundation for Youth', description: 'Generation Leaders program', logo: 'assets/biat-foundation.png' },
];
