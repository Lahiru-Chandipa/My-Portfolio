export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  focus?: string;
  period: string;
  level: 'Degree' | 'Higher National Diploma' | 'Diploma' | 'Secondary';
}

export const educationHistory: EducationItem[] = [
  {
    id: 'sliit-ai',
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    program: 'Artificial Intelligence Specialization',
    period: '2024 – Present',
    level: 'Degree',
  },
  {
    id: 'cinec-hndse',
    institution: 'CINEC Campus',
    program: 'Higher National Diploma in Software Engineering',
    period: '2021 – 2023',
    level: 'Higher National Diploma',
  },
  {
    id: 'gce-al',
    institution: 'Sri Dharmaloka College, Kelaniya',
    program: 'G.C.E. Advanced Level — Mathematics Stream',
    period: '2022',
    level: 'Secondary',
  },
  {
    id: 'esoft-dit',
    institution: 'ESOFT Metro Campus',
    program: 'Diploma in Information Technology',
    period: '2020 – 2021',
    level: 'Diploma',
  },
  {
    id: 'esoft-die',
    institution: 'ESOFT Metro Campus',
    program: 'Diploma in English',
    period: '2020 – 2021',
    level: 'Diploma',
  },
  {
    id: 'gce-ol',
    institution: 'Sri Dharmaloka College, Kelaniya',
    program: 'G.C.E. Ordinary Level',
    period: '2019',
    level: 'Secondary',
  },
];
