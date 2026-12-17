export const profile = {
  displayName: 'Ky Nguyen', fullName: 'Nguyen Du My Ky', role: 'Data Analyst-oriented professional', location: 'Vietnam',
  email: 'nguyendumyky1410@gmail.com', linkedin: 'https://www.linkedin.com/in/myky14', github: 'https://github.com/myky14',
  resumePath: '/resume.pdf',
  summary: 'Data Analyst focused on turning complex data into meaningful insights, better decisions, and practical solutions.',
  about: [
    'I’m a data-oriented professional in Vietnam with a background in Information Systems and a curious, structured approach to business and operational questions. I enjoy turning complex, imperfect data into useful insights that support better decisions.',
    'My experience spans BI reporting, dashboard development, data validation, and workflow automation. I’m interested in combining business understanding with technical problem-solving to make reporting more reliable and processes more useful.',
  ],
  tools: ['SQL', 'Python', 'Power BI', 'Excel', 'Tableau', 'Pandas'],
} as const;

export const experience = [
    { period: 'Present', role: 'Service Quality Analyst', organization: 'DHL Express Vietnam', description: 'Independently built and maintain the daily Outbound Volume Dashboard and its reporting and distribution; developed Version 1 of the VN Training Power BI report through handover, improved the VNPOST Volume report, and support KPI reporting and operational data validation.' },
  { period: 'Jun 2025 — Present', role: 'Accounting Assistant', organization: 'Canadian Film & TV Production Accounting (Remote)', description: 'Prepare and reconcile accounting ledgers, support financial reporting, process vendor information, assist with film production cost allocation, and build Python ledger automation with Pandas and AI-assisted workflows.' },
] as const;
