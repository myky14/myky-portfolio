export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  outcome: string;
  tags: string[];
  theme: 'mint' | 'blue' | 'amber';
  visual: 'retail' | 'operations' | 'retention';
};

export const projects: Project[] = [
  {
    number: '01',
    title: 'Retail Performance Lens',
    category: 'Sales intelligence',
    description:
      'A decision-focused dashboard that turns multi-store transaction data into a clear view of revenue, margin, and product performance.',
    outcome: 'Identified high-volume, low-margin categories and seasonal opportunities for a more profitable product mix.',
    tags: ['Power BI', 'SQL', 'DAX'],
    theme: 'mint',
    visual: 'retail',
  },
  {
    number: '02',
    title: 'Delivery Operations Study',
    category: 'Operational analytics',
    description:
      'An exploratory analysis of delivery times, order patterns, and regional bottlenecks designed to help operations teams prioritize improvements.',
    outcome: 'Surfaced the routes and time windows most associated with delays, creating a practical basis for staffing decisions.',
    tags: ['Python', 'Pandas', 'Tableau'],
    theme: 'blue',
    visual: 'operations',
  },
  {
    number: '03',
    title: 'Customer Retention Signals',
    category: 'Customer analytics',
    description:
      'A cohort-based investigation into repeat behavior, customer value, and early churn indicators across an e-commerce dataset.',
    outcome: 'Translated behavior patterns into testable retention segments and a focused set of lifecycle recommendations.',
    tags: ['SQL', 'Excel', 'Python'],
    theme: 'amber',
    visual: 'retention',
  },
];
