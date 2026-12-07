export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  url: string;
}

export type AboutPillarId = 'fullstack' | 'backend' | 'ai' | 'tooling';

export interface AboutPillar {
  id: AboutPillarId;
  title: string;
  subtitle: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  title: string;
  heroSummary: string;
  aboutParagraphs: string[];
  aboutPillars: AboutPillar[];
  profileImage: {
    src: string;
    alt: string;
  };
  cv: {
    url: string;
    fileName: string;
  };
  contact: {
    email: string;
    availabilityNote: string;
    formActionUrl: string;
  };
  socials: SocialLink[];
}

export const personalInfo: PersonalInfo = {
  name: 'Lahiru Chandipa',
  shortName: 'Lahiru Chandipa',
  title: 'Full-Stack Developer | AI & ML Engineer',
  heroSummary:
    'Building scalable full-stack web applications and intelligent AI/ML systems with clean, modern architecture.',
  aboutParagraphs: [
    'I am a Full-Stack Developer and AI/ML Engineer focused on building reliable web applications and intelligent solutions. Working across React, TypeScript, Node.js, Java, Spring Boot, Python, and SQL/NoSQL databases lets me connect responsive user interfaces with scalable backend systems.',
    'My goal is to create practical, high-quality applications that solve real problems while continuously deepening my expertise in Artificial Intelligence, Machine Learning, and modern software architecture.',
  ],
  aboutPillars: [
    { id: 'fullstack', title: 'Full-Stack', subtitle: 'React, TypeScript & Vite' },
    { id: 'backend', title: 'Backend', subtitle: 'Node.js, Spring Boot & C#' },
    { id: 'ai', title: 'AI & ML', subtitle: 'Python, Pandas & Scikit-learn' },
    { id: 'tooling', title: 'UI & Tooling', subtitle: 'Tailwind CSS, Figma & Git' },
  ],
  profileImage: {
    src: '/images/profile.jpg',
    alt: 'Lahiru Chandipa',
  },
  cv: {
    url: '/cv/Lahiru-Chandipa-Senadeera-CV.pdf',
    fileName: 'Lahiru-Chandipa-CV.pdf',
  },
  contact: {
    email: 'chandipalahiru07@gmail.com',
    availabilityNote:
      'Open to full-stack development, AI/ML engineering, and technical collaborations.',
    formActionUrl: '',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Lahiru-Chandipa',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/lahiru-chandipa-7b4173405/',
    },
  ],
};
