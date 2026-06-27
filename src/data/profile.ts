export const profile = {
  displayName: 'Ky Nguyen',
  fullName: 'Nguyen Du My Ky',
  role: 'Data Analyst',
  location: 'Vietnam',
  email: 'nguyendumyky1410@gmail.com',
  linkedin: 'https://www.linkedin.com/in/myky14',
  github: 'https://github.com/myky14',
  resumePath: null as string | null,
  summary:
    'I turn complex, untidy data into clear decisions through thoughtful analysis, practical dashboards, and concise storytelling.',
  about: [
    'I’m a data analyst based in Vietnam with a curious, structured approach to business questions. I enjoy finding the useful signal in imperfect datasets and making it understandable to the people who need it.',
    'My work spans data cleaning, exploratory analysis, visualization, and reporting. I care about reliable methods, calm interfaces, and recommendations that teams can actually act on.',
  ],
  tools: ['SQL', 'Python', 'Power BI', 'Excel', 'Tableau', 'Pandas'],
} as const;

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;
