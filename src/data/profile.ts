export const profile = {
  displayName: 'Ky Nguyen',
  fullName: 'Nguyen Du My Ky',
  role: 'Data Analyst-oriented professional',
  location: 'Vietnam',
  email: 'nguyendumyky1410@gmail.com',
  linkedin: 'https://www.linkedin.com/in/myky14',
  github: 'https://github.com/myky14',
  resumePath: null as string | null,
  summary:
    'Data Analyst focused on turning complex data into meaningful insights, better decisions, and practical solutions.',
  about: [
    'I’m a data-oriented professional in Vietnam with a background in Information Systems and a curious, structured approach to business and operational questions. I enjoy turning complex, imperfect data into useful insights that support better decisions.',
    'My experience spans BI reporting, dashboard development, data validation, and workflow automation. I’m interested in combining business understanding with technical problem-solving to make reporting more reliable and processes more useful.',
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
