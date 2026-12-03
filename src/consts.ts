export const SITE_TITLE = 'Daniel Chaviano · Backend Engineer';
export const SITE_DESCRIPTION =
  'Backend engineer focused on APIs, payments and authentication for production products. PHP, Java, Python.';

export const PROFILE = {
  name: 'Daniel Chaviano Pérez',
  role: 'Backend Engineer',
  location: 'Santa Clara, Cuba · Remote',
  summary:
    'I build APIs, payment flows and authentication for products in production. I work mainly with PHP and Java, and help with the frontend when the project needs it.',
  email: 'chavianodaniel99@gmail.com',
  github: 'https://github.com/CD4ny',
};

export type Engagement = {
  name: string;
  url?: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Job = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
  engagements?: Engagement[];
};

export const EXPERIENCE: Job[] = [
  {
    role: 'Backend Engineer',
    company: 'Chakrasoft Solutions',
    companyUrl: 'https://chakrasoft.com/',
    period: '2025 – Present',
    location: 'Spain · Remote',
    engagements: [
      {
        name: 'Eden Books (Serbia)',
        url: 'https://edenbooks.rs/',
        period: 'Jul 2025 – Present',
        summary: 'Backend for a digital reading platform with a store and subscriptions.',
        highlights: [
          'One-time-code login straight into checkout.',
          'Payments and renewals with tokenized cards via WSPay.',
          'Diagnosed and recovered from a large-scale renewal failure.',
          'End-to-end test suite, in progress.',
        ],
        stack: ['PHP', 'Yii2', 'MySQL', 'WSPay', 'reCAPTCHA'],
      },
      {
        name: 'Alessandro Tata',
        url: 'https://adrianrdz.netlify.app/projects/alessandrotata/',
        period: '2025',
        summary: 'Personal brand website with an admin panel and a digital book reader.',
        highlights: ['API routes in Astro.', 'Contact form with Resend and reCAPTCHA.'],
        stack: ['Astro', 'TypeScript', 'Firebase', 'Resend'],
      },
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'Fyself',
    period: 'Jan 2023 – Jul 2023',
    summary: 'Maintenance of reactive backend services.',
    highlights: ['Production bug fixing.', 'Database query optimization.'],
    stack: ['Java', 'Spring Boot', 'WebFlux'],
  },
];

export const PROJECTS = [
  {
    name: 'microapi',
    url: 'https://github.com/CD4ny/microapi',
    description: 'API with user authentication.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'ytpl',
    description: 'Resumable YouTube playlist downloads as MP4 or MP3.',
    stack: ['Python', 'yt-dlp'],
  },
  {
    name: 'Phonecam Lab',
    description: 'Browser-based video studio that uses a phone as the camera.',
    stack: ['Python', 'JavaScript'],
  },
  {
    name: 'GGJ_REG',
    url: 'https://github.com/CD4ny/GGJ_REG',
    description: 'Registration module for the Global Game Jam.',
    stack: ['JavaScript'],
  },
];

export const SKILLS: [string, string[]][] = [
  ['Backend', ['PHP (Yii2)', 'Java (Spring Boot, WebFlux)', 'Python', 'NestJS']],
  ['Frontend', ['React', 'TypeScript', 'Astro']],
  ['Data', ['MySQL', 'PostgreSQL', 'Firestore']],
  ['Tooling', ['Git', 'Docker', 'Linux']],
  ['Method', ['Spec-driven development (OpenSpec)']],
];

export const EDUCATION = [
  'Informatics Engineering studies, University of Informatics Sciences (UCI), Cuba · 2018 – 2024',
  'Spanish (native) · English A2–B1 (certified)',
];
