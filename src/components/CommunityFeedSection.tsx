import React, { useEffect } from 'react';
import { useConsentGranted } from '@/lib/consent';
import { openConsentSettings } from '@/components/ConsentBanner';

const Placeholder = ({ label }: { label: string }) => (
  <div className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
    <p className="max-w-sm text-sm text-gray-600">{label}</p>
    <button
      type="button"
      onClick={openConsentSettings}
      className="mt-4 rounded-full border border-gray-900 px-5 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white"
    >
      Cookie settings
    </button>
  </div>
);

const CommunityFeedSection = () => {
  const consent = useConsentGranted();

  useEffect(() => {
    if (!consent) return;

    // Curator.io (LinkedIn feed). Configured here instead of the published loader so the
    // widget shows only the 3 newest posts and picks up new ones without a page reload.
    const base = 'https://cdn.curator.io';
    const feedId = 'def27e42-d5d6-4482-bccd-a1622820b8fe';
    const config = {
      post: { template: 'post-tetris', minWidth: 280, clickReadMoreAction: 'open-popup', useHighQualityImages: false },
      widget: {
        showLoadMore: false,
        postsPerPage: 4,
        autoLoadNew: true,
        lazyLoadType: 'none',
        gridMobile: true,
        gridMobileRows: 3,
        gridMobileShowLoadMore: false,
        gridMobileDimensions: '1:1',
      },
      lang: 'en',
      container: '#curator-feed-default-feed-layout',
      debug: 0,
      embedSource: '',
      forceHttps: false,
      feed: { id: feedId, apiEndpoint: 'https://api.curator.io', postsPerPage: 4, params: [], limit: 4 },
      popup: { template: 'popup', templateWrapper: 'popup-wrapper', autoPlayVideos: false },
      filter: { template: 'filter', showNetworks: false, showSources: false, limitPostNumber: 0, period: '' },
      type: 'Tetris',
      theme: 'sydney',
    };
    const colours = {
      widgetBgColor: 'transparent', bgColor: '#FFFFFF', borderColor: '#EAEAEA', iconColor: '#1E1E23',
      textColor: '#222222', linkColor: '#595959', dateColor: '#8B8E9F', tabIndexColor: '#cccccc',
      popupBgColor: '#ffffff', popupLetterboxColor: '#F5F5F5', popupTextColor: '#222222',
      popupLinkColor: '#595959', popupIconColor: '#222222', popupDateColor: '#222222',
      shareBgColor: '#ffffff', shareTextColor: '#222222', shareIconColor: '#222222',
    };

    // The Tetris layout can render more tiles than requested; show only the 3 newest.
    const cap = document.createElement('style');
    cap.textContent = '#curator-feed-default-feed-layout .crt-post:nth-child(n+4){display:none!important}';
    document.head.appendChild(cap);

    const added: HTMLElement[] = [cap];
    let cancelled = false;
    const load = (url: string) =>
      new Promise<void>((resolve) => {
        const isScript = url.endsWith('.js');
        const el = document.createElement(isScript ? 'script' : 'link');
        if (el instanceof HTMLScriptElement) el.src = url;
        else {
          el.rel = 'stylesheet';
          el.href = url;
        }
        el.onload = () => resolve();
        el.onerror = () => resolve();
        document.head.appendChild(el);
        added.push(el);
      });

    (async () => {
      await load(`${base}/6.0/curator.embed.css`);
      await load(`${base}/published-css/${feedId}.css`);
      await load(`${base}/6.0/curator.embed.js`);
      if (!cancelled) (window as any).Curator?.loadWidget(config, colours, {});
    })();

    return () => {
      cancelled = true;
      added.forEach((el) => el.remove());
    };
  }, [consent]);

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-2">
          Our <span className="text-blue">Community</span>
        </h2>
        <p className="text-center text-gray-500 mb-12 text-lg">
          Follow us on LinkedIn and join the conversation in our Circle community.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* LinkedIn / Curator feed — 2-post width */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold mb-4 text-center">LinkedIn</h3>
            {consent ? (
              <div
                id="curator-feed-default-feed-layout"
                style={{ maxWidth: '100%' }}
              >
                <a
                  href="https://curator.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crt-logo crt-tag"
                >
                  Powered by Curator.io
                </a>
              </div>
            ) : (
              <Placeholder label="Our LinkedIn feed is provided by a third party (Curator.io). Accept cookies to load it." />
            )}
          </div>

          {/* Circle community iframe */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-center">Circle Community</h3>
            {consent ? (
            <iframe
              src="https://innovators-serendipity-academy.circle.so/c/announcements?iframe=true"
              style={{
                border: 0,
                boxShadow: 'none',
                width: '100%',
                height: '320vh',
              }}
              title="Circle Community"
              allowFullScreen
            />
            ) : (
              <Placeholder label="Our community feed is provided by Circle. Accept cookies to load it." />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityFeedSection;
