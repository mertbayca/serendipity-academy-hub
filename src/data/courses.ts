import elisabethPhoto from '../../assets/courses/elisabeth.jpg';
import ingeborgPhoto from '../../assets/courses/ingeborg.jpg';
import raquelPhoto from '../../assets/courses/raquel.jpg';
import karinPhoto from '../../assets/courses/karin.jpg';

import { type CourseSettings, type Settings, defaults, zurichDay } from './courseSettings';

export type Lang = 'en' | 'de';
type Localized = Record<Lang, string>;

export type CourseId = keyof Settings;

export interface Session {
  /** ISO date, e.g. 2027-01-13. */
  date: string;
  title: Localized;
  /** One entry per time slot; more than one means participants pick a slot. */
  times: string[];
  /** Optional ThriveCart checkout to book this single session on its own. */
  single?: { checkoutUrl: string; price: number };
}

export interface Course {
  id: CourseId;
  path: Localized;
  title: Localized;
  tagline: Localized;
  format: Localized;
  includes: Record<Lang, string[]>;
  instructor: { name: string; role: Localized; photo: string };
  /** Brand colour used for accents on cards and the booking panel. */
  accent: string;
  sessionTitles: Localized[];
  status: CourseSettings['status'] | 'pending';
  teamPrice?: number;
  customPrice?: number;
  price?: { amount: number; currency: 'EUR'; note?: Localized; compareAt?: number };
  checkoutUrl?: string;
  nextCohort?: {
    /** ISO date of the first session (Europe/Zurich). Used to hide the cohort once it has started. */
    startDate: string;
    label: Localized;
    rhythm: Localized;
    /** Every live session of the cohort, in order. Times are Zurich/Berlin local time (CET/CEST). */
    sessions: Session[];
  };
  /** Optional line under the checkout button, e.g. about single modules. */
  extraNote?: Localized;
}

