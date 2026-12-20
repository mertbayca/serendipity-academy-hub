import { useCourses } from './useCourses';
import { Link } from 'react-router-dom';
import { ArrowRight, BellRing, Clock3 } from 'lucide-react';
import { nextCohortText, formatPrice, formatSessionDate, getAvailability, Lang, upcomingSessions } from '@/data/courses';
import { trackCheckoutIntent } from '@/lib/track';

const copy = {
  en: {
    eyebrow: 'Calendar',
    title: 'All upcoming dates',
    timezone: 'Local time in Zurich, Berlin and Vienna',
    date: 'Date',
    programme: 'Programme',
    time: 'Time',
    session: (i: number, n: number) => `Session ${i} of ${n}`,
    book: 'Book',
    single: (price: string) => `Only this session · ${price}`,
    planning: 'Dates in planning',
    waitlist: 'Join the waitlist',
    none: 'New dates are being planned. Join a waitlist below and we will email you first.',
  },
  de: {
    eyebrow: 'Kalender',
    title: 'Alle kommenden Termine',
    timezone: 'Ortszeit in Zürich, Berlin und Wien',
    date: 'Datum',
    programme: 'Programm',
    time: 'Uhrzeit',
    session: (i: number, n: number) => `Session ${i} von ${n}`,
    book: 'Buchen',
    single: (price: string) => `Nur diese Session · ${price}`,
    planning: 'Termine in Planung',
    waitlist: 'Auf die Warteliste',
    none: 'Neue Termine sind in Planung. Tragen Sie sich unten in eine Warteliste ein.',
  },
};

const monthLabel = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T12:00:00Z`),
  );

/** Every upcoming live session across all programmes, grouped by month (replaces the Butlerapp course table). */
const ScheduleTable = ({ lang = 'en' }: { lang?: Lang }) => {
  const t = copy[lang];
  const courses = useCourses();
  if (courses.every(course => course.status === 'pending')) return null;
  const sessions = upcomingSessions(courses);
  const planned = courses.filter((course) => getAvailability(course).mode === 'waitlist');

  const months: { key: string; items: typeof sessions }[] = [];
  for (const session of sessions) {
    const key = session.date.slice(0, 7);
    const last = months[months.length - 1];
    if (last?.key === key) last.items.push(session);
    else months.push({ key, items: [session] });
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-6 py-6 md:flex-row md:items-end md:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">{t.eyebrow}</p>
          <h2 className="mt-1 text-2xl font-black text-slate-900 md:text-3xl">{t.title}</h2>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-slate-500">
          <Clock3 className="h-4 w-4" /> {t.timezone}
        </p>
      </div>

      {sessions.length === 0 && <p className="px-6 py-8 text-slate-600 md:px-8">{t.none}</p>}

      {sessions.length > 0 && (
        <div
          className="hidden grid-cols-[9rem_1fr_17.5rem_9.5rem] gap-4 bg-slate-50 px-8 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 md:grid"
          aria-hidden="true"
        >
          <span>{t.date}</span>
          <span>{t.programme}</span>
          <span>{t.time}</span>
          <span />
        </div>
      )}

      {months.map((month) => (
        <section key={month.key}>
          <h3 className="border-y border-slate-100 bg-[#f7f5f0] px-6 py-2 text-sm font-bold text-slate-700 md:px-8">
            {monthLabel(`${month.key}-01`, lang)}
          </h3>
          <ul className="divide-y divide-slate-100">
            {month.items.map((session) => {
              const { course } = session;
              return (
                <li
                  key={`${course.id}-${session.date}`}
                  className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-2 px-6 py-4 transition hover:bg-slate-50 md:grid-cols-[9rem_1fr_17.5rem_9.5rem] md:px-8"
                >
                  <time dateTime={session.date} className="row-span-2 flex items-center gap-3 md:row-span-1">
                    <span className="flex w-14 flex-col items-center rounded-xl border border-slate-200 py-1.5">
                      <span className="text-[0.6rem] font-black uppercase tracking-widest" style={{ color: course.accent }}>
                        {formatSessionDate(session.date, lang, 'month')}
                      </span>
                      <span className="text-2xl font-black leading-none text-slate-900">
                        {formatSessionDate(session.date, lang, 'day')}
                      </span>
                    </span>
                    <span className="hidden text-sm text-slate-500 md:inline">
                      {formatSessionDate(session.date, lang, 'weekday')}
                    </span>
                  </time>

                  <div className="min-w-0">
                    <Link to={course.path[lang]} className="flex items-center gap-2 font-bold text-slate-900 hover:underline">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: course.accent }} />
                      {course.title[lang]}
                    </Link>
                    <p className="text-sm text-slate-600">
                      {t.session(session.index + 1, session.total)} · {session.title[lang]}
                    </p>
                  </div>

                  <div className="col-start-2 flex flex-wrap items-center gap-1.5 md:col-start-auto">
                    <span className="mr-1 text-sm text-slate-500 md:hidden">
                      {formatSessionDate(session.date, lang, 'weekday')} ·
                    </span>
                    {session.times.map((time) => (
                      <span
                        key={time}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-slate-700"
                      >
                        {time}
                      </span>
                    ))}
                  </div>

                  <div className="col-start-2 flex flex-wrap items-center gap-x-4 gap-y-1 md:col-start-auto md:flex-col md:items-end md:justify-self-end">
                    <Link
                      to={`${course.path[lang]}#book`}
                      data-cta={`schedule_book_${course.id}`}
                      className="inline-flex w-fit items-center gap-1 text-sm font-bold"
                      style={{ color: course.accent }}
                    >
                      {t.book} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </Link>
                    {session.single && (
                      <a
                        href={session.single.checkoutUrl}
                        data-cta={`schedule_single_${course.id}_${session.index + 1}`}
                        onClick={() =>
                          trackCheckoutIntent({
                            value: session.single!.price,
                            item_id: `${course.id}-session-${session.index + 1}`,
                            cta: `schedule_table_single_${course.id}_${session.index + 1}`,
                          })
                        }
                        className="whitespace-nowrap text-xs font-semibold text-slate-500 underline-offset-2 hover:underline"
                      >
                        {t.single(formatPrice(session.single.price, lang))}
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {planned.length > 0 && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-5 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{t.planning}</p>
          <ul className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {planned.map((course) => (
              <li key={course.id} className="flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: course.accent }} />
                <span className="font-semibold text-slate-900">{course.title[lang]}{course.status === 'sold_out' && ' · ' + nextCohortText(course,lang)}</span>
                <Link
                  to={`${course.path[lang]}#book`}
                  data-cta={`schedule_waitlist_${course.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 underline-offset-2 hover:underline"
                >
                  <BellRing className="h-3.5 w-3.5" /> {t.waitlist}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ScheduleTable;
