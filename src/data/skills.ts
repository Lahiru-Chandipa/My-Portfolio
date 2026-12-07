export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'ai'
  | 'tools';

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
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
