import React from 'react';
import { pages } from '@/seo/routes';
import { Link, useLocation } from 'react-router-dom';

const flagClass = 'h-5 w-7 md:h-5 md:w-7 rounded-sm shadow-sm border border-gray-200 hover:scale-105 transition-transform';

const LanguageSwitcher: React.FC = () => {
  const location = useLocation();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const page = pages[path];
  const target = (lang: 'en' | 'de') => {
    const pathname = page?.lang === lang ? path : page?.alternate || (lang === 'de' ? '/de' : '/');
    return path.startsWith('/mastermind') ? { pathname, search: location.search, hash: location.hash } : pathname;
  };

  return (
    <div className="flex items-center gap-2" aria-label="Language selector">
      <Link to={target('en')} state={location.state} title="English" aria-label="Switch to English">
        <img src="/assets/flags/gb.svg" alt="English" className={flagClass} />
      </Link>
      <Link to={target('de')} state={location.state} title="Deutsch" aria-label="Auf Deutsch umschalten">
        <img src="/assets/flags/de.svg" alt="Deutsch" className={flagClass} />
      </Link>
    </div>
  );
};

export default LanguageSwitcher;
