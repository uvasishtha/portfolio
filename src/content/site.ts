export const siteLinks = {
  github: 'https://github.com/uvasishtha',
  linkedIn: 'https://www.linkedin.com/in/urvi-vasishtha',
  email: 'mailto:uvasishtha@ucsd.edu',
  resume: '/resume.pdf'
} as const;

export const navigation = [
  { label: 'About', href: '/about', icon: 'profile', color: 'pink' },
  { label: 'Experience', href: '/experience', icon: 'journal', color: 'yellow' },
  { label: 'Engineering', href: '/engineering', icon: 'toolbox', color: 'green' },
  { label: 'Design', href: '/design', icon: 'sketchbook', color: 'blue' },
  { label: 'Contact', href: '/contact', icon: 'letter', color: 'lavender' },
  { label: 'Résumé', href: '/resume.pdf', icon: 'document', color: 'cream' }
] as const;

export const projects = [
  {
    name: 'GridStream', category: 'DATA ENGINEERING',
    description: 'A local-first CAISO electricity market analytics platform with recoverable ingestion, tested DuckDB/dbt models, evaluated demand forecasts, anomaly detection, and an interactive dashboard.',
    stack: ['Python', 'DuckDB', 'dbt', 'scikit-learn', 'Streamlit', 'Airflow'],
    href: 'https://github.com/uvasishtha/gridstream', accent: 'green'
  },
  {
    name: 'WattWise SD', category: 'ENERGY ANALYTICS · HACKATHON WINNER',
    description: 'A tool for extracting utility bill data, exploring time-of-use consumption, and comparing load-redistribution savings scenarios, with Gemini-powered recommendations.',
    stack: ['Next.js', 'TypeScript', 'Gemini API', 'Vitest'],
    detail: '128 passing tests across 8 test files, per the project README.',
    href: 'https://github.com/uvasishtha/wattwise-sd', accent: 'pink'
  },
  {
    name: 'Heatrace', category: 'ENGINEERING INTELLIGENCE',
    description: 'A CSV-powered AI usage analytics MVP, alongside a separate deployment monitoring demo that illustrates a broader observability vision. The deployment demo uses simulated data.',
    stack: ['Next.js', 'TypeScript', 'Python', 'PostgreSQL'],
    href: 'https://github.com/uvasishtha/heatrace', demo: 'https://heatrace.vercel.app', accent: 'lavender'
  },
  {
    name: 'Advoc8', category: 'HEALTH COMMUNICATION · HACKATHON WINNER',
    description: 'A symptom-tracking prototype that organizes user-entered records into a structured Evidence Brief for medical appointments. It does not diagnose or recommend treatment.',
    stack: ['Next.js', 'JavaScript', 'Supabase'],
    href: 'https://github.com/uvasishtha/advoc8', demo: 'https://advoc8-five.vercel.app', accent: 'blue'
  },
  {
    name: 'Food Delivery Analytics', category: 'STATISTICAL ANALYSIS',
    description: 'A team analysis of two public order datasets using adjusted regression and robust standard errors to study the relationship between order size and delivery time.',
    stack: ['Python', 'Pandas', 'NumPy', 'Statsmodels'],
    href: 'https://github.com/uvasishtha/food-delivery-analytics', accent: 'yellow'
  },
  {
    name: 'TritonBudget', category: 'FULL-STACK PRODUCT',
    description: 'A personal finance platform combining email monitoring, expense processing, relational data, and authenticated user workflows.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Auth.js'],
    href: 'https://github.com/uvasishtha/tritonbudget', accent: 'peach'
  }
] as const;

export const experiences = [
  {
    place: 'nOps', role: 'Engineering', timeframe: 'PREVIOUS',
    description: 'Shipped 20+ production PRs across backend engineering, reusable AWS Terraform infrastructure, CI/CD automation, and Google Cloud Marketplace integrations for a platform supporting approximately $5B in cloud spend.'
  },
  {
    place: 'EDGE · UC San Diego', role: 'Community & teaching', timeframe: 'UC SAN DIEGO',
    description: 'Connected 300+ high school students with 80+ undergraduate mentors, and led a web development and AI prompting workshop for 100+ attendees.'
  },
  {
    place: 'Grace Hopper Celebration', role: 'Scholar', timeframe: '2026',
    description: 'Selected as a Grace Hopper Celebration Scholar.'
  }
] as const;

export const recognitions = ['2× Hackathon Winner', 'AWS Certified Cloud Practitioner', 'Intuit Design for Delight'] as const;

export const designWork = [
  {
    name: 'MudLily Clay Studio', label: 'WEBSITE REDESIGN · TEAM CASE STUDY',
    description: 'A website redesign presentation for MudLily, a clay studio. The deck includes the original team presentation and visual direction.',
    href: 'https://www.figma.com/deck/qZXi5pBrQvunWJEaUOAL8Y', accent: 'pink', preview: 'figma'
  },
  {
    name: 'Advoc8', label: 'PRODUCT DESIGN · HEALTHLINK HACKATHON WINNER',
    description: 'A product concept for making symptom records easier to organize and discuss with a doctor. The live demo uses sample data and is a communication tool, not medical advice.',
    href: 'https://advoc8-five.vercel.app', repo: 'https://github.com/uvasishtha/advoc8', accent: 'blue', preview: 'advoc8'
  }
] as const;
