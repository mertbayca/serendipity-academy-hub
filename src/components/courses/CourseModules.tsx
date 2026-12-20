import { useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Clock3, PencilLine } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { scrollToBooking } from '@/components/booking/useCourses';
import { bookingCta, formatPrice, formatSessionDate, formatTimes, getAvailability, type Course, type Lang } from '@/data/courses';
import { trackCheckoutIntent } from '@/lib/track';

export type Module = { teaching: string[]; practical: string[] };

export default function CourseModules({ course, lang, modules, topics }: {
  course: Course;
  lang: Lang;
  modules: Module[];
  topics: string[];
}) {
  const [selected, select] = useState('0');
  const browser = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  function changeLesson(value: string) {
    select(value);
    // A sticky tab can be clicked after the beginning of a long lesson has scrolled away.
    if (browser.current && browser.current.getBoundingClientRect().top < 120) {
      browser.current.scrollIntoView({ block: 'start' });
    }
  }
  const de = lang === 'de';
  const sessions = getAvailability(course).cohort?.sessions;
  const headings = de
    ? course.id === 'innovation' ? ['Theorie', 'Praxis'] : ['Unterricht', 'Praxis']
    : ['Teaching', 'Practical'];
  const label = de ? 'Modul' : 'Module';
  return (
    <section id="modules" className="course-curriculum">
      <div className="course-width">
        <p className="course-label">{de ? 'Kursprogramm' : 'Curriculum'}</p>
        <h2 className="course-heading">{de ? <>Die <em>Module</em></> : <>Course <em>modules</em></>}</h2>
        <Tabs.Root ref={browser} value={selected} onValueChange={changeLesson} className="course-browser" orientation={mobile ? 'horizontal' : 'vertical'}>
          <Tabs.List aria-label={de ? 'Kursmodule' : 'Course modules'}>
            {modules.map((_, i) => (
              <Tabs.Trigger key={i} value={String(i)} aria-label={`${label} ${i + 1} · ${course.sessionTitles[i][lang]}`}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{course.sessionTitles[i][lang]}</strong>
                <ArrowRight size={19} aria-hidden="true" />
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {modules.map((module, i) => {
            const session = sessions?.[i];
            const single = session?.single;
            const number = i + 1;
            return (
              <Tabs.Content forceMount key={i} value={String(i)}>
                <div className="module-index">
                  {label} {String(number).padStart(2, '0')} / {String(modules.length).padStart(2, '0')}
                  <span><Clock3 size={15} aria-hidden="true" /> 60 min</span>
                </div>
                <h3>{course.sessionTitles[i][lang]}</h3>
                {session && (
                  <p className="module-date"><CalendarDays size={18} aria-hidden="true" />
                    {formatSessionDate(session.date, lang, 'long')} · {formatTimes(session.times, lang, session.date)}
                  </p>
                )}
                <div className="module-content">
                  {[module.teaching, module.practical].map((points, column) => {
                    const Icon = column === 0 ? BookOpen : PencilLine;
                    return (
                      <div key={headings[column]}>
                        <h4><Icon size={19} aria-hidden="true" />{headings[column]}
                          {course.id !== 'ethics' && <small>30 min</small>}
                        </h4>
                        <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
                      </div>
                    );
                  })}
                </div>
                <div className="module-actions">
                  <button type="button" onClick={scrollToBooking}>
                    {bookingCta(course, lang)} <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  {single && (
                    <a
                      href={single.checkoutUrl}
                      data-cta={`module_single_${number}`}
                      onClick={() => trackCheckoutIntent({
                        value: single.price,
                        item_id: `${course.id}-session-${number}`,
                        cta: `module_accordion_${number}`,
                      })}
                    >
                      {de ? `Nur Modul ${number} buchen` : `Book Module ${number} only`} · {formatPrice(single.price, lang)}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  )}
                </div>
                {mobile && number < modules.length && (
                  <button
                    className="module-next"
                    type="button"
                    onClick={() => {
                      changeLesson(String(number));
                      browser.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[number]?.focus({ preventScroll: true });
                    }}
                  >
                    {de ? 'Nächstes Modul' : 'Next module'} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </Tabs.Content>
            );
          })}
        </Tabs.Root>
        <div className="course-topics">
          <h3>{de ? 'Themen' : 'Topics'}</h3>
          <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
