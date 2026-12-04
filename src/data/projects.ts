export type ProjectCategory =
  | 'All'
  | 'Web Platforms'
  | 'Data & Dashboards'
  | 'Systems & Architecture';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  techStack: string[];
  image: string;
  imageAlt: string;
  // Paste the GitHub repository URL for each project below.
  // Clicking "View Project" redirects directly to githubUrl.
  githubUrl: string | null;
  liveUrl: string | null;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Web Platforms',
  'Data & Dashboards',
  'Systems & Architecture',
];

export const projects: ProjectItem[] = [
  {
    id: 'boq-planner',
    title: 'BOQ Planner',
    category: 'Web Platforms',
    shortDescription:
      'A web-based Bill of Quantities planning platform designed to support construction estimation and project costing.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: '/images/project-boq-planner.svg',
    imageAlt: 'BOQ Planner application preview',
    // PUT BOQ PLANNER GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/boq-planner')
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'pricewise-sl',
    title: 'PriceWise SL',
    category: 'Web Platforms',
    shortDescription:
      'A Sri Lankan product price comparison platform designed to help users compare prices across different retailers.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Express.js', 'MongoDB'],
    image: '/images/project-pricewise-sl.svg',
    imageAlt: 'PriceWise SL price comparison preview',
    // PUT PRICEWISE SL GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/pricewise-sl')
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'f1-live-dashboard',
    title: 'F1 Live Dashboard',
    category: 'Data & Dashboards',
    shortDescription:
      'A Formula 1 dashboard focused on live race information, driver statistics, timing and historical data.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Python'],
    image: '/images/project-f1-dashboard.svg',
    imageAlt: 'F1 Live Dashboard telemetry preview',
    // PUT F1 LIVE DASHBOARD GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/f1-live-dashboard')
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'foodsave',
    title: 'FoodSave',
    category: 'Web Platforms',
    shortDescription:
      'A surplus food listing platform designed to connect food providers with people who can benefit from available surplus food.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'Supabase', 'JWT Authentication'],
    image: '/images/project-foodsave.svg',
    imageAlt: 'FoodSave surplus food platform preview',
    // PUT FOODSAVE GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/foodsave')
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'remotedeck',
    title: 'RemoteDeck',
    category: 'Systems & Architecture',
    shortDescription:
      'A remote computer control platform with a modern application architecture.',
    techStack: ['TypeScript', 'React.js', 'Node.js', 'Python', 'REST APIs'],
    image: '/images/project-remotedeck.svg',
    imageAlt: 'RemoteDeck architecture preview',
    // PUT REMOTEDECK GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/remotedeck')
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'smart-healthcare-appointment',
    title: 'Smart Healthcare Appointment System',
    category: 'Systems & Architecture',
    shortDescription:
      'A healthcare appointment and medical assistance platform.',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT Authentication'],
    image: '/images/project-healthcare.svg',
    imageAlt: 'Smart Healthcare Appointment System preview',
    // PUT SMART HEALTHCARE APPOINTMENT SYSTEM GITHUB LINK HERE (e.g. 'https://github.com/Lahiru-Chandipa/smart-healthcare')
    githubUrl: null,
    liveUrl: null,
  },
];
