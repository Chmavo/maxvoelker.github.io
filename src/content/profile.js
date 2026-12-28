// All of the copy on the home page lives here.
export const links = {
  linkedin: 'https://www.linkedin.com/in/cmaxvoelker',
  github: 'https://github.com/Chmavo',
  email: 'mailto:voelker.charles@gmail.com',
  resume: 'https://maxvoelker.com/Charles_Voelker_Resume.pdf',
  patent: 'https://patents.google.com/patent/US10826927B1/en',
};

export const person = {
  name: 'Max Voelker',
  role: 'Engineering leader in trust and safety, fraud, and machine learning',
};

export const intro = [
  'I lead engineering and machine learning teams that protect companies and their customers from fraud, abuse, and financial crime.',
  'I have led teams for seven years at Datadog, AWS, and Fidelity, from financial crimes in a regulated business to fraud and abuse on cloud platforms. I have also built these systems myself and hold a patent in anomaly detection. Based in the New York area.',
];

export const results = [
  { figure: '$60M+', text: 'annual impact from fraud prevention at AWS' },
  {
    figure: '$20.8M',
    text: 'in fraud losses prevented across AWS generative AI services',
  },
  {
    figure: '300+',
    text: 'AWS services protected from fraud and abuse',
  },
  { figure: '1.3B+', text: 'events analyzed for fraud each day at AWS' },
];

export const projects = [
  {
    company: 'Datadog',
    name: 'Platform trust and safety',
    text: 'Lead the strategy and roadmap for preventing fraud, abuse, and account compromise across Datadog’s observability and security products.',
  },
  {
    company: 'Datadog',
    name: 'Automated account compromise response',
    text: 'Automated the response to compromised accounts, using AI to review cases. Compromised credentials are now revoked in minutes instead of hours.',
  },
  {
    company: 'Datadog',
    name: 'Generative AI abuse defense',
    text: 'Built a threat modeling program for abuse of generative AI products, and centralized LLM abuse detection so that it covers every product.',
  },
  {
    company: 'AWS',
    name: 'Generative AI fraud detection',
    text: 'Led the cross-org initiative that let Bedrock, SageMaker, and Kiro scale safely to millions of customers, preventing $20.8M in fraud losses.',
  },
  {
    company: 'AWS',
    name: 'Fraud prevention platform',
    text: 'Led the team and the multi-year strategy for machine learning systems that protect 300+ AWS services and process billions of events a day.',
  },
  {
    company: 'Fidelity',
    name: 'Data exfiltration detection',
    text: 'Co-invented a patented system that uses anomaly detection to find signs of data leaving a company.',
    link: { href: links.patent, label: 'US patent 10,826,927' },
  },
  {
    company: 'Fidelity',
    name: 'Financial crimes detection',
    text: 'Launched the company’s first machine learning models for financial crimes, working with compliance, legal, and risk management.',
  },
];

export const approach = [
  {
    title: 'Direction',
    text: 'At Datadog, I guide the technical direction and roadmap for Platform Trust & Safety, including agentic triage and defense. At AWS, I set the multi-year machine learning strategy for fraud prevention.',
  },
  {
    title: 'Partners',
    text: 'At AWS, I handled fraud escalations from the CEO and Chairman and presented strategy to senior leadership every month. I partner with product and engineering teams across the company. At Fidelity, I worked with compliance, legal, and risk management.',
  },
  {
    title: 'People',
    text: 'I built Fidelity’s first risk data science team and doubled the size of the team I led at AWS. I coach people toward management or senior technical roles, based on their own goals.',
  },
];

export const career = [
  {
    years: '2026 to present',
    place: 'Datadog',
    title: 'Security Engineering Manager, Platform Trust & Safety',
    scope:
      'Lead engineering teams, including a software engineering lead with direct reports, responsible for preventing fraud, abuse, and account compromise across all of Datadog’s products.',
  },
  {
    years: '2023 to 2026',
    place: 'Amazon Web Services',
    title: 'Data Science Manager, Fraud Prevention',
    scope:
      'Led the distributed team responsible for fraud prevention across 300+ AWS services, and set its machine learning strategy. Grew the team from 4 to 8 people, with 3 promotions.',
  },
  {
    years: '2021 to 2023',
    place: 'Amazon Web Services',
    title: 'Data Scientist, Fraud Prevention',
    scope:
      'Built real-time detection that processed 1.3B+ events a day to prevent fraud across AWS services.',
  },
  {
    years: '2018 to 2021',
    place: 'Fidelity Investments',
    title: 'Senior Manager, Data Science',
    scope:
      'Led a team of 4 in Enterprise Risk Management, including risk forecasting for a $32B margin book.',
  },
  {
    years: '2016 to 2018',
    place: 'Fidelity Investments',
    title: 'Manager, Data Science',
    scope:
      'Built Fidelity’s first risk data science team by recruiting 4 scientists.',
  },
];

export const education = [
  {
    place: 'NYU Stern',
    degree: 'MBA',
    title: 'Business analytics, quantitative finance, and financial technology',
  },
  {
    place: 'Northeastern University',
    degree: 'BS',
    title: 'Business administration, with information systems and marketing',
  },
];

export const sections = [
  { id: 'results', label: 'Results' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'career', label: 'Career' },
  { id: 'education', label: 'Education' },
];

// Used in search results, link previews, and structured data.
export const seo = {
  title: 'Max Voelker | Engineering Leader in Trust and Safety, Fraud, and ML',
  description:
    'Engineering leader in trust and safety, fraud, and security, based in the New York area. Machine learning and data science at Datadog, AWS, and Fidelity.',
  jobTitle: 'Security Engineering Manager, Platform Trust & Safety',
  employer: 'Datadog',
  schools: [
    'New York University Stern School of Business',
    'Northeastern University',
  ],
  topics: [
    'Engineering management',
    'Fraud prevention',
    'Trust and safety',
    'Security engineering',
    'Risk management',
    'Machine learning',
    'Data science',
    'Anomaly detection',
  ],
};
