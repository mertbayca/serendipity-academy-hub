import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Clock3, Laptop, Ticket } from 'lucide-react';
import { origin } from '@/seo/routes';
import { bookingSchema, bookingCta, formatPrice, getAvailability, nextCohortText, type Course, type Lang } from '@/data/courses';
import { scrollToBooking } from '@/components/booking/useCourses';
import raquelPortrait from '../../../assets/raquel2.png';
import './course.css';

type CourseHeroProps = {
  course: Course;
  lang: Lang;
  title: string;
  emphasis: string;
  subtitle: string;
};

function CourseFacts({ course, lang }: Pick<CourseHeroProps, 'course' | 'lang'>) {
  const de = lang === 'de';
  const { cohort } = getAvailability(course);
  const fee = cohort && course.price && formatPrice(course.price.amount, lang);
  const facts = [
    {
      icon: CalendarDays,
      label: de ? 'Nächste Kohorte' : 'Next cohort',
      value: nextCohortText(course, lang),
    },
    {
      icon: Laptop,
      label: 'Format',
      value: 'Live online',
    },
    {
      icon: Clock3,
      label: de ? 'Dauer' : 'Duration',
      value: course.sessionTitles.length + (de ? ' × 60 Minuten' : ' × 60 minutes'),
    },
    {
      icon: Ticket,
      label: fee ? (de ? 'Kursgebühr' : 'Course fee') : (de ? 'Anmeldung' : 'Registration'),
      value: course.status === 'pending' ? 'Online' : fee || (de ? 'Warteliste offen' : 'Waitlist open'),
    },
  ];
  return (
    <div className="course-facts">
      <dl className="course-width">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt><Icon aria-hidden="true" strokeWidth={1.55} />{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function CourseHero({ course, lang, title, emphasis, subtitle }: CourseHeroProps) {
  const de = lang === 'de';
  const { instructor, id } = course;
  const role = id === 'innovation' ? 'Senior Innovation Advisor, Agent21' : instructor.role[lang];
  return (
    <header id="course-top" className="course-hero" lang={lang}>
      {de && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title.de,
          description: course.tagline.de,
          url: origin + course.path.de,
          inLanguage: 'de',
          provider: { '@type': 'EducationalOrganization', name: 'Innovators Serendipity Academy', url: origin },
          ...bookingSchema(course),
        }).replace(/</g, '\\u003c') }} />
      )}
      <div className="course-stage">
        <div className="course-width course-layout">
          <div className="course-copy">
            <p className="course-label">{de ? 'Live-Online-Kurs' : 'Live online course'}</p>
            <h1>{title} <em>{emphasis}</em></h1>
            <p className="course-subtitle">{subtitle}</p>
            <div className="course-actions">
              <button type="button" onClick={scrollToBooking}>
                {bookingCta(course, lang)} <ArrowRight aria-hidden="true" size={19} />
              </button>
              <a href="#overview">{de ? 'Kurs entdecken' : 'Explore the course'} <ArrowDown aria-hidden="true" size={17} /></a>
            </div>
          </div>
          <div className="course-portrait">
            <svg className="course-orbits" aria-hidden="true" viewBox="0 0 500 500" fill="none" stroke="currentColor">
              {Array.from({ length: 19 }, (_, i) => (
                <ellipse key={i} cx="250" cy="250" rx={305 + i * 4} ry={226 + i * 2.5}
                  transform={`rotate(${-65 + i * 2.9} 250 250)`} />
              ))}
            </svg>
            <img src={id === 'ai' ? raquelPortrait : instructor.photo} alt={instructor.name} fetchPriority="high" />
            <a className="course-byline" href="#instructor">
              <span>
                <small>{de ? 'Ihre Kursleiterin' : 'Your instructor'}</small>
                <strong>{instructor.name}</strong>
                {role}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <CourseFacts course={course} lang={lang} />
    </header>
  );
}
