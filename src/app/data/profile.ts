/**
 * Everything the site shows. Keep entries short: the design relies on motion, not paragraphs.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  points: string[];
}

export interface Work {
  title: string;
  line: string;
  tags: string[];
  /** Which animated illustration the card shows. */
  visual: 'chat' | 'grid' | 'chart' | 'form';
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  image: string;
}

export const profile = {
  first: 'Ghassen',
  last: 'Khalouaoui',
  title: 'Senior Software Engineer',
  location: 'Tunis, Tunisia',
  photo: 'assets/ghassen.jpg',
  email: 'ghassen.khalouaoui@gmail.com',
  /** Cycles in the hero: "I build …" */
  builds: ['Angular apps', 'Spring Boot APIs', 'design systems', 'MCP tools for AI'],
  stats: [
    { value: 5, suffix: '+', label: 'years' },
    { value: 200, suffix: '+', label: 'CRM users' },
    { value: 4, suffix: '', label: 'languages' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ghassen-khalouaoui/' },
    { label: 'GitHub', href: 'https://github.com/Ghassen-kh' },
  ] satisfies Link[],
};

export const stack: string[] = [
  'Angular', 'TypeScript', 'RxJS', 'NgRx', 'Spring Boot', 'Java', 'PostgreSQL', 'Storybook',
  'MCP', 'Claude', 'Docker', 'Azure DevOps', 'Microservices', 'JUnit', 'Jasmine', 'SCSS',
];

export const experience: Role[] = [
  {
    company: 'Seit Consulting',
    title: 'Software Engineer · Design Systems & AI Tooling',
    period: '2021 — now',
    points: [
      'MCP tooling for AI-assisted UI generation',
      'Design system (Storybook + Compodoc) across modules',
      'CRM for French insurance brokers · 200+ users',
      'Chrome MV3 auto-fill extension',
    ],
  },
  {
    company: 'Cocentris',
    title: 'R&D Intern · 3D facial recognition',
    period: '2020 — 2021',
    points: ['3D point clouds (ZED camera)', 'Recognition in C++ / OpenCV', 'OpenGL visualization'],
  },
  {
    company: 'INSAT',
    title: 'Engineering diploma',
    period: '2015 — 2020',
    points: ['Instrumentation & intelligent systems'],
  },
];

export const work: Work[] = [
  { title: 'MCP × Design System', line: 'AI generates UI that already follows the system.', tags: ['MCP', 'Claude'], visual: 'chat' },
  { title: 'ASSUR3D UI Kit', line: 'One component library, many enterprise modules.', tags: ['Angular', 'Storybook'], visual: 'grid' },
  { title: 'Broker CRM', line: 'Contracts, claims and surveys for French brokers.', tags: ['Angular', 'Spring Boot'], visual: 'chart' },
  { title: 'Extranet Auto-Fill', line: 'Fills any insurer’s extranet forms from CRM data.', tags: ['Chrome MV3'], visual: 'form' },
];

export const languages = ['Arabic', 'English', 'French', 'German'];

export const certificates: Certificate[] = [
  { title: 'Upper-Intermediate English', issuer: 'British Council', year: '2017', image: 'assets/upper_intermediate_3.jpg' },
  { title: 'NLP Practitioner', issuer: 'Psynapse', year: '2019', image: 'assets/praticien.jpg' },
  { title: 'Agile Scrum', issuer: 'Advancia', year: '2020', image: 'assets/agile.jpeg' },
  { title: 'Docker Essentials', issuer: 'Coursera', year: '2021', image: 'assets/docker.png' },
  { title: 'Computer Vision · OpenCV', issuer: 'Coursera', year: '2020', image: 'assets/opencv.png' },
  { title: 'HTML, CSS & JavaScript', issuer: 'Coursera', year: '2020', image: 'assets/web.png' },
  { title: 'Modern C++ Multithreading', issuer: 'Udemy', year: '2022', image: 'assets/c++.jpg' },
  { title: 'Generation Leaders', issuer: 'BIAT Foundation', year: '2015–20', image: 'assets/leaders.jpeg' },
  { title: 'Level 8 English', issuer: 'Amideast', year: '2018', image: 'assets/amideast.jpeg' },
  { title: 'Coaching Skills (NLP)', issuer: 'Psynapse', year: '2018', image: 'assets/coaching.jpg' },
];