export const programmes: Omit<Course, 'status'>[] = [
  {
    id: 'resilience',
    path: { en: '/resilience-for-the-future', de: '/resilience-for-the-future' },
    title: { en: 'Resilience for the Future™', de: 'Resilience for the Future™' },
    tagline: {
      en: 'Build a personal resilience system for leading, creating and deciding through change.',
      de: 'Ihr persönliches Resilienz-System, um durch Wandel zu führen, zu gestalten und zu entscheiden.',
    },
    format: { en: '4 live online sessions · 4 weeks', de: '4 Live-Online-Sessions · 4 Wochen' },
    includes: {
      en: [
        'Four live, interactive 60-minute sessions',
        'Human Resilience Assessment™ before and after',
        'Four real-life experiments between sessions',
        'Your Personal Human Resilience Plan™',
      ],
      de: [
        'Vier interaktive Live-Sessions à 60 Minuten',
        'Human Resilience Assessment™ vorher und nachher',
        'Vier Praxis-Experimente zwischen den Sessions',
        'Ihr persönlicher Human Resilience Plan™',
      ],
    },
    instructor: {
      name: 'Elisabeth Drzaic-Lang',
      role: { en: 'Founder & Executive Coach', de: 'Gründerin & Executive Coach' },
      photo: elisabethPhoto,
    },
    accent: '#245b45',
    sessionTitles: [
      { en: 'Rethink the Storm', de: 'Rethink the Storm' },
      { en: 'Know Your Compass', de: 'Know Your Compass' },
      { en: "Move Before You're Ready", de: "Move Before You're Ready" },
      { en: "Don't Navigate Alone", de: "Don't Navigate Alone" },
    ],
  },
  {
    id: 'innovation',
    path: { en: '/creating-innovation-momentum', de: '/creating-innovation-momentum/de' },
    title: { en: 'Creating Innovation Momentum', de: 'Creating Innovation Momentum' },
    tagline: {
      en: 'Unblock innovation inside established organisations and move initiatives forward.',
      de: 'Innovation in etablierten Organisationen entblockieren und Initiativen voranbringen.',
    },
    format: { en: '4 live online sessions · 60 min', de: '4 Live-Online-Sessions · 60 Min.' },
    includes: {
      en: [
        'Four 60-minute live online sessions',
        'Work on your own innovation challenge',
        'Practical tools to remove organisational barriers',
        'Peer exchange with fellow innovation leaders',
      ],
      de: [
        'Vier Live-Online-Sessions à 60 Minuten',
        'Arbeit an Ihrer eigenen Innovationsherausforderung',
        'Praxis-Tools gegen organisatorische Blockaden',
        'Austausch mit anderen Innovationsverantwortlichen',
      ],
    },
    instructor: {
      name: 'Ingeborg Gasser-Kriss',
      role: {
        en: 'Former Global VP Innovation, Mondelez International',
        de: 'Ehem. Global VP Innovation, Mondelez International',
      },
      photo: ingeborgPhoto,
    },
    accent: '#1d4ed8',
    sessionTitles: [
      { en: 'Why Innovation Gets Stuck', de: 'Warum Innovation stecken bleibt' },
      { en: 'Risk, Resistance and Reality', de: 'Risiko, Widerstand und Realität' },
      { en: 'Making Innovation Strengthen the Core', de: 'Innovation zur Stärkung des Kerns machen' },
      {
        en: 'Leadership Shifts That Make Innovation Stick',
        de: 'Führungswechsel, die Innovation zum Erfolg führen',
      },
    ],
  },
  {
    id: 'ai',
    path: { en: '/ai-course', de: '/ai-course/de' },
    title: { en: 'Be Inspired By AI', de: 'Be Inspired By AI' },
    tagline: {
      en: 'Get practical with AI. No technical background needed.',
      de: 'Praktisch mit KI arbeiten, ganz ohne technischen Hintergrund.',
    },
    format: { en: '3 live online modules', de: '3 Live-Online-Module' },
    includes: {
      en: ['Three live online modules', 'Hands-on with everyday AI tools', 'Your personal AI action plan'],
      de: ['Drei Live-Online-Module', 'Praxis mit alltäglichen KI-Tools', 'Ihr persönlicher KI-Aktionsplan'],
    },
    instructor: {
      name: 'Raquel M. Katigbak',
      role: { en: 'Co-Founder & CEO, SUSI Tech', de: 'Co-Founder & CEO, SUSI Tech' },
      photo: raquelPhoto,
    },
    accent: '#6d28d9',
    sessionTitles: [
      { en: 'What Is AI, Really?', de: 'Was ist KI wirklich?' },
      { en: "Let's Get Practical", de: 'Lasst uns praktisch werden' },
      { en: 'AI With Intention', de: 'KI mit Absicht' },
    ],
  },
  {
    id: 'ethics',
    path: { en: '/ethics-course', de: '/ethics-course/de' },
    title: { en: 'Ethics as Strategy', de: 'Ethics as Strategy' },
    tagline: {
      en: 'Bring ethics to life as a source of long-term success.',
      de: 'Ethik als Quelle für langfristigen Erfolg leben.',
    },
    format: { en: '3 live online modules', de: '3 Live-Online-Module' },
    includes: {
      en: [
        'Three live online modules',
        'Ethical foundations of innovation and leadership',
        'Servant leadership for lasting impact',
      ],
      de: [
        'Drei Live-Online-Module',
        'Ethische Grundlagen von Innovation und Führung',
        'Servant Leadership für nachhaltige Wirkung',
      ],
    },
    instructor: {
      name: 'Karin Fuchs-Häseli',
      role: {
        en: 'Co-Founder & CEO, SunHeart Switzerland AG',
        de: 'Co-Founder & CEO, SunHeart Switzerland AG',
      },
      photo: karinPhoto,
    },
    accent: '#0f766e',
    sessionTitles: [
      {
        en: 'Ethical Foundations of Innovation and Leadership',
        de: 'Ethische Grundlagen von Innovation und Führung',
      },
      {
        en: 'Unlocking Genius Through Natural Ethics and Self-Leadership',
        de: 'Genialität entfalten durch natürliche Ethik und Selbstführung',
      },
      {
        en: 'Servant Leadership - Empowering Others for Impact',
        de: 'Servant Leadership - Andere für Wirkung befähigen',
      },
    ],
  },
];

