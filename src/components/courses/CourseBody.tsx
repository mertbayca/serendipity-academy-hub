import { type ReactNode, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowDown, ArrowLeft, ArrowRight, Check, Clock3, Star } from 'lucide-react';
import { getAvailability, type Course, type Lang } from '@/data/courses';
import CourseBookingPanel from '@/components/booking/CourseBookingPanel';
import CourseNav from './CourseNav';
import CourseModules, { type Module } from './CourseModules';
import { DetailArt, CourseWave } from './CourseArt';
import innovationPortrait from '../../../assets/ingeborg2.png';
import './body.css';

type Perspective = { title: string; intro: string; heading: string; points: string[]; summary: string[] };
type Review = { name: string; quote: string; role?: string; portrait?: string };
type Content = {
  introduction: string[];
  details: { heading: string; body: string }[];
  perspectives?: Perspective[];
  modules: Module[];
  topics: string[];
  outcomes: string[];
  outcomeTitle: string;
  reviews?: Review[];
  biography: ReactNode;
  credentials: string[];
  includes: string[];
  includesTitle: string;
};

function Perspectives({ items, de }: { items: Perspective[]; de: boolean }) {
  const labels = de ? ['Die Herausforderung', 'Lernziele'] : ['The challenge', 'What you’ll learn'];
  return (
    <section className="course-perspectives">
      <Tabs.Root className="course-width" defaultValue="0">
        <Tabs.List aria-label={de ? 'Kursziele' : 'Course focus'}>
          {labels.map((label, i) => <Tabs.Trigger key={label} value={String(i)}>{label}</Tabs.Trigger>)}
        </Tabs.List>
        {items.map((item, i) => (
          <Tabs.Content forceMount key={item.title} value={String(i)}>
            <div>
              <h2>{item.title}</h2>
              <p>{item.intro}</p>
              {item.summary.map(line => <p key={line}>{line}</p>)}
            </div>
            <div>
              <h3>{item.heading}</h3>
              <ol>{item.points.map((point, n) => (
                <li key={point}>
                  <span aria-hidden="true">{i === 0 ? String(n + 1).padStart(2, '0') : <Check size={19} />}</span>
                  {point}
                </li>
              ))}</ol>
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}

function Reviews({ reviews, de }: { reviews: Review[]; de: boolean }) {
  const [index, setIndex] = useState(0);
  const current = reviews[index];
  return (
    <section className="course-reviews">
      <div className="course-width">
        <div>
          <h2 className="course-label">{de ? 'Stimmen zum Kurs' : 'Participant stories'}</h2>
          {current.portrait && (
            <div className="review-stars" aria-label={de ? '5 von 5 Sternen' : '5 out of 5 stars'}>
              {[1, 2, 3, 4, 5].map(i => <Star size={18} key={i} fill="currentColor" aria-hidden="true" />)}
            </div>
          )}
          {reviews.length > 1 && (
            <div className="review-controls">
              <button type="button" onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}
                aria-label={de ? 'Vorherige Stimme' : 'Previous testimonial'}><ArrowLeft size={18} /></button>
              <span>{index + 1} / {reviews.length}</span>
              <button type="button" onClick={() => setIndex((index + 1) % reviews.length)}
                aria-label={de ? 'Nächste Stimme' : 'Next testimonial'}><ArrowRight size={18} /></button>
            </div>
          )}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <figure key={current.name}>
            <blockquote>{de ? '„' : '“'}{current.quote}{de ? '“' : '”'}</blockquote>
            <figcaption>
              {current.portrait && <img src={current.portrait} alt="" loading="lazy" />}
              <span><strong>{current.name}</strong>{current.role || (de ? 'Kursteilnehmer/in' : 'Program participant')}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function CourseBody({ course, lang, content }: { course: Course; lang: Lang; content: Content }) {
  const de = lang === 'de';
  const { instructor } = course;
  const { cohort } = getAvailability(course);
  const [first, ...last] = instructor.name.split(' ');
  return (
    <main className="course-body" lang={lang}>
      <CourseNav course={course} lang={lang} />
      <section id="overview" className="course-width">
        <div className="course-overview">
          <div>
            <p className="course-label">{de ? 'Kursüberblick' : 'Course overview'}</p>
            <h2>{content.introduction[0]}</h2>
          </div>
          <div>
            {content.introduction.slice(1).map(line => <p key={line}>{line}</p>)}
            {cohort && <p className="course-time"><Clock3 size={18} aria-hidden="true" />{cohort.rhythm[lang]}</p>}
            <a href="#modules">{de ? 'Kursmodule ansehen' : 'View course modules'} <ArrowDown aria-hidden="true" size={17} /></a>
          </div>
        </div>
        <div className="course-attributes">
          {content.details.map(({ heading, body }, i) => (
            <div key={heading}>
              <DetailArt index={i} />
              <h3>{heading}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      {content.perspectives && <Perspectives items={content.perspectives} de={de} />}
      <CourseModules course={course} modules={content.modules} topics={content.topics} lang={lang} />
      <section id="outcomes" className="course-results">
        <div className="course-width">
          <div>
            <p className="course-label">{de ? 'Ergebnisse' : 'Outcomes'}</p>
            <h2>{content.outcomeTitle}</h2>
            <CourseWave />
          </div>
          <ul>{content.outcomes.map(item => <li key={item}><Check size={21} aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </section>
      {content.reviews && <Reviews reviews={content.reviews} de={de} />}
      <section id="instructor" className="course-profile course-width">
        <div className="profile-photo">
          <img src={course.id === 'innovation' ? innovationPortrait : instructor.photo} alt={instructor.name} loading="lazy" />
        </div>
        <div>
          <p className="course-label">{de ? 'Ihre Kursleiterin' : 'Your instructor'}</p>
          <h2 className="course-heading">{first} <em>{last.join(' ')}</em></h2>
          {content.credentials.map(line => <p className="course-role" key={line}>{line}</p>)}
          <p className="course-bio">{content.biography}</p>
        </div>
      </section>
      <CourseBookingPanel courseId={course.id} lang={lang} includes={content.includes} includesTitle={content.includesTitle} />
    </main>
  );
}
