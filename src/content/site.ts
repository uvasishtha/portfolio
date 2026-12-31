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

export const experienceSections = [
  {
    id: 'professional', title: 'Professional Experience', accent: 'pink',
    entries: [
      {
        name: 'nOps', role: 'Data & Engineering Intern', period: 'JUN–OCT 2026', featured: true,
        description: [
          'Developed full-stack features, intelligent automation, and multi-cloud infrastructure for Clara, a cloud optimization platform with visibility into $5B in cloud spend. Built 12+ React components, implemented Google Cloud Marketplace integrations, and automated AWS infrastructure through Terraform and GitHub Actions.',
          'Collaborated with product and engineering stakeholders to improve platform workflows, identify usability gaps, and translate operational requirements into production-ready solutions.'
        ],
        skills: ['React', 'REST APIs', 'AWS', 'GCP', 'Terraform', 'CI/CD', 'Product Requirements']
      },
      {
        name: 'Cornerstone Community Consultants', role: 'Technical & Product Consultant', period: 'JAN–OCT 2026', featured: true,
        description: [
          'Led customer research and UX/UI design initiatives for MudLily Clay Studio, analyzing 300+ survey responses to identify customer needs, purchasing behaviors, and digital experience opportunities.',
          'Translated research into user flows, wireframes, interactive prototypes, and strategic recommendations using Figma and Framer. Presented findings directly to the client and supported improvements that remained in use for 8+ months.'
        ],
        skills: ['UX Research', 'Product Strategy', 'Survey Analytics', 'Figma', 'Framer', 'Prototyping'],
        links: [{ label: 'Complete MudLily case study', href: 'https://www.figma.com/deck/qZXi5pBrQvunWJEaUOAL8Y' }]
      },
      {
        name: 'Valley Oak Montessori', role: 'Technology & Web Strategy Intern', period: 'APR–AUG 2025',
        description: [
          'Conducted stakeholder interviews with eight teachers to understand operational workflows and identify technology improvement opportunities.',
          'Digitized 17 months of curriculum data using Brightwheel and translated stakeholder requirements into responsive website designs and prototypes using Figma and Framer.'
        ],
        skills: ['Stakeholder Interviews', 'Brightwheel', 'Figma', 'Framer', 'Web Strategy']
      },
      { name: 'Art of the Heart', role: 'Professional Experience', period: 'ADDITIONAL EXPERIENCE' }
    ]
  },
  {
    id: 'entrepreneurship', title: 'Entrepreneurship', accent: 'lavender',
    entries: [
      {
        name: 'Advoc8', role: 'Technical Founder', period: 'DEC 2026–PRESENT', featured: true,
        description: [
          'Founded an AI-enabled patient advocacy platform that transforms everyday symptom records into structured health trends and evidence briefs.',
          'Lead product strategy, user experience design, feature prioritization, technical architecture, and MVP development. Currently refining the product and preparing for beta testing through UC San Diego’s Basement Founders Studio.'
        ],
        skills: ['Product Management', 'UX/UI', 'User Flow Mapping', 'Full-Stack Development', 'AI Integration'],
        badges: ['HealthLink Hackathon Winner', 'Accepted into Basement Founders Studio'],
        links: [
          { label: 'Design case study', href: '/design#advoc8' },
          { label: 'GitHub repository', href: 'https://github.com/uvasishtha/advoc8' },
          { label: 'Live demo', href: 'https://advoc8-five.vercel.app' }
        ]
      },
      {
        name: 'UCSD Basement Founders Studio', role: 'Founder Program', period: 'UC SAN DIEGO',
        description: ['Accepted through Advoc8.']
      }
    ]
  },
  {
    id: 'leadership', title: 'Leadership & Community', accent: 'green',
    entries: [
      {
        name: 'EDGE · Women in Computing at UCSD', role: 'Director & Outreach Chair', period: 'OCT 2026–PRESENT', featured: true,
        description: ['Direct one of Southern California’s largest engineering outreach programs, connecting 300+ high school students with 80+ undergraduate mentors. Oversee program operations, volunteer coordination, corporate partnerships, sponsorship development, grant initiatives, and cross-functional collaboration. Help create accessible opportunities for students to explore engineering and technology.']
      },
      {
        name: 'Women in Computing at UCSD', role: 'Tech Development Intern', period: 'TECH DEVELOPMENT',
        description: ['Contributed to technical development initiatives within UC San Diego’s Women in Computing organization while collaborating with student developers and supporting the campus technology community.'],
        skills: ['Software Development', 'Collaboration', 'Git']
      },
      { name: 'SASE', role: 'Publicity Intern', period: 'LEADERSHIP & COMMUNITY' },
      { name: 'Girls Who Code', role: 'President', period: 'LEADERSHIP & COMMUNITY' },
      { name: 'Varsity Golf', role: 'Captain', period: 'SPORT & COMMUNITY', description: ['Served as varsity golf captain. Golf is one of the ways I strengthen my focus and mental game.'] },
      { name: 'The First Tee', role: 'Volunteer Instructor', period: '205+ VOLUNTEER HOURS' }
    ]
  },
  {
    id: 'research-recognition', title: 'Research & Recognition', accent: 'yellow',
    entries: [
      { name: 'UCLA Sci + Art Lab', role: 'Research', period: 'RESEARCH' },
      { name: 'Inspirit AI Honors Program', role: 'Honors Program', period: 'ARTIFICIAL INTELLIGENCE' },
      { name: 'Grace Hopper Celebration', role: 'Scholar', period: '2026 · SCHOLAR' },
      { name: 'HealthLink Hackathon', role: 'Winner', period: 'HACKATHON RECOGNITION' },
      { name: 'HumanityHacks', role: 'Winner', period: 'HACKATHON RECOGNITION' },
      { name: 'AWS Certified Cloud Practitioner', role: 'Certification', period: 'ISSUED NOV 2026' },
      { name: 'Intuit Design for Delight', role: 'Recognition', period: 'PRODUCT DESIGN' },
      { name: 'President’s Volunteer Service Award', role: 'Award', period: 'VOLUNTEER SERVICE' }
    ]
  }
] as const;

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
