export const origin = 'https://www.innovators-serendipity.com';

export const redirects: Record<string, string> = {
  '/de/ai-course': '/ai-course/de',
  '/de/ethics-course': '/ethics-course/de',
  '/de/creating-innovation-momentum': '/creating-innovation-momentum/de',
  '/de/innovator-assessment': '/innovator-assessment/de',
  '/de/mastermind': '/mastermind/de',
  '/de/mastermind/apply': '/mastermind/apply/de',
  '/resilience-course': '/resilience-for-the-future',
  '/overcoming-innovation': '/creating-innovation-momentum',
  '/overcoming-innovation/de': '/creating-innovation-momentum/de',
  '/de/overcoming-innovation': '/creating-innovation-momentum/de',
  '/stumbling-blocks': '/creating-innovation-momentum',
  '/stumbling-blocks/de': '/creating-innovation-momentum/de',
  '/w': '/courses',
};

interface Page {
  title: string;
  description: string;
  lang: 'en' | 'de';
  alternate?: string;
  private?: boolean;
}

export const pages: Record<string, Page> = {
  '/': {
    lang: 'en', alternate: '/de',
    title: 'Innovators Serendipity Academy | Leadership & Innovation',
    description: 'Explore live courses in AI, ethics, innovation and resilience, executive coaching and peer advisory circles for leaders and founders.',
  },
  '/de': {
    lang: 'de', alternate: '/',
    title: 'Innovators Serendipity Academy | Führung & Innovation',
    description: 'Entdecken Sie Live-Kurse zu KI, Ethik, Innovation und Resilienz, individuelles Coaching und den Austausch mit anderen Führungskräften.',
  },
  '/about': {
    lang: 'en', alternate: '/de/about',
    title: 'Our Story and Team | Innovators Serendipity Academy',
    description: 'Meet the people behind Innovators Serendipity Academy and learn how the Academy brings practical experience into leadership development.',
  },
  '/de/about': {
    lang: 'de', alternate: '/about',
    title: 'Über uns und unser Team | Innovators Serendipity Academy',
    description: 'Lernen Sie das Team der Innovators Serendipity Academy kennen und erfahren Sie, wie unsere Erfahrung aus der Praxis in die Programme einfließt.',
  },
  '/courses': {
    lang: 'en',
    title: 'Live Online Courses for Leaders | Innovators Serendipity Academy',
    description: 'Compare live online courses on resilience, innovation, AI and ethical leadership. Explore the modules, meet your instructors and find upcoming dates.',
  },
  '/ai-course': {
    lang: 'en', alternate: '/ai-course/de',
    title: 'Be Inspired by AI | Practical AI Course for Non-Techies',
    description: 'Use AI in your daily work without programming. Practise prompting, assess the risks and create a personal AI action plan in three live sessions.',
  },
  '/ai-course/de': {
    lang: 'de', alternate: '/ai-course',
    title: 'Be Inspired by AI | KI-Kurs ohne technische Vorkenntnisse',
    description: 'Lernen Sie in drei Live-Sitzungen, wie Sie KI im Arbeitsalltag nutzen, Prompts formulieren, Risiken erkennen und Ihren eigenen KI-Aktionsplan erstellen.',
  },
  '/ethics-course': {
    lang: 'en', alternate: '/ethics-course/de',
    title: 'Ethics as Strategy | Ethical Leadership Course',
    description: 'Explore ethical decision-making, self-leadership and servant leadership in three live online modules for leaders and innovators.',
  },
  '/ethics-course/de': {
    lang: 'de', alternate: '/ethics-course',
    title: 'Ethics as Strategy | Online-Kurs für ethische Führung',
    description: 'Erfahren Sie in drei Live-Modulen, wie ethisches Handeln, Selbstführung und Servant Leadership Ihre Entscheidungen und Ihre Innovationsarbeit prägen.',
  },
  '/creating-innovation-momentum': {
    lang: 'en', alternate: '/creating-innovation-momentum/de',
    title: 'Creating Innovation Momentum | Live Innovation Course',
    description: 'Work on a real innovation challenge in four online sessions. Identify barriers inside your organisation and plan how to move your initiative forward.',
  },
  '/creating-innovation-momentum/de': {
    lang: 'de', alternate: '/creating-innovation-momentum',
    title: 'Creating Innovation Momentum | Innovationen voranbringen',
    description: 'Bearbeiten Sie in vier Live-Sitzungen ein eigenes Innovationsprojekt. Erkennen Sie Hindernisse in Ihrer Organisation und planen Sie die nächsten Schritte.',
  },
  '/resilience-for-the-future': {
    lang: 'en',
    title: 'Resilience for the Future™ | Four-Week Leadership Course',
    description: 'Build a personal resilience plan through four live sessions, practical experiments and two assessments with executive coach Elisabeth Drzaic-Lang.',
  },
  '/mastermind': {
    lang: 'en', alternate: '/mastermind/de',
    title: 'ISA Mastermind | Executive Peer Advisory Circle',
    description: 'Join six leaders for a year of confidential peer advice, monthly Deep Dives and 24 individual coaching sessions with a dedicated Chair.',
  },
  '/mastermind/de': {
    lang: 'de', alternate: '/mastermind',
    title: 'ISA Mastermind | Persönlicher Beirat für Führungskräfte',
    description: 'Zwölf Monate im ISA Mastermind mit sechs Führungskräften, einem Chair, monatlichen Deep Dives und 24 individuellen Coachings.',
  },
  '/mastermind/apply': {
    lang: 'en', alternate: '/mastermind/apply/de', private: true,
    title: 'Apply for a Circle | ISA Mastermind',
    description: 'Request a personal conversation about joining an ISA Mastermind Circle.',
  },
  '/mastermind/apply/de': {
    lang: 'de', alternate: '/mastermind/apply', private: true,
    title: 'Gespräch anfragen | ISA Mastermind',
    description: 'Vereinbaren Sie ein persönliches Gespräch über Ihre Teilnahme an einem ISA Mastermind Circle.',
  },
  '/innovator-assessment': {
    lang: 'en', alternate: '/innovator-assessment/de',
    title: 'Innovator Assessment | Discover Your Innovation Strengths',
    description: 'Explore how you approach innovation and identify your strengths and areas for development with the Academy’s self-assessment.',
  },
  '/innovator-assessment/de': {
    lang: 'de', alternate: '/innovator-assessment',
    title: 'Innovator Assessment | Ihre Innovationsstärken entdecken',
    description: 'Erkunden Sie mit dem Selbsttest der Academy, wie Sie Innovation angehen, wo Ihre Stärken liegen und wie Sie sich weiterentwickeln können.',
  },
  '/resilience-assessment': {
    lang: 'en',
    title: 'Human Resilience Assessment™ | Innovators Serendipity Academy',
    description: 'Assess how you respond to change and pressure. Discover your resilience strengths and where to focus your personal development.',
  },
  '/blog': {
    lang: 'en',
    title: 'The Dispatch | Free Leadership Guides & Insights',
    description: 'Read practical guides for senior leaders on sharing work with AI and identifying the barriers that limit innovation in your organisation.',
  },
  '/resources/ai-and-people': {
    lang: 'en',
    title: 'AI and People | How to Decide Who Does What',
    description: 'Download a free guide for senior leaders on which tasks to delegate to AI and where human judgement matters most.',
  },
  '/resources/innovation-audit': {
    lang: 'en',
    title: 'The Innovation Audit | A Free Guide for Senior Leaders',
    description: 'Use six questions to uncover the barriers that hold back innovation in your organisation. Download the Academy’s free leadership guide.',
  },
  '/events': {
    lang: 'en',
    title: 'Events and Past Gatherings | Innovators Serendipity Academy',
    description: 'Explore Academy events and past conversations with business leaders on AI, ethics, innovation and human connection.',
  },
  '/datenschutz': {
    lang: 'de', title: 'Datenschutzerklärung | Innovators Serendipity Academy',
    description: 'Informationen zur Verarbeitung Ihrer personenbezogenen Daten, zur Nutzung der Website und zu Ihren Datenschutzrechten.',
  },
  '/terms-of-service': {
    lang: 'en', title: 'Terms of Service and Use | Innovators Serendipity Academy',
    description: 'Read the terms governing use of the Academy website, services and materials.',
  },
  '/admin/courses': {
    lang: 'en', private: true, title: 'Course management | ISA',
    description: 'Private course management for the Academy team.',
  },
};

export const missing: Page = {
  lang: 'en', private: true, title: 'Page not found | Innovators Serendipity Academy',
  description: 'This page could not be found. Return to the Academy homepage.',
};

export const filename = (route: string) =>
  route === '/' ? 'index.html' : 'isa-pages/' + route.slice(1).split('/').join('--') + '.html';
