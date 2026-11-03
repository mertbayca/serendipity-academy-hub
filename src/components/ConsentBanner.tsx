import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

type ConsentApi = {
  get: () => string | null;
  accept: () => void;
  decline: () => void;
};

const api = (): ConsentApi | undefined => (window as any).isaConsent;

export const openConsentSettings = () => window.dispatchEvent(new Event('isa-consent-open'));

const copy = {
  en: {
    title: 'Your cookie preferences',
    body:
      'With your permission, we use cookies to understand how our website is used, measure our marketing and display social and community feeds. You can change your choice anytime in Cookie settings.',
    accept: 'Accept optional cookies',
    decline: 'Reject optional cookies',
    more: 'Privacy policy',
    to: '/datenschutz',
  },
  de: {
    title: 'Ihre Cookie-Einstellungen',
    body:
      'Mit Ihrer Zustimmung verwenden wir Cookies, um die Nutzung unserer Website und den Erfolg unserer Werbung zu messen sowie Beiträge aus sozialen Netzwerken und unserer Community anzuzeigen. Sie können Ihre Auswahl jederzeit über die Cookie-Einstellungen ändern.',
    accept: 'Optionale Cookies akzeptieren',
    decline: 'Optionale Cookies ablehnen',
    more: 'Datenschutzerklärung',
    to: '/datenschutz',
  },
};

const ConsentBanner = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isGerman = pathname === '/de' || pathname.startsWith('/de/') || pathname.endsWith('/de');
  const t = isGerman ? copy.de : copy.en;

  useEffect(() => {
    if (api() && api()!.get() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('isa-consent-open', reopen);
    return () => window.removeEventListener('isa-consent-open', reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: 'accept' | 'decline') => {
    setOpen(false);
    api()?.[choice]();
  };

  return (
    <div
      role="dialog"
      data-no-track
      aria-live="polite"
      aria-label={t.title}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl md:bottom-6"
    >
      <p className="text-sm font-semibold text-gray-900">{t.title}</p>
      <p className="mt-1 text-sm leading-relaxed text-gray-600">
        {t.body}{' '}
        <Link to={t.to} className="underline underline-offset-2 hover:text-gray-900">
          {t.more}
        </Link>
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => choose('decline')}
          className="flex-1 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-50"
        >
          {t.decline}
        </button>
        <button
          type="button"
          onClick={() => choose('accept')}
          className="flex-1 rounded-full border border-gray-900 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
};

export default ConsentBanner;
