import { Link, useLocation } from 'react-router-dom';
import founderAvatar from '@/assets/mastermind/founder-180.webp';
import { ArrowLeft } from 'lucide-react';
import SiteFrame from '@/components/advisory/SiteFrame';
import { MastermindEnquiryForm } from '@/components/MastermindEnquiryForm';

export default function MastermindApply() {
  const { pathname, search, state } = useLocation();
  const de = pathname.replace(/\/$/, '').endsWith('/de');
  const steps = de
    ? [
        'Elisabeth schlägt dir per E-Mail einen Termin für ein 20-minütiges Gespräch vor.',
        'Ihr besprecht deine Ziele und prüft gemeinsam, welche Denkweisen, Peers und welcher Chair zu dir passen.',
        'Erst wenn es für beide Seiten passt, entscheidest du über die Teilnahme und die Zahlung.',
      ]
    : [
        'Elisabeth emails you to arrange a 20-minute conversation.',
        'You talk about your goals and explore which peers and Chair would suit you. PrinciplesYou helps us understand how you think.',
        'You only commit and pay once we’ve found a match that works for both sides.',
      ];
  return (
    <SiteFrame de={de} application>
      <section className="mm-apply mm-wrap">
        <Link
          to={{ pathname: de ? '/mastermind/de' : '/mastermind', search }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:underline mb-9"
        >
          <ArrowLeft size={17} aria-hidden /> {de ? 'Zurück zum ISA Mastermind' : 'Back to ISA Mastermind'}
        </Link>
        <div className="mm-columns">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={founderAvatar}
                width="72"
                height="72"
                alt=""
                className="rounded-full"
              />
              <div>
                <strong>Elisabeth Drzaic-Lang</strong>
                <p className="text-sm">
                  {de ? 'ISA-Gründerin und Executive Coach' : 'ISA founder and executive coach'}
                </p>
              </div>
            </div>
            <h1>{de ? 'Lass uns 20 Minuten sprechen.' : 'Let’s talk for 20 minutes.'}</h1>
          </div>
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-bold text-sky-700" aria-hidden>
                  0{i + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <div className="mm-request">
            <MastermindEnquiryForm de={de} source={state?.source ?? 'apply_page'} />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
