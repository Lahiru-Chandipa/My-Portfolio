export type ExperienceCategory =
  | 'Work Experience'
  | 'Academic Achievements'
  | 'Certifications'
  | 'Technical Competitions'
  | 'Professional Accomplishments';

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period?: string;
  location?: string;
  description?: string;
  highlights?: string[];
  credentialUrl?: string;
}

/**
 * Add verified experience, certifications, academic achievements,
 * competition entries, or accomplishments below.
 * Empty or incomplete entries are automatically hidden in the UI.
 */
export const experienceEntries: ExperienceEntry[] = [
  // Example entry structure (uncomment and fill with real details when ready):
  // {
  //   id: 'example-internship',
  //   category: 'Work Experience',
  //   title: 'Software Engineering Intern',
  //   organization: 'Company Name',
  //   period: 'Month Year – Month Year',
  //   location: 'Colombo, Sri Lanka',
  //   description: 'Brief summary of responsibilities and technologies used.',
  //   highlights: ['Key contribution or deliverable'],
  // },
];

export const experienceCategories: ExperienceCategory[] = [
  'Work Experience',
  'Academic Achievements',
  'Certifications',
  'Technical Competitions',
  'Professional Accomplishments',
];
