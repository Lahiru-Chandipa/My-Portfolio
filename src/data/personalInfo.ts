export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  url: string;
  placeholderText: string;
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
    isPlaceholder: boolean;
  };
  cv: {
    url: string;
    fileName: string;
  };
  contact: {
    email: string;
    isEmailPlaceholder: boolean;
    availabilityNote: string;
    formActionUrl: string;
  };
  socials: SocialLink[];
}

export const personalInfo: PersonalInfo = {
  name: 'Lahiru Chandipa Senadeera',
  shortName: 'Lahiru Chandipa',
  monogram: 'LC',
  title: 'AI Undergraduate | Full-Stack Developer',
  heroSummary:
    'Building practical, well-architected web applications while specializing in Artificial Intelligence and modern full-stack software engineering.',
  aboutParagraphs: [
    'I am an Artificial Intelligence undergraduate with a strong focus on software engineering and full-stack web development. My academic path at SLIIT and prior engineering studies have given me a structured foundation in how intelligent systems and production software come together.',
    'On the engineering side, I enjoy working across the stack with React, TypeScript, Node.js, Express, and relational and document databases such as PostgreSQL, MongoDB, and Supabase. I care deeply about clean component architecture, maintainable APIs, and responsive user interfaces.',
    'My primary focus is building practical, scalable applications that solve real problems—from estimation and price-comparison tools to real-time dashboards and community platforms—while continuously learning and refining my craft in both AI and software engineering.',
  ],
  aboutHighlights: [
    {
      label: 'Current Focus',
      value: 'Artificial Intelligence & Full-Stack Engineering',
    },
    {
      label: 'Core Stack',
      value: 'React, TypeScript, Node.js, Python & SQL/NoSQL',
    },
    {
      label: 'Approach',
      value: 'Clean architecture, usability & continuous learning',
    },
  ],
  profileImage: {
    src: '/images/profile-placeholder.svg',
    alt: 'Profile image placeholder for Lahiru Chandipa Senadeera',
    isPlaceholder: true,
  },
  cv: {
    url: '/cv/Lahiru-Chandipa-Senadeera-CV.pdf',
    fileName: 'Lahiru-Chandipa-Senadeera-CV.pdf',
  },
  contact: {
    // Replace with your real email address when ready
    email: 'lahiru.chandipa@example.com',
    isEmailPlaceholder: true,
    availabilityNote:
      'Open to software engineering internships, AI-focused projects, and technical collaborations.',
    // Optional: Add a third-party form endpoint (e.g., Formspree / Web3Forms) to enable direct form submission
    formActionUrl: '',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      // Replace with your GitHub profile URL, e.g. 'https://github.com/your-username'
      url: '',
      placeholderText: 'github.com/your-username',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      // Replace with your LinkedIn profile URL, e.g. 'https://linkedin.com/in/your-handle'
      url: '',
      placeholderText: 'linkedin.com/in/your-profile',
    },
  ],
};
