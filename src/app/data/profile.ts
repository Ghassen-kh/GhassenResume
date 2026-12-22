/**
 * Everything the site shows. Keep entries short: one line each.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
}

export interface Work {
  title: string;
  line: string;
  tags: string[];
  /** Which animated illustration the card shows. */
  visual: 'chat' | 'grid' | 'chart' | 'form';
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  image: string;
}

export const profile = {
  name: 'Ghassen Khalouaoui',
  title: 'Senior Software Engineer',
  location: 'Tunis, Tunisia',
  photo: 'assets/ghassen.jpg',
  email: 'ghassen.khalouaoui@gmail.com',
  intro: 'Enterprise Angular & Spring Boot applications, design systems, and AI tooling built on MCP.',
  stats: [
    { value: 5, suffix: '+', label: 'Years of experience' },
    { value: 200, suffix: '+', label: 'Users on the CRM I build' },
    { value: 4, suffix: '', label: 'Languages spoken' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ghassen-khalouaoui/' },
    { label: 'GitHub', href: 'https://github.com/Ghassen-kh' },
  ] satisfies Link[],
};

export const stack: string[] = [
  'Angular', 'TypeScript', 'RxJS', 'NgRx', 'Spring Boot', 'Java', 'PostgreSQL', 'Storybook',
  'MCP', 'Claude', 'Docker', 'Azure DevOps', 'Microservices', 'JUnit', 'Jasmine',
];

export const experience: Role[] = [
  {
    company: 'Seit Consulting',
    title: 'Software Engineer · Design Systems & AI Tooling',
    period: '2021 — Present',
    location: 'Tunis',
    points: [
      'Built MCP-based tooling for AI-assisted UI generation',
      'Architected the design system (Storybook + Compodoc)',
      'Delivered a CRM for French insurance brokers, 200+ users',
      'Shipped a Chrome MV3 extension automating insurer extranets',
    ],
  },
  {
    company: 'Cocentris',
    title: 'R&D Intern · 3D Facial Recognition',
    period: '2020 — 2021',
    location: 'Marsa',
    points: ['3D point-cloud processing with a ZED camera', 'Recognition in C++ / OpenCV, rendering in OpenGL'],
  },
];

export const work: Work[] = [
  { title: 'MCP × Design System', line: 'AI generates UI that follows the design system.', tags: ['MCP', 'Claude', 'Angular'], visual: 'chat' },
  { title: 'Design System', line: 'One component library shared across enterprise modules.', tags: ['Angular', 'Storybook'], visual: 'grid' },
  { title: 'Insurance Broker CRM', line: 'Contracts, claims and surveys for brokers in France.', tags: ['Angular', 'Spring Boot'], visual: 'chart' },
  { title: 'Extranet Auto-Fill', line: 'Fills insurer extranet forms from CRM data.', tags: ['Chrome MV3', 'TypeScript'], visual: 'form' },
];

export const skills: SkillGroup[] = [
  { name: 'Frontend', items: ['Angular 11–20', 'TypeScript', 'RxJS', 'NgRx', 'Angular Material', 'Storybook', 'SCSS'] },
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST', 'Microservices', 'PostgreSQL'] },
  { name: 'AI Engineering', items: ['MCP', 'Claude', 'AI-assisted development', 'Prompt engineering'] },
  { name: 'Tooling & Testing', items: ['Git', 'Azure DevOps', 'CI/CD', 'Docker', 'JUnit', 'Jasmine', 'Karma'] },
];

export const education = {
  degree: 'Engineering Diploma',
  school: 'INSAT · National Institute of Applied Science and Technology',
  period: '2015 — 2020',
};

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'French', level: 'Professional' },
  { name: 'German', level: 'Beginner' },
];

export const certificates: Certificate[] = [
  { title: 'Upper-Intermediate English', issuer: 'British Council', year: '2017', image: 'assets/upper_intermediate_3.jpg' },
  { title: 'NLP Practitioner', issuer: 'Psynapse', year: '2019', image: 'assets/praticien.jpg' },
  { title: 'Agile Scrum', issuer: 'Advancia Training', year: '2020', image: 'assets/agile.jpeg' },
  { title: 'Docker Essentials', issuer: 'Coursera', year: '2021', image: 'assets/docker.png' },
  { title: 'Computer Vision with OpenCV', issuer: 'Coursera', year: '2020', image: 'assets/opencv.png' },
  { title: 'HTML, CSS & JavaScript', issuer: 'Coursera', year: '2020', image: 'assets/web.png' },
  { title: 'Modern C++ Multithreading', issuer: 'Udemy', year: '2022', image: 'assets/c++.jpg' },
  { title: 'Generation Leaders Program', issuer: 'BIAT Foundation', year: '2015–2020', image: 'assets/leaders.jpeg' },
];
