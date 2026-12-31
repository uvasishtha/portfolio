export const navigation = [
  { label: 'About', href: '#about', color: 'pink' },
  { label: 'Experience', href: '#experience', color: 'yellow' },
  { label: 'Engineering', href: '#engineering', color: 'green' },
  { label: 'Design Studio', href: '#design', color: 'blue' },
  { label: 'Playground', href: '#workshop', color: 'purple' },
  { label: 'Contact', href: '#contact', color: 'peach' }
] as const;

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/uvasishtha' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/urvi-vasishtha/' },
  { label: 'Résumé on request', href: 'mailto:uvasishtha@ucsd.edu?subject=Urvi%20Vasishtha%20resume' }
] as const;

export const projects = [
  { name: 'GridStream', kind: 'DATA ENGINEERING', description: 'A local-first CAISO electricity market analytics platform with recoverable ingestion, tested data models, evaluated forecasts, anomaly detection, and an interactive dashboard.', href: 'https://github.com/uvasishtha/gridstream', color: 'green' },
  { name: 'WattWise SD', kind: 'SOFTWARE · HACKATHON WINNER', description: 'An energy analytics tool that extracts utility bill data, explores time-of-use patterns, and calculates cost-saving scenarios.', href: 'https://github.com/uvasishtha/wattwise-sd', color: 'yellow' },
  { name: 'MudLily Clay', kind: 'DESIGN CASE STUDY', description: 'A product design case study. Detailed research, process, prototype, and outcomes are available in the linked presentation.', href: 'https://www.figma.com/deck/qZXi5pBrQvunWJEaUOAL8Y', color: 'blue' }
] as const;