export function createCourses(settings: Settings = defaults): Course[] {
  return programmes.map((programme) => {
    const entry = settings[programme.id];
    const course: Course = {
      ...programme,
      status: entry.status,
      teamPrice: entry.teamPrice,
      customPrice: entry.customPrice,
    };
    if (
      entry.status !== 'open' ||
      !entry.price ||
      !entry.checkoutUrl ||
      !entry.sessions.every((s) => s.date && s.time)
    )
      return course;
    const sessions = entry.sessions.map(({ date, time, checkoutUrl }, i): Session => ({
      title: programme.sessionTitles[i],
      date,
      times: [time + '–' + String(Number(time.slice(0, 2)) + 1).padStart(2, '0') + time.slice(2)],
      single: checkoutUrl && entry.sessionPrice ? { checkoutUrl, price: entry.sessionPrice } : undefined,
    }));
    const startDate = sessions[0].date;
    const label = (lang: Lang) =>
      new Intl.DateTimeFormat(locale(lang), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        asDate(startDate),
      );
    const rhythm = (lang: Lang) => {
      const descriptions = sessions.map(
        (session) =>
          formatSessionDate(session.date, lang, 'weekday') +
          ' · ' +
          formatTimes(session.times, lang, session.date),
      );
      return new Set(descriptions).size === 1
        ? descriptions[0]
        : lang === 'de'
          ? 'Zeiten siehe Terminplan'
          : 'See schedule for times';
    };
    course.nextCohort = {
      startDate,
      sessions,
      label: { en: label('en'), de: label('de') },
      rhythm: { en: rhythm('en'), de: rhythm('de') },
    };
    course.price = { amount: entry.price, currency: 'EUR', compareAt: entry.compareAt ?? undefined };
    course.checkoutUrl = entry.checkoutUrl;
    if (entry.sessionPrice && sessions.some((s) => s.single)) {
      course.extraNote = {
        en:
          'Individual sessions from the schedule below cost ' +
          formatPrice(entry.sessionPrice, 'en') +
          ' each.',
        de:
          'Einzeln buchbare Sessions im Terminplan kosten je ' + formatPrice(entry.sessionPrice, 'de') + '.',
      };
    }
    return course;
  });
}

export function bookingSchema(course: Course) {
  const { cohort } = getAvailability(course);
  if (!cohort || !course.price) return {};
  const offers = {
    '@type': 'Offer',
    price: course.price.amount,
    priceCurrency: course.price.currency,
    url: course.checkoutUrl,
    availability: 'https://schema.org/InStock',
  };
  return {
    offers,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      name: cohort.label.en,
      courseMode: 'Online',
      startDate: cohort.startDate,
      endDate: cohort.sessions[cohort.sessions.length - 1].date,
      courseSchedule: cohort.sessions.map(({ date, times }) => ({
        '@type': 'Schedule',
        startDate: date,
        endDate: date,
        startTime: times[0].split('–')[0],
        endTime: times[0].split('–')[1],
        scheduleTimezone: 'Europe/Zurich',
      })),
      offers,
    },
  };
}

export interface Availability {
  mode: 'open' | 'waitlist';
  cohort?: NonNullable<Course['nextCohort']>;
  /** Whole weeks until the first session, only when it is within ~10 weeks. */
  weeksToStart?: number;
}

export const getAvailability = (course: Course, now: Date = new Date()): Availability => {
  const cohort = course.nextCohort;
  if (!cohort || !course.checkoutUrl || !course.price) return { mode: 'waitlist' };
  const today = zurichDay(now);
  if (cohort.startDate <= today) return { mode: 'waitlist' };
  const days = (Date.parse(cohort.startDate) - Date.parse(today)) / 86_400_000;
  const weeks = Math.round(days / 7);
  return { mode: 'open', cohort, weeksToStart: weeks >= 1 && weeks <= 10 ? weeks : undefined };
};

/** Open courses first (soonest start first), then waitlist courses in catalogue order. */
export const sortedCourses = (courses: Course[], now: Date = new Date()) =>
  [...courses].sort((a, b) => {
    const av = getAvailability(a, now);
    const bv = getAvailability(b, now);
    if (av.mode !== bv.mode) return av.mode === 'open' ? -1 : 1;
    if (av.cohort && bv.cohort) return av.cohort.startDate.localeCompare(bv.cohort.startDate);
    return 0;
  });

