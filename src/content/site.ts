export const siteLinks = {
  github: 'https://github.com/uvasishtha',
  linkedIn: 'https://www.linkedin.com/in/urvi-vasishtha',
  email: 'mailto:uvasishtha@ucsd.edu',
  resume: '/resume.pdf'
} as const;

export const navigation = [
  { label: 'About', href: '/about', icon: 'profile', color: 'pink', detail: 'A UX-first path into technology.' },
  { label: 'Experience', href: '/experience', icon: 'journal', color: 'yellow', detail: 'Work, people, and practice.' },
  { label: 'Engineering', href: '/engineering', icon: 'toolbox', color: 'green', detail: 'Projects and systems I have built.' },
  { label: 'Design', href: '/design', icon: 'sketchbook', color: 'blue', detail: 'Interfaces and product thinking.' },
  { label: 'Contact', href: '/contact', icon: 'letter', color: 'lavender', detail: 'Say hello; I would love to hear from you.' },
  { label: 'Résumé', href: '/resume.pdf', icon: 'document', color: 'cream', detail: 'Open my résumé as a PDF.' }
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
    href: 'https://github.com/uvasishtha/wattwise-sd', demo: 'https://wattwise-sandiego.vercel.app', accent: 'pink'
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
    href: 'https://github.com/uvasishtha/tritonbudget', demo: 'https://tritonbudget.vercel.app', accent: 'peach'
  }
] as const;

export const experiences = [
  {
    place: 'nOps', role: 'Engineering Intern', timeframe: 'JUN–OCT 2026',
    description: 'Engineered full-stack features, intelligent automation, and multi-cloud infrastructure for the Clara platform. Architected 12+ React components, shipped 30+ production PRs, and built backend integrations for the GCP Commitment Manager Marketplace Build using WorkOS and JWT validation. Automated AWS provisioning with Terraform and GitHub Actions, and contributed to OTIS, a DevOps reliability agent integrated with Datadog and Slack.'
  },
  {
    place: 'Cornerstone Community Consultants', role: 'Tech Consulting · Tech Design', timeframe: 'JAN–OCT 2026',
    description: 'Designed interfaces in Figma, translated them into responsive frontend experiences, and helped take projects from concept to live websites, including MudLily Clay Studio.'
  },
  {
    place: 'Women in Computing at UCSD · EDGE', role: 'Director', timeframe: 'NOV 2025–OCT 2026',
    description: 'Led EDGE, an engineering outreach program connecting 300+ high school students with 80+ undergraduate mentors.'
  },
  {
    place: 'Valley Oak Montessori', role: 'Technology & Web Strategy Intern', timeframe: 'APR–AUG 2025',
    description: 'Worked on technology and web strategy, with web development and React.js.'
  },
  {
    place: 'Varsity Golf · The First Tee', role: 'Team Captain · Volunteer', timeframe: 'SPORT & COMMUNITY',
    description: 'Served as varsity golf captain and volunteered with First Tee. Golf is one of the ways I strengthen my focus and mental game.'
  },
  {
    place: 'Grace Hopper Celebration', role: 'Scholar', timeframe: 'AUG 2026',
    description: 'Grace Hopper Celebration Scholar, sponsored by Women in Computing at UC San Diego.'
  }
] as const;

export const recognitions = ['2× Hackathon Winner', 'AWS Certified Cloud Practitioner · Nov 2026', 'Intuit Design for Delight'] as const;

export const education = [
  { school: 'Halıcıoğlu Data Science Institute · UC San Diego', degree: 'B.S. Data Science', detail: 'Cognitive Science minor · Machine Learning specialization' },
  { school: 'Silver Creek High School', degree: 'SEP 2021–JUN 2025', detail: 'Varsity Golf Captain' }
] as const;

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
