export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  monogram: string;
  title: string;
  heroSummary: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
  }[];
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
  name: 'Lahiru Chandipa Senadeera',
  shortName: 'Lahiru Chandipa',
  monogram: 'LC',
  title: 'Full-Stack Software Engineer | AI & ML Engineer',
  heroSummary:
    'Building scalable full-stack web applications and intelligent AI/ML systems with clean, modern software architecture.',
  aboutParagraphs: [
    'I am a Full-Stack Software Engineer and AI/ML Engineer focused on designing reliable software and intelligent applications. Working across React, TypeScript, Node.js, Java, Spring Boot, Python, and SQL/NoSQL databases lets me connect clean user interfaces with scalable backend systems.',
    'My goal is to build practical, high-quality applications that solve real problems while continuously deepening my expertise in Artificial Intelligence, Machine Learning, and software architecture.',
  ],
  aboutHighlights: [
    {
      label: 'Current Focus',
      value: 'Full-Stack Engineering & AI/ML Systems',
    },
    {
      label: 'Core Stack',
      value: 'React, TypeScript, Node.js, Java, Python & SQL',
    },
    {
      label: 'Approach',
      value: 'Practical systems & continuous learning',
    },
  ],
  profileImage: {
    src: '/images/profile.jpg',
    alt: 'Lahiru Chandipa Senadeera',
  },
  cv: {
    url: '/cv/Lahiru-Chandipa-Senadeera-CV.pdf',
    fileName: 'Lahiru-Chandipa-Senadeera-CV.pdf',
  },
  contact: {
    email: 'chandipalahiru07@gmail.com',
    availabilityNote:
      'Open to software engineering roles, AI/ML projects, and technical collaborations.',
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
