export const PROJECTS = [
  {
    id: '01',
    category: 'Full-Stack Healthcare App',
    title: 'SupplementDB',
    description:
      'Auth-first healthcare platform to track, analyse, and share personal supplement stacks synchronized to HAPI FHIR R4 and MongoDB with daily wellness check-ins.',
    technologies: ['Next.js', 'HAPI-FHIR', 'MongoDB', 'Auth0', 'Docker'],
    highlights: [
      'Personal stack stored as FHIR MedicationStatement resources mirrored in MongoDB',
      'Daily wellness check-in system with 90-day mood, energy, sleep, and circadian habit tracking',
      'Auth0 authentication, automated research ingestion, and drug-supplement interaction checking',
    ],
    visitUrl: 'https://supplementdb.app',
    isPrivateRepo: true,
    accentBar: 'from-indigo-500 via-violet-500 to-cyan-400',
    badgeStyle: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    iconKey: 'database',
  },
  {
    id: '02',
    category: 'Machine Learning',
    title: 'NBA Win Predictor',
    description:
      'Flask web app training a logistic-regression model on 69,000+ historical NBA team box scores with an interactive What-If Game Win Simulator.',
    technologies: ['Python', 'Flask', 'scikit-learn', 'Docker', 'REST API'],
    highlights: [
      'Scikit-learn Pipeline (StandardScaler + Logistic Regression) trained on 69,000+ historical box scores',
      'Interactive What-If Game Win Simulator scoring hypothetical game stats against the live model',
      'Automated retraining pipeline ingesting Kaggle dataset and live ESPN box score APIs',
    ],
    githubUrl: 'https://github.com/t0mtait/nba-ai',
    visitUrl: 'https://nba.tomjt.com',
    accentBar: 'from-emerald-400 via-teal-500 to-cyan-500',
    badgeStyle: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    iconKey: 'chart',
  },
  {
    id: '03',
    category: 'Full-Stack Web App',
    title: 'smpl',
    description:
      'Personal inventory and decluttering web app to track possessions, calculate declutter scores, and log sales.',
    technologies: ['Next.js', 'React', 'SQLite', 'Tailwind CSS'],
    highlights: [
      'Track possessions, usage cadences, and estimated item values',
      'Log sales and track proceeds from items sold or donated',
      'Self-hosted architecture using Next.js and Node 22 built-in SQLite',
    ],
    githubUrl: 'https://github.com/t0mtait/smpl',
    visitUrl: 'https://gosmpl.app',
    accentBar: 'from-amber-400 via-orange-500 to-rose-500',
    badgeStyle: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    iconKey: 'package',
  },
  {
    id: '04',
    category: 'QA & Automation',
    title: 'Playwright E2E Test Suite',
    description:
      'Automated tests to ensure proper functionality across all my projects. Built with Playwright.',
    technologies: ['Playwright', 'JavaScript', 'E2E Testing'],
    highlights: [
      'End-to-end automated test suites with Playwright',
      'Verifies functionality and accessibility across all projects',
      'Automated HTML test reporting and assertions',
    ],
    githubUrl: 'https://github.com/t0mtait/testing',
    accentBar: 'from-cyan-400 via-indigo-500 to-purple-500',
    badgeStyle: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
    iconKey: 'shield',
  },
];
