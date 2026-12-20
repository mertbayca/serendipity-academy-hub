import { useCourses } from './useCourses';
import { Link } from 'react-router-dom';
import { ArrowRight, BellRing, CalendarDays, Clock3, Users } from 'lucide-react';
import { cohortRange, formatPrice, formatSessionDate, getAvailability, Lang, nextCohortText, sortedCourses } from '@/data/courses';
import { trackCheckoutIntent } from '@/lib/track';

const copy = {
  en: {
    open: 'Booking open',
    waitlist: 'Waitlist open',
    startsIn: (weeks: number) => (weeks === 1 ? 'starts next week' : `starts in ${weeks} weeks`),
    book: 'Book now',
    join: 'Join the waitlist',
    explore: 'Explore programme',
    with: 'with',
  },
  de: {
    open: 'Buchung offen',
    waitlist: 'Warteliste offen',
    startsIn: (weeks: number) => (weeks === 1 ? 'Start nächste Woche' : `Start in ${weeks} Wochen`),
    book: 'Jetzt buchen',
    join: 'Auf die Warteliste',
    explore: 'Programm ansehen',
    with: 'mit',
  },
};

const CourseCatalog = ({ lang = 'en' }: { lang?: Lang }) => {
  const t = copy[lang];
  const courses = useCourses();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {sortedCourses(courses).map((course) => {
        const availability = getAvailability(course);
        const isOpen = availability.mode === 'open';
        const path = course.path[lang];

        return (
          <article
            key={course.id}
            className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
          >
            <Link to={path} className="relative block h-64 overflow-hidden" tabIndex={-1} aria-hidden="true">
              <img
                src={course.instructor.photo}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-[center_22%] transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/90 via-[#0b1f33]/20 to-transparent" />
              <span
                className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow"
                style={{ backgroundColor: isOpen ? course.accent : 'rgba(11,31,51,0.85)' }}
              >
                {isOpen ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> : <BellRing className="h-3.5 w-3.5" />}
                {course.status === 'pending' ? course.format[lang] : isOpen ? t.open : course.status === 'sold_out' ? nextCohortText(course,lang) : t.waitlist}
              </span>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-sm text-white/75">
                  {t.with} {course.instructor.name}
                </p>
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-6 md:p-7">
              <h3 className="text-2xl font-black leading-tight text-slate-900">
                <Link to={path} className="hover:underline">
                  {course.title[lang]}
                </Link>
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600">{course.tagline[lang]}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 shrink-0 text-slate-400" />
                  {isOpen && availability.cohort ? (
                    <span>
                      <span className="font-semibold text-slate-900">{cohortRange(availability.cohort, lang)}</span>
                      {availability.weeksToStart ? ` · ${t.startsIn(availability.weeksToStart)}` : ''}
                    </span>
                  ) : (
                    nextCohortText(course, lang)
                  )}
                </li>
                {isOpen && availability.cohort && (
                  <li className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 shrink-0 text-slate-400" />
                    {availability.cohort.rhythm[lang]}
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0 text-slate-400" />
                  {course.format[lang]}
                </li>
              </ul>

              {isOpen && availability.cohort && availability.cohort.sessions.length > 0 && (
                <ol className="mt-5 grid grid-cols-4 gap-2">
                  {availability.cohort.sessions.map((session, index) => (
                    <li
                      key={session.date}
                      title={session.title[lang]}
                      className="flex flex-col items-center rounded-xl border border-slate-200 py-2"
                    >
                      <span className="text-[0.6rem] font-black uppercase tracking-widest" style={{ color: course.accent }}>
                        {formatSessionDate(session.date, lang, 'month')}
                      </span>
                      <span className="text-xl font-black leading-none text-slate-900">
                        {formatSessionDate(session.date, lang, 'day')}
                      </span>
                      <span className="mt-1 text-[0.65rem] font-semibold text-slate-400">
                        Session {index + 1}
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                {isOpen && course.price ? (
                  <p className="text-3xl font-black text-slate-900">
                    {formatPrice(course.price.amount, lang)}
                    {course.price.compareAt && (
                      <span className="ml-2 text-base font-medium text-slate-400 line-through">
                        {formatPrice(course.price.compareAt, lang)}
                      </span>
                    )}
                  </p>
                ) : (
                  <span />
                )}
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={path}
                    className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
                  >
                    {t.explore}
                  </Link>
                  {isOpen && course.checkoutUrl && course.price ? (
                    <a
                      href={course.checkoutUrl}
                      data-cta={`catalog_checkout_${course.id}`}
                      onClick={() =>
                        trackCheckoutIntent({ value: course.price!.amount, item_id: course.id, cta: `catalog_${course.id}` })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-110"
                      style={{ backgroundColor: course.accent }}
                    >
                      {t.book} <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to={`${path}#book`}
                      data-cta={`catalog_waitlist_${course.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
                    >
                      {course.status === 'pending' ? nextCohortText(course, lang) : t.join} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default CourseCatalog;
