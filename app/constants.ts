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
    title: 'E-Commerce Dashboard',
    description: 'A robust admin dashboard built for managing inventory, analytics, and customer orders with real-time updates and interactive charts.',
    image: 'https://picsum.photos/seed/dashboard/200/120',
    link: '#',
    tags: ['Next.js', 'Tailwind', 'Recharts'],
  },
  {
    id: '2',
    title: 'Financial Portfolio Tracker',
    description: 'Web application that helps users track their investments across various platforms with dark mode support and custom data visualization.',
    image: 'https://picsum.photos/seed/finance/200/120',
    link: '#',
    tags: ['React', 'TypeScript', 'Sass'],
  },
  {
    id: '3',
    title: 'Social Media Analytics',
    description: 'Real-time analytics platform for social media managers to track engagement and reach across multiple platforms.',
    image: 'https://picsum.photos/seed/social/200/120',
    link: '#',
    tags: ['React', 'D3.js', 'Node.js'],
  },
  {
    id: '4',
    title: 'Task Management System',
    description: 'A collaborative project management tool with kanban boards, task assignments, and progress tracking.',
    image: 'https://picsum.photos/seed/tasks/200/120',
    link: '#',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
  }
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
