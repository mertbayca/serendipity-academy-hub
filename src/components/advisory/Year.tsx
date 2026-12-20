import { useState } from 'react';
import { Check, MessageCircle, MessagesSquare, Target } from 'lucide-react';
import { programme } from './programme';

const symbols = [MessageCircle, MessagesSquare, Target];

export default function Year({ de }: { de: boolean }) {
  const { steps, speed } = programme(de);
  const [personal, setPersonal] = useState(true);

  return (
    <>
      <section id="how-it-works" className="mm-pad bg-slate-50">
        <div className="mm-wrap">
          <div className="mm-center">
            <p className="mm-label">{de ? 'Ein Jahr im Überblick' : 'Your year at a glance'}</p>
            <h2>{de ? 'Ein Circle. Ein Jahr. Zeit für Tiefe.' : 'One Circle. One year. Serious depth.'}</h2>
            <p>
              {de
                ? 'Fünf Peers und ein Chair lernen dich und deine Entscheidungen kennen. Ihr nehmt euch dafür jeden Monat sechs Stunden Zeit.'
                : 'Five peers and one Chair get to know the context behind your decisions. You set aside six hours every month to work together.'}
            </p>
          </div>
          <dl className="mm-numbers">
            {[
              [6, de ? 'Mitglieder' : 'members'],
              [1, 'Chair'],
              [12, 'Deep Dives'],
              [24, de ? 'Einzelcoachings' : '1:1 coaching sessions'],
            ].map(([n, label]) => (
              <div key={n}>
                <dt>{label}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
          <div id="monthly-rhythm" className="mm-month">
            <h3>
              {de
                ? 'Zwei Stunden für dich. Vier mit dem Circle.'
                : 'Two hours for you. Four hours with the Circle.'}{' '}
              <span>{de ? 'Jeden Monat.' : 'Every month.'}</span>
            </h3>
            <ol>
              {steps.map(([verb, label, duration, detail], i) => {
                const Icon = symbols[i];
                return (
                  <li key={verb}>
                    <div className="mm-step">
                      <Icon aria-hidden size={24} />
                    </div>
                    <h4>{verb}</h4>
                    <strong>
                      {label} · {duration}
                    </strong>
                    <p>{detail}</p>
                  </li>
                );
              })}
            </ol>
            <div className="mm-total">
              <strong>{de ? '72 Stunden im Jahr' : '72 hours across the year'}</strong>
              <div aria-hidden="true">
                <span />
              </div>
              <span>{de ? '24 im Einzelcoaching' : '24 in private coaching'}</span>
              <span>{de ? '48 im Circle' : '48 with your Circle'}</span>
            </div>
          </div>
        </div>
      </section>
      <section id="deep-dives" className="mm-night mm-pad">
        <div className="mm-wrap mm-columns">
          <div>
            <p className="mm-label">12 Deep Dives</p>
            <h2>{de ? 'Vier Stunden für deine Frage.' : 'The room becomes yours.'}</h2>
            <p>
              {de
                ? 'Zweimal im Jahr bringst du eine wichtige Entscheidung in den Circle. Bei den anderen zehn Treffen berätst du eines der anderen Mitglieder.'
                : 'Twice during the year, five experienced peers and your Chair spend four hours on your question. In the other ten sessions, you advise someone else.'}
            </p>
            <div className="mm-toggle" role="group" aria-label={de ? 'Deine Rolle' : 'Your role'}>
              {[true, false].map((mine) => (
                <button
                  type="button"
                  key={String(mine)}
                  aria-pressed={personal === mine}
                  onClick={() => setPersonal(mine)}
                >
                  {mine ? (de ? '2 eigene Fragen' : '2 of your own') : de ? '10 als Peer' : '10 as a peer'}
                </button>
              ))}
            </div>
          </div>
          <div className="mm-dive" aria-live="polite">
            <div className="mm-sessions" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} data-lit={i < 2 === personal}>
                  <Check />
                </span>
              ))}
            </div>
            <div className="mm-tally">
              <b>{personal ? 2 : 10}</b>
              <h3>
                {personal
                  ? de
                    ? 'persönliche Deep Dives'
                    : 'personal Deep Dives'
                  : de
                    ? 'andere Herausforderungen'
                    : 'other challenges'}
              </h3>
            </div>
            <p>
              {personal
                ? de
                  ? 'Dein Chair hilft dir vorab, die Frage zu schärfen. Nach dem Treffen entscheidest du im Coaching, was du umsetzen möchtest.'
                  : 'Your Chair helps you frame the question before the session. Afterwards, you work out what to do next and how to check whether it worked.'
                : de
                  ? 'Beim Nachdenken über den Wachstumskurs einer Gründerin entdeckst du vielleicht, wo dein eigenes Team an seine Grenzen kommt.'
                  : 'A founder’s dilemma about growth might help you spot where your own team is stretched. A conflict between partners may reveal something about your own values.'}
            </p>
          </div>
        </div>
      </section>
      <section id="speed-methodology" className="mm-pad">
        <div className="mm-wrap mm-columns">
          <div>
            <p className="mm-label">{de ? 'Die ISA SPEED-Methode' : 'The ISA SPEED method'}</p>
            <h2>
              {de
                ? 'Vertrauen für Offenheit. Vielfalt für Widerspruch.'
                : 'Safe enough to be honest. Diverse enough to challenge you.'}
            </h2>
            <p>
              {de
                ? 'Die entscheidende Perspektive kommt manchmal von jemandem, den du nie gefragt hättest. SPEED hilft Menschen mit ganz unterschiedlichen Erfahrungen, voneinander zu lernen.'
                : 'The perspective you need may come from the person you would never have thought to ask. SPEED helps people from different industries and disciplines learn from each other.'}
            </p>
          </div>
          <dl className="mm-speed">
            {speed.map((item) => (
              <div key={item.title}>
                <dt>
                  <span aria-hidden="true">{item.letter}</span>
                  {item.title}
                </dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
