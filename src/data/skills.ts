export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'ai'
  | 'tools';

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, state management, and responsive styling',
    items: [
      { name: 'React.js' },
      { name: 'Vite' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic, API design, and access control',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' },
      { name: 'JWT Authentication' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational, document, and managed data platforms',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Supabase' },
    ],
  },
  {
    id: 'ai',
    title: 'Programming & AI',
    subtitle: 'Core AI study, modeling concepts, and Python tooling',
    items: [
      { name: 'Python' },
      { name: 'Machine Learning' },
      { name: 'Artificial Intelligence' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, containerization, and API workflows',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'VS Code' },
      { name: 'Postman' },
    ],
  },
];
