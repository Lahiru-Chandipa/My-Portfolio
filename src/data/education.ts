export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  focus?: string;
  period?: string;
  level: 'Undergraduate' | 'Higher National Diploma' | 'Diploma' | 'Secondary';
}

export const educationHistory: EducationItem[] = [
  {
    id: 'sliit-ai',
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    program: 'Undergraduate Studies',
    focus: 'Artificial Intelligence Specialization',
    level: 'Undergraduate',
  },
  {
    id: 'cinec-hndse',
    institution: 'CINEC Campus',
    program: 'Higher National Diploma in Software Engineering',
    level: 'Higher National Diploma',
  },
  {
    id: 'esoft-dit',
    institution: 'ESOFT Metro Campus',
    program: 'Diploma in Information Technology',
    level: 'Diploma',
  },
  {
    id: 'esoft-die',
    institution: 'ESOFT Metro Campus',
    program: 'Diploma in English',
    level: 'Diploma',
  },
  {
    id: 'gce-al',
    institution: 'G.C.E. Advanced Level',
    program: 'Mathematics Stream',
    level: 'Secondary',
  },
  {
    id: 'gce-ol',
    institution: 'Sri Dharmaloka College, Kelaniya',
    program: 'G.C.E. Ordinary Level',
    level: 'Secondary',
  },
];
