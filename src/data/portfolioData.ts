export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  year?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  visualType: 'order-system' | 'clothes-system';
}

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  bullets?: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const portfolioData = {
  person: {
    name: 'Sam Phearann',
    title: 'Year 3 Information Technology Student',
    location: 'Phnom Penh, Cambodia',
    email: 'samphearann117@gmail.com',
    telegramHandle: '@samphearann',
    telegramUrl: 'https://t.me/samphearann',
    photoUrl: '/assets/aistudio/IMAGE_2026-12-25_11_10_43_9befb906.jpg',
    photoAlt: 'Portrait photo of Sam Phearann wearing a dark navy suit and blue tie',
    cvUrl: '/assets/aistudio/samphearann-CV1_69ccdb80.pdf',
    cvFileName: 'Sam-Phearann-CV.pdf',
    initials: 'SP',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  heroSubtitle:
    'Year 3 Information Technology student at Royal University of Phnom Penh, building skills in programming, networking, and problem-solving.',

  typingPhrases: [
    'Python',
    'C/C++',
    'Java & MySQL',
    'HTML',
    'Networking Fundamentals',
    'Robotics',
  ],

  heroHighlights: [
    { value: 'Year 3', label: 'IT Student' },
    { value: '2', label: 'Team projects' },
    { value: '3', label: 'Certificates' },
  ],

  about:
    'I am a motivated Year 3 IT student looking for opportunities to improve my programming, networking and problem-solving skills and gain practical IT experience. I enjoy learning new technologies and working on team projects.',

  languages: [
    { name: 'Khmer', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ] as LanguageItem[],

  interests: [
    'Coding',
    'Web development',
    'Robotics',
    'Reading tech blogs and books',
  ],

  skills: [
    {
      category: 'Programming',
      items: ['Python', 'C/C++', 'Java'],
    },
    {
      category: 'Web',
      items: ['HTML'],
    },
    {
      category: 'Database',
      items: ['MySQL'],
    },
    {
      category: 'Tools',
      items: ['Visual Studio Code', 'Microsoft Word', 'PowerPoint', 'Excel'],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'order-payment-system',
      title: 'Order and Payment Management System',
      context: 'Academic Team Project',
      year: '2025',
      description: 'Created order and payment management features using Java and MySQL.',
      highlights: ['Team of 5 students'],
      technologies: ['Java', 'MySQL'],
      visualType: 'order-system',
    },
    {
      id: 'automatic-clothes-collection',
      title: 'Automatic Clothes Collection System',
      context: 'Team Project',
      description: 'Built as a team project.',
      highlights: [],
      technologies: [],
      visualType: 'clothes-system',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'computer-lab-assistant',
      title: 'Computer Lab Assistant',
      organization: 'University Computer Center',
      period: '2024–2025',
      bullets: [
        'Assisted students with computer and software issues',
        'Helped maintain lab computer equipment',
        'Supported staff during training sessions',
      ],
    },
  ] as TimelineItem[],

  education: [
    {
      id: 'rupp',
      title: 'Bachelor of Information Technology, Year 3',
      organization: 'Royal University of Phnom Penh',
      period: 'September 2024 – Present',
    },
    {
      id: 'high-school',
      title: 'BacII',
      organization: 'Heng Somrin Preylvea High School',
      period: '2023–2024',
    },
  ] as TimelineItem[],

  certificates: [
    'English Language Course, Level 1-2',
    'Basic Computer Skills (Word, PowerPoint, Excel)',
    'Networking Fundamentals',
  ],
};
