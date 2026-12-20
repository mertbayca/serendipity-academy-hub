import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import conversationLarge from '@/assets/mastermind/conversation-1800.webp';
import conversationSmall from '@/assets/mastermind/conversation-900.webp';
import tableLarge from '@/assets/mastermind/table-1600.webp';
import tableSmall from '@/assets/mastermind/table-900.webp';
import founderPortrait from '@/assets/mastermind/founder-740.webp';
import founderAvatar from '@/assets/mastermind/founder-180.webp';
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  LockKeyhole,
  MessagesSquare,
  UserRoundCheck,
  UsersRound,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import SiteFrame from '@/components/advisory/SiteFrame';
import Year from '@/components/advisory/Year';
import { EXAMPLE_CONTRIBUTORS, programme } from '@/components/advisory/programme';
import { track } from '@/lib/track';

const facts = [CalendarDays, UsersRound, MessagesSquare, UserRoundCheck];
const totals = [12, 6, 12, 24];

export default function Mastermind({ de = false }: { de?: boolean }) {
  const t = programme(de);
  const [topic, setTopic] = useState(0);
  const { search } = useLocation();
  const apply = (source: string) => (
    <Button asChild size="lg" className="mm-button">
      <Link
        to={{ pathname: de ? '/mastermind/apply/de' : '/mastermind/apply', search }}
        state={{ source }}
        data-cta={source + '_apply_circle'}
        onClick={() => track('mastermind_enquiry_open', { source, page_path: location.pathname })}
      >
        {t.apply}
        <ArrowRight aria-hidden />
      </Link>
    </Button>
  );

  return (
    <SiteFrame de={de}>
      <section id="hero" className="mm-hero mm-night">
        <div className="mm-wrap mm-lead">
          <div>
            <p className="mm-label">ISA Mastermind</p>
            <h1>
              {de ? 'Dein persönlicher' : 'Your Personal'}{' '}
              <span className="hero-text-gradient">{de ? 'Beirat.' : 'Advisory Circle.'}</span>
            </h1>
            <p className="mm-intro">{t.intro}</p>
            <div className="mm-actions">
              {apply('hero')}
              <a href="#how-it-works" data-cta="hero_explore_how_it_works">
                {de ? 'So funktioniert es' : 'Explore how it works'} <ArrowDown size={17} aria-hidden />
              </a>
            </div>
            <p className="mm-hint">
              {de
                ? 'Zum Start ein persönliches Gespräch von 20 Minuten.'
                : 'Start with a 20-minute personal conversation.'}
            </p>
          </div>
          <figure>
            <img
              src={conversationLarge}
              width="1800"
              height="1013"
              srcSet={`${conversationSmall} 900w, ${conversationLarge} 1800w`}
              sizes="(max-width: 820px) 94vw, 42vw"
              alt={
                de
                  ? 'Teilnehmende im Gespräch bei einer ISA-Veranstaltung'
                  : 'Participants sharing a laugh during a discussion at an ISA event'
              }
            />
          </figure>
          <dl className="mm-facts">
            {facts.map((Icon, i) => (
              <div key={t.facts[i]}>
                <dt>
                  <Icon aria-hidden />
                  {t.facts[i]}
                </dt>
                <dd>{totals[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="tension" className="mm-wrap mm-pad mm-columns">
        <h2>
          {de ? (
            <>
              Du triffst die Entscheidung. <span>Wer hinterfragt sie?</span>
            </>
          ) : (
            <>
              When the decision is yours, <span>who challenges your thinking?</span>
            </>
          )}
        </h2>
        <div>
          <p>
            {de
              ? 'Dein Team erwartet Orientierung. Dein Unternehmen braucht Entscheidungen. Wo kannst du laut über die Fragen nachdenken, auf die du selbst noch keine Antwort hast?'
              : 'Your team expects direction. Your organisation expects decisions. Your stakeholders expect confidence. Where do you take the questions you can’t answer yet?'}
          </p>
          <p>
            {de
              ? 'Dein persönlicher Beirat kennt deinen Alltag und ist unabhängig von deiner Organisation. Hier kannst du auch schwierige Annahmen prüfen.'
              : 'Your Personal Advisory Circle knows your work and sits outside your organisation. You can think out loud with people who will question your assumptions.'}
          </p>
        </div>
      </section>

      <Year de={de} />

      <section id="chair" className="mm-pad bg-slate-50">
        <div className="mm-wrap">
          <div className="mm-chair">
            <img
              loading="lazy"
              src={founderPortrait}
              width="740"
              height="740"
              alt="Elisabeth Drzaic-Lang"
            />
            <div>
              <p className="mm-label">{de ? 'Dein Chair' : 'Your Chair'}</p>
              <h2>{de ? 'Ein Chair für das ganze Jahr.' : 'One Chair. The whole journey.'}</h2>
              <p>
                {de
                  ? 'Dein Chair stellt den Circle zusammen, schafft Vertrauen, moderiert jeden Deep Dive und coacht dich zweimal im Monat persönlich.'
                  : 'Your Chair brings the Circle together, builds trust, facilitates every Deep Dive and coaches you privately twice a month. The same person follows your decisions from one month to the next.'}
              </p>
              <h3>Elisabeth Drzaic-Lang</h3>
              <p>
                {de
                  ? 'Die ISA-Gründerin und Executive Coach kennt als ehemalige Global Marketing Director die Arbeit mit internationalen Marken. Im Erstgespräch klärt sie mit dir, welcher Chair und welcher Circle zu dir passen.'
                  : 'ISA’s founder is an executive coach and former global marketing director with experience in consumer goods and luxury brands. In your first conversation, Elisabeth helps you explore which Chair and Circle would suit you.'}
              </p>
            </div>
          </div>
          <div className="mm-guests">
            <h3>{de ? 'Fachwissen, wenn du es brauchst' : 'Expertise when it matters'}</h3>
            <p>
              {de
                ? 'Je nach Thema und Verfügbarkeit kann dein Chair Fachleute aus dem ISA-Netzwerk einladen.'
                : 'Your Chair can invite specialists from the ISA network when a question calls for it, subject to availability.'}
            </p>
            <ul>
              {EXAMPLE_CONTRIBUTORS.map((person, i) => (
                <li key={person.name}>
                  <img loading="lazy" src={person.image} alt="" width="56" height="56" />
                  <div>
                    <strong>{person.name}</strong>
                    <span>
                      {de
                        ? ['KI und Verantwortung', 'Innovation und Transformation', 'Ethik und Führung'][i]
                        : person.domain}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="fit" className="mm-pad mm-wrap mm-columns">
        <div>
          <p className="mm-label">{de ? 'Für wen' : 'Who it’s for'}</p>
          <h2>{de ? 'Passt der Circle zu dir?' : 'Is this your kind of room?'}</h2>
          <p>
            {de
              ? 'Ob du ein Unternehmen gründest, einen Bereich leitest oder ein Team führst, entscheidend ist, was du einbringst.'
              : 'You might be a founder, an executive or an experienced leader of a team or function. Your mindset matters more than your title.'}
          </p>
        </div>
        <ul className="mm-list">
          {t.fit.map((line) => (
            <li key={line}>
              <Check aria-hidden />
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section id="curation" className="mm-pad mm-night">
        <div className="mm-wrap mm-columns">
          <div>
            <p className="mm-label">{de ? 'Die Auswahl' : 'How we match'}</p>
            <h2>{de ? 'Sechs Menschen. Nie zufällig.' : 'Six people. Never random.'}</h2>
            <p>
              {de
                ? 'Wir besprechen Ziele, Erfahrung, zeitliche Verfügbarkeit und mögliche Interessenkonflikte. Mit PrinciplesYou lernen wir deine Denkweise kennen und bringen Menschen zusammen, die sich ergänzen.'
                : 'We discuss your goals, experience, time commitment and potential competitive conflicts. PrinciplesYou helps us understand how you think and find peers whose perspectives complement yours.'}
            </p>
            <div className="mm-confidential">
              <LockKeyhole aria-hidden />
              <p>
                {de
                  ? 'Alle Mitglieder verpflichten sich zur Vertraulichkeit. Persönliche und betriebliche Informationen bleiben im Circle, sofern nichts anderes ausdrücklich vereinbart ist.'
                  : 'Every member commits to confidentiality. Personal and organisational information stays within the Circle unless explicitly agreed otherwise.'}
              </p>
            </div>
          </div>
          <img
            loading="lazy"
            className="mm-table"
            src={tableLarge}
            width="1600"
            height="900"
            srcSet={`${tableSmall} 900w, ${tableLarge} 1600w`}
            sizes="(max-width: 820px) 94vw, 45vw"
            alt={
              de
                ? 'Austausch am Tisch bei einer ISA-Veranstaltung'
                : 'A roundtable discussion at an ISA gathering'
            }
          />
        </div>
      </section>

      <section id="curriculum" className="mm-wrap mm-pad mm-center">
        <p className="mm-label">{de ? 'Beispielfragen' : 'Inside a Deep Dive'}</p>
        <h2>{de ? 'Deine Fragen bestimmen die Agenda.' : 'Your real questions become the curriculum.'}</h2>
        <p>
          {de
            ? 'Es gibt keinen festen Lehrplan. Wähle ein Thema und entdecke eine Frage für deinen Circle.'
            : 'There’s no fixed syllabus. Choose a topic to see a question you could bring to the Circle.'}
        </p>
        <div className="mm-topics" role="group" aria-label={de ? 'Themen' : 'Topics'}>
          {t.cases.map(([name], i) => (
            <button type="button" key={name} aria-pressed={i === topic} onClick={() => setTopic(i)}>
              {name}
            </button>
          ))}
        </div>
        <blockquote aria-live="polite">
          {de ? '„' : '“'}
          {t.cases[topic][1]}
          {de ? '“' : '”'}
        </blockquote>
      </section>

      <section id="investment" className="mm-pad bg-slate-50">
        <div className="mm-wrap">
          <div className="mm-center">
            <p className="mm-label">{de ? 'Investition' : 'Investment'}</p>
            <h2>{de ? 'Was ist eine bessere Entscheidung wert?' : 'What is one better decision worth?'}</h2>
          </div>
          <div className="mm-offer">
            <div className="mm-night">
              <h3>Founding Circle</h3>
              <p>{de ? 'Geplanter Preis für 12 Monate' : 'Proposed rate for 12 months'}</p>
              <strong>{t.price}</strong>
              <p>{de ? 'pro Person · maximal sechs Plätze' : 'per person · up to six places'}</p>
              <p>
                {de ? 'Geplanter regulärer Preis' : 'Planned future rate'} · {t.future}
              </p>
              {apply('investment')}
            </div>
            <div>
              <h3>{de ? 'Dein Jahr im Circle' : 'What your year includes'}</h3>
              <ul className="mm-list">
                {t.included.map((item) => (
                  <li key={item}>
                    <Check aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                {de
                  ? 'Wir klären Termine, Steuern, Reiseaufwand und Zahlungsbedingungen vor deiner Zusage.'
                  : 'We confirm dates, tax, travel costs and payment terms before you commit.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="personal-invitation" className="mm-pad mm-wrap mm-center">
        <img
          loading="lazy"
          src={founderAvatar}
          width="88"
          height="88"
          className="rounded-full mx-auto mb-6"
          alt="Elisabeth Drzaic-Lang"
        />
        <h2>{de ? 'Noch unsicher?' : 'Not sure if this is your room?'}</h2>
        <p>
          {de
            ? 'Erzähl mir, was dich gerade beschäftigt. In 20 Minuten finden wir gemeinsam heraus, ob der Circle zu dir passt. Ganz unverbindlich.'
            : 'Tell me what you’re navigating. Ask every question you have. Let’s take 20 minutes to explore whether the Circle feels right for you. No pitch. No obligation.'}
        </p>
        <strong className="block mt-4 mb-7">Elisabeth Drzaic-Lang</strong>
        {apply('invitation')}
      </section>

      <section id="faq" className="mm-wrap mm-pad mm-faq">
        <h2>{de ? 'Häufige Fragen' : 'Frequently asked questions'}</h2>
        <Accordion type="single" collapsible>
          {t.faq.map(({ q, a }, index) => (
            <AccordionItem key={q} value={String(index)}>
              <AccordionTrigger className="text-left font-semibold gap-4 py-5">{q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-slate-600">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </SiteFrame>
  );
}
