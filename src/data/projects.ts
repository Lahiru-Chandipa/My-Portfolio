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
  overview: string;
  techStack: string[];
  image: string;
  imageAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
  stageNote: string;
  architectureFocus: string[];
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
    overview:
      'BOQ Planner structures material schedules, quantity breakdowns, and cost estimation workflows into a single browser-based interface so project teams can organize items and review costing figures clearly.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: '/images/project-boq-planner.svg',
    imageAlt: 'BOQ Planner application preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'Structured item categorization and quantity breakdown tables',
      'Modular frontend components for estimation workflows',
      'Relational data modeling for project cost records',
    ],
  },
  {
    id: 'pricewise-sl',
    title: 'PriceWise SL',
    category: 'Web Platforms',
    shortDescription:
      'A Sri Lankan product price comparison platform designed to help users compare prices across different retailers.',
    overview:
      'PriceWise SL brings together product listings across Sri Lankan retailers so shoppers can evaluate price differences side by side and discover better options without checking stores individually.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Express.js', 'MongoDB'],
    image: '/images/project-pricewise-sl.svg',
    imageAlt: 'PriceWise SL price comparison preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'Searchable catalog with retailer-by-retailer price comparison',
      'Clean REST API structure for product and vendor records',
      'Responsive comparison views for mobile and desktop browsing',
    ],
  },
  {
    id: 'f1-live-dashboard',
    title: 'F1 Live Dashboard',
    category: 'Data & Dashboards',
    shortDescription:
      'A Formula 1 dashboard focused on live race information, driver statistics, timing and historical data.',
    overview:
      'F1 Live Dashboard presents race telemetry, timing tables, driver standings, and historical season comparisons in an information-dense interface optimized for quick scanning.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Python'],
    image: '/images/project-f1-dashboard.svg',
    imageAlt: 'F1 Live Dashboard telemetry preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'High-contrast timing grid and driver comparison layout',
      'Structured views for live sessions and historical race data',
      'Modular data panels designed for clear visual hierarchy',
    ],
  },
  {
    id: 'foodsave',
    title: 'FoodSave',
    category: 'Web Platforms',
    shortDescription:
      'A surplus food listing platform designed to connect food providers with people who can benefit from available surplus food.',
    overview:
      'FoodSave enables restaurants, bakeries, and food providers to list available surplus items while giving recipients a straightforward way to browse and coordinate collection.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'Supabase', 'JWT Authentication'],
    image: '/images/project-foodsave.svg',
    imageAlt: 'FoodSave surplus food platform preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'Role-oriented workflows for food providers and recipients',
      'Authenticated listing management with clear availability details',
      'Accessible mobile-first browsing experience',
    ],
  },
  {
    id: 'remotedeck',
    title: 'RemoteDeck',
    category: 'Systems & Architecture',
    shortDescription:
      'A remote computer control platform with a modern application architecture.',
    overview:
      'RemoteDeck explores low-latency command dispatch and remote desktop control workflows built around a clean, decoupled client-server architecture.',
    techStack: ['TypeScript', 'React.js', 'Node.js', 'Python', 'Docker'],
    image: '/images/project-remotedeck.svg',
    imageAlt: 'RemoteDeck architecture preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'Clean separation between control interface and host agent',
      'Structured session handling and command routing',
      'Container-ready environment configuration',
    ],
  },
  {
    id: 'smart-healthcare-appointment',
    title: 'Smart Healthcare Appointment System',
    category: 'Systems & Architecture',
    shortDescription:
      'A healthcare appointment and medical assistance platform.',
    overview:
      'Smart Healthcare Appointment System streamlines patient scheduling, doctor availability lookups, and medical assistance workflows in an approachable web application.',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT Authentication'],
    image: '/images/project-healthcare.svg',
    imageAlt: 'Smart Healthcare Appointment System preview placeholder',
    githubUrl: null,
    liveUrl: null,
    stageNote: 'Repository and live links can be added in src/data/projects.ts',
    architectureFocus: [
      'Appointment scheduling flow with role-based access control',
      'Structured patient and practitioner scheduling records',
      'Clear status feedback and accessible form interactions',
    ],
  },
];
