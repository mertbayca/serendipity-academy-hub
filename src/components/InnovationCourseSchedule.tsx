type Language = 'en' | 'de';

// Existing November/December 2026 cohort.
export const innovationSessions = [
  { date: '2026-11-26', times: ['12:00–13:00'] },
  { date: '2026-12-04', times: ['12:00–13:00'] },
  { date: '2026-12-10', times: ['12:00–13:00'] },
  { date: '2026-12-10', times: ['17:00–18:00'] },
] as const;

export const innovationScheduleCopy = {
  en: {
    dates: '26 November, 4 December and 10 December 2026',
    time: '12:00–13:00 CET; on 10 December also 17:00–18:00 CET',
    note: 'On 10 December there are two sessions: 12:00–13:00 and 17:00–18:00. All times are in Zurich/Berlin local time (CET).',
    includes: 'The full program includes all four 60-minute online live sessions. You can also book individual modules.',
    challenge: 'Bring your own innovation challenge and work through it with Ingeborg across the four modules.',
  },
  de: {
    dates: '26. November, 4. Dezember und 10. Dezember 2026',
    time: '12:00–13:00 Uhr MEZ; am 10. Dezember zusätzlich 17:00–18:00 Uhr MEZ',
    note: 'Am 10. Dezember finden zwei Sessions statt: 12:00–13:00 und 17:00–18:00 Uhr. Alle Zeiten in Ortszeit Zürich/Berlin (MEZ).',
    includes: 'Das Gesamtprogramm umfasst alle vier Online-Live-Sessions à 60 Minuten. Einzelne Module können auch separat gebucht werden.',
    challenge: 'Bringen Sie Ihre eigene Innovationsherausforderung mit und bearbeiten Sie diese mit Ingeborg in den vier Modulen.',
  },
} as const;

export const innovation2027Sessions = [
  { date: '2027-01-14', times: ['12:00–13:00', '17:00–18:00', '18:00–19:00'] },
  { date: '2027-01-21', times: ['12:00–13:00', '17:00–18:00', '18:00–19:00'] },
  { date: '2027-01-28', times: ['12:00–13:00', '17:00–18:00', '18:00–19:00'] },
  { date: '2027-02-04', times: ['12:00–13:00', '17:00–18:00', '18:00–19:00'] },
] as const;

export const innovation2027ScheduleCopy = {
  en: {
    ...innovationScheduleCopy.en,
    dates: '14, 21 and 28 January and 4 February 2027',
    time: '12:00–13:00; 17:00–18:00 or 18:00–19:00 CET',
    note: 'Thursdays, with the same time options on each date: 12:00–13:00; 17:00–18:00 or 18:00–19:00. All times are in Zurich/Berlin local time (CET).',
  },
  de: {
    ...innovationScheduleCopy.de,
    dates: '14., 21. und 28. Januar sowie 4. Februar 2027',
    time: '12:00–13:00; 17:00–18:00 oder 18:00–19:00 Uhr MEZ',
    note: 'Donnerstags, mit denselben Zeitoptionen an jedem Termin: 12:00–13:00; 17:00–18:00 oder 18:00–19:00 Uhr. Alle Zeiten in Ortszeit Zürich/Berlin (MEZ).',
  },
} as const;

export function innovationModuleDate(index: number, language: Language, cohort: 2026 | 2027 = 2026) {
  const session = (cohort === 2027 ? innovation2027Sessions : innovationSessions)[index];
  const date = new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Zurich',
  }).format(new Date(`${session.date}T12:00:00Z`));
  const times = cohort === 2027
    ? `${session.times[0]}; ${session.times.slice(1).join(language === 'de' ? ' oder ' : ' or ')}`
    : session.times.join(language === 'de' ? ' oder ' : ' or ');
  return language === 'de'
    ? `${date} · ${times} Uhr MEZ`
    : `${date} · ${times} CET`;
}

function shortDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Europe/Zurich',
  }).format(new Date(`${date}T12:00:00Z`));
}

function CohortSchedule({ language, cohort }: { language: Language; cohort: 2026 | 2027 }) {
  const copy = (cohort === 2027 ? innovation2027ScheduleCopy : innovationScheduleCopy)[language];
  const sessions = cohort === 2027 ? innovation2027Sessions : innovationSessions;
  const flexible = cohort === 2027;
  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        {cohort === 2027 ? (language === 'de' ? 'Januar–Februar 2027' : 'January–February 2027') : (language === 'de' ? 'November–Dezember 2026' : 'November–December 2026')}
      </p>
      <p className="mt-1 text-sm font-semibold text-blue-900">{copy.time}</p>
      <ol className="mt-3 divide-y divide-blue-100 rounded-lg border border-blue-100 bg-white text-sm">
        {sessions.map((session, index) => (
          <li key={`${session.date}-${index}`} className="flex items-baseline justify-between gap-3 px-3 py-2">
            <span className="font-semibold text-blue-900">{language === 'de' ? 'Modul' : 'Module'} {index + 1}</span>
            <time dateTime={session.date} className="text-gray-700">
              {shortDate(session.date, language)}
              {!flexible && <span className="text-gray-500"> · {session.times.join(' / ')}</span>}
            </time>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-gray-600">{flexible ? (language === 'de' ? 'Gleiche Zeitoptionen an jedem Termin. ' : 'Same time options on every date. ') : ''}{language === 'de' ? 'Ortszeit Zürich/Berlin (MEZ).' : 'Zurich/Berlin local time (CET).'}</p>
    </div>
  );
}

export default function InnovationCourseSchedule({ language = 'en' }: { language?: Language }) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <CohortSchedule language={language} cohort={2026} />
        <CohortSchedule language={language} cohort={2027} />
      </div>
      <p className="mt-4 text-center text-sm text-gray-700">
        {innovationScheduleCopy[language].includes} <span className="font-medium text-blue-900">{innovationScheduleCopy[language].challenge}</span>
      </p>
    </div>
  );
}
