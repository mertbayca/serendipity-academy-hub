import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, ChevronDown } from 'lucide-react';
import { bookingCta, formatPrice, getAvailability, type Course, type Lang } from '@/data/courses';
import { scrollToBooking } from '@/components/booking/useCourses';

const links = [
  { id: 'overview', en: 'Overview', de: 'Überblick' },
  { id: 'modules', en: 'Modules', de: 'Module' },
  { id: 'outcomes', en: 'Outcomes', de: 'Ergebnisse' },
  { id: 'instructor', en: 'Instructor', de: 'Kursleitung' },
  { id: 'book', en: 'Registration', de: 'Anmeldung' },
];

export default function CourseNav({ course, lang }: { course: Course; lang: Lang }) {
  const [active, setActive] = useState('overview');
  const label = lang === 'de' ? 'Kursabschnitte' : 'Course sections';
  const open = getAvailability(course).mode === 'open';
  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 142).pop();
      setActive(current?.id ?? 'overview');
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const hash = window.location.hash.slice(1);
    if (hash !== 'book') sections.find(el => el?.id === hash)?.scrollIntoView();
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <nav className="course-nav" aria-label={label}>
      <div className="course-width">
        <div className="course-links">
          {links.slice(0, -1).map(link => (
            <a key={link.id} href={'#' + link.id} aria-current={active === link.id ? 'location' : undefined}>
              {link[lang]}
            </a>
          ))}
        </div>
        <label className="course-jump">
          <select aria-label={label} value={active} onChange={e => { window.location.hash = e.target.value; }}>
            {links.map(link => <option key={link.id} value={link.id}>{link[lang]}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
        {open && course.price && <span>{formatPrice(course.price.amount, lang)}</span>}
        {active === 'book' ? (
          <a className="course-return" href="#course-top">
            {lang === 'de' ? 'Nach oben' : 'Back to top'} <ArrowUp aria-hidden="true" size={16} />
          </a>
        ) : (
          <button type="button" onClick={scrollToBooking}>
            {bookingCta(course, lang)} <ArrowRight aria-hidden="true" size={16} />
          </button>
        )}
      </div>
    </nav>
  );
}