export const formatPrice = (amount: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

const locale = (lang: Lang) => (lang === 'de' ? 'de-DE' : 'en-GB');
// Noon UTC keeps the calendar day stable in every visitor time zone.
const asDate = (iso: string) => new Date(`${iso}T12:00:00Z`);

/** Formats an ISO date, e.g. "Wed 13 Jan" (short) or "Wednesday, 13 January 2027" (long). */
export const formatSessionDate = (
  iso: string,
  lang: Lang,
  style: 'short' | 'long' | 'day' | 'month' | 'weekday',
) => {
  const options: Record<typeof style, Intl.DateTimeFormatOptions> = {
    short: { weekday: 'short', day: 'numeric', month: 'short' },
    long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
    day: { day: 'numeric' },
    month: { month: 'short' },
    weekday: { weekday: 'long' },
  };
  return new Intl.DateTimeFormat(locale(lang), { ...options[style], timeZone: 'UTC' }).format(asDate(iso));
};

/** "13 Jan – 3 Feb 2027" / "13. Jan. – 3. Feb. 2027". */
export const cohortRange = (cohort: NonNullable<Course['nextCohort']>, lang: Lang) => {
  const first = cohort.sessions[0]?.date ?? cohort.startDate;
  const last = cohort.sessions[cohort.sessions.length - 1]?.date ?? cohort.startDate;
  const fmt = (iso: string, withYear: boolean) =>
    new Intl.DateTimeFormat(locale(lang), {
      day: 'numeric',
      month: 'short',
      ...(withYear ? { year: 'numeric' } : {}),
      timeZone: 'UTC',
    }).format(asDate(iso));
  return first === last
    ? fmt(first, true)
    : `${fmt(first, first.slice(0, 4) !== last.slice(0, 4))} – ${fmt(last, true)}`;
};

/** "17:00–18:00 CET" or "12:00–13:00, 17:00–18:00 or 18:00–19:00 CET". */
export const formatTimes = (times: string[], lang: Lang, date: string) => {
  const or = lang === 'de' ? ' oder ' : ' or ';
  const list =
    times.length > 1 ? `${times.slice(0, -1).join(', ')}${or}${times[times.length - 1]}` : times[0];
  const summer =
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', timeZone: 'Europe/Zurich' }).format(asDate(date)) ===
    '14';
  return lang === 'de' ? list + (summer ? ' Uhr MESZ' : ' Uhr MEZ') : list + (summer ? ' CEST' : ' CET');
};

/** One-line status for hero chips and detail tables, e.g. "13 Jan – 3 Feb 2027" or "New dates coming soon". */
export const nextCohortText = (course: Course, lang: Lang, now: Date = new Date()) => {
  const availability = getAvailability(course, now);
  if (availability.mode === 'open' && availability.cohort) return cohortRange(availability.cohort, lang);
  if (course.status === 'pending') return lang === 'de' ? 'Termine und Gebühren' : 'Dates and fees';
  if (course.status === 'sold_out') return lang === 'de' ? 'Ausgebucht' : 'Sold out';
  return lang === 'de' ? 'Neue Termine in Planung' : 'New dates coming soon';
};

export interface ScheduledSession extends Session {
  course: Course;
  index: number;
  total: number;
}

/** Every session of every open cohort, sorted by date, for the all-dates table. */
export const upcomingSessions = (courses: Course[], now: Date = new Date()): ScheduledSession[] =>
  courses
    .flatMap((course) => {
      const availability = getAvailability(course, now);
      if (availability.mode !== 'open' || !availability.cohort) return [];
      const { sessions } = availability.cohort;
      return sessions.map((session, index) => ({ ...session, course, index, total: sessions.length }));
    })
    .sort((a, b) => a.date.localeCompare(b.date));

/** Label for buttons that scroll to the booking panel. */
export const bookingCta = (course: Course, lang: Lang, now: Date = new Date()) => {
  if (course.status === 'pending') return lang === 'de' ? 'Zur Anmeldung' : 'View registration';
  const open = getAvailability(course, now).mode === 'open';
  if (lang === 'de') return open ? 'Jetzt Platz reservieren' : 'Auf die Warteliste';
  return open ? 'Reserve your place' : 'Join the waitlist';
};
