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
    subtitle: 'Server-side logic, APIs, and enterprise frameworks',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'C#' },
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
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Supabase' },
    ],
  },
  {
    id: 'ai',
    title: 'Programming & AI',
    subtitle: 'AI concepts, data analysis, and notebook workflows',
    items: [
      { name: 'Python' },
      { name: 'Machine Learning' },
      { name: 'Artificial Intelligence' },
      { name: 'Pandas' },
      { name: 'Scikit-learn' },
      { name: 'Jupyter Notebook' },
      { name: 'Google Colab' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'IDEs, design collaboration, and API testing workflows',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'IntelliJ IDEA' },
      { name: 'Figma' },
      { name: 'Postman' },
    ],
  },
];
