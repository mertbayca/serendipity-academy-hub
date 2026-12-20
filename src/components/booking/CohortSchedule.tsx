import { ArrowRight, Clock3 } from 'lucide-react';
import { trackCheckoutIntent } from '@/lib/track';
import { cohortRange, Course, formatPrice, formatSessionDate, Lang } from '@/data/courses';

const copy = {
  en: {
    eyebrow: 'The schedule',
    sessions: (n: number) => `${n} live sessions`,
    session: (i: number) => `Session ${i}`,
    timezone: 'Local time in Zurich, Berlin and Vienna',
    pickSlot: 'The same three time slots on every date, so you can pick the one that suits you.',
    single: (price: string) => `Book this session only · ${price}`,
  },
  de: {
    eyebrow: 'Die Termine',
    sessions: (n: number) => `${n} Live-Sessions`,
    session: (i: number) => `Session ${i}`,
    timezone: 'Ortszeit in Zürich, Berlin und Wien',
    pickSlot: 'An jedem Termin dieselben drei Zeitfenster, so dass Sie das passende wählen können.',
    single: (price: string) => `Nur diese Session buchen · ${price}`,
  },
};

/** Full session-by-session schedule of a cohort, shown inside the dark booking panel. */
const CohortSchedule = ({
  cohort,
  accent,
  lang,
  courseId,
}: {
  cohort: NonNullable<Course['nextCohort']>;
  accent: string;
  lang: Lang;
  courseId: string;
}) => {
  const t = copy[lang];
  const { sessions } = cohort;
  if (!sessions.length) return null;
  const multiSlot = sessions.some((session) => session.times.length > 1);

  return (
    <div id="schedule" className="mt-14 scroll-mt-24 border-t border-white/10 pt-10">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--course-light)]">{t.eyebrow}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            {t.sessions(sessions.length)} · {cohortRange(cohort, lang)}
          </h3>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-white/60">
          <Clock3 className="h-4 w-4" /> {t.timezone}
        </p>
      </div>

      <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sessions.map((session, index) => (
          <li
            key={session.date}
            className="relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            <div className="flex items-start gap-4">
              <time
                dateTime={session.date}
                className="flex w-16 shrink-0 flex-col items-center rounded-xl bg-white py-2 text-slate-900 shadow-lg shadow-black/20"
              >
                <span className="text-[0.65rem] font-black uppercase tracking-widest" style={{ color: accent }}>
                  {formatSessionDate(session.date, lang, 'month')}
                </span>
                <span className="text-3xl font-black leading-none">{formatSessionDate(session.date, lang, 'day')}</span>
              </time>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">{t.session(index + 1)}</p>
                <p className="mt-0.5 text-sm text-white/70">{formatSessionDate(session.date, lang, 'weekday')}</p>
              </div>
            </div>
            <p className="mt-4 text-lg font-bold leading-snug">{session.title[lang]}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {session.times.map((time) => (
                <span key={time} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-white/90">
                  {time}
                </span>
              ))}
            </div>
            {session.single && (
              <a
                href={session.single.checkoutUrl}
                data-cta={`single_session_${courseId}_${index + 1}`}
                onClick={() =>
                  trackCheckoutIntent({
                    value: session.single!.price,
                    item_id: `${courseId}-session-${index + 1}`,
                    cta: `schedule_single_${courseId}_${index + 1}`,
                  })
                }
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--course-light)] underline-offset-4 hover:underline"
              >
                {t.single(formatPrice(session.single.price, lang))} <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </li>
        ))}
      </ol>

      {multiSlot && <p className="mt-4 text-sm text-white/60">{t.pickSlot}</p>}
    </div>
  );
};

export default CohortSchedule;
