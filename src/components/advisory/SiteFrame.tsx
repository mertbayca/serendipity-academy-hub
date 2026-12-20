import { useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { origin as site, pages } from '@/seo/routes';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FooterDE from '@/components/FooterDE';
import { programme } from './programme';
import './mastermind.css';

type Props = { de: boolean; application?: boolean; children: ReactNode };

export default function SiteFrame({ de, application = false, children }: Props) {
  const { hash } = useLocation();
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.substring(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, de, application]);

  const path = de ? '/mastermind/de' : '/mastermind';
  const url = site + path;
  const summary = pages[path].description;
  const schema = application ? null : {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'ISA Mastermind',
        url,
        description: summary,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Innovators Serendipity Academy',
          url: site,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: programme(de).faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <div className="mm-page" lang={de ? 'de' : 'en'}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
      <a href="#mm-content" className="mm-skip">
        {de ? 'Zum Inhalt' : 'Skip to content'}
      </a>
      <Navbar />
      <main id="mm-content" tabIndex={-1}>
        {children}
      </main>
      {de ? <FooterDE /> : <Footer />}
    </div>
  );
}
