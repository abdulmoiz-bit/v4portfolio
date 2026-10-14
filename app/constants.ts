export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Foxxy Booking',
    description: 'A robust admin dashboard built for managing inventory, analytics, and customer orders with real-time updates and interactive charts.',
    image: 'https://picsum.photos/seed/dashboard/200/120',
    link: '#',
    tags: ['Next.js', 'Tailwind', 'Recharts', 'React', 'TypeScript', 'Sass'],
  },
  {
    id: '2',
    title: 'Foxxy Booking Internal App',
    description: 'Web application that helps users track their investments across various platforms with dark mode support and custom data visualization.',
    image: 'https://picsum.photos/seed/finance/200/120',
    link: '#',
    tags: ['React', 'TypeScript', 'Sass','React', 'TypeScript', 'Sass'],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    period: '2022 — PRESENT',
    role: 'Junior Front End Engineer',
    company: 'TechNova Solutions',
    description: 'Lead developer for the frontend team responsible for building and maintaining client-facing dashboard components. Collaborated with designers to implement pixel-perfect responsive layouts.',
    tags: ['JavaScript', 'React', 'UI/UX Design'],
  },
  {
    id: '2',
    period: '2021 — 2022',
    role: 'Web Development Intern',
    company: 'Digital Flow Agency',
    description: 'Assisted in the development of modular landing pages using HTML, CSS, and jQuery. Optimized existing code for performance and cross-browser compatibility.',
    tags: ['HTML', 'CSS', 'Sass'],
  }
];

export const SKILLS = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Sass / SCSS', 'Redux', 'Framer Motion', 'Git', 'Responsive Design'
];
