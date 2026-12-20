// Thin wrapper over the analytics tools already loaded in index.html
// (GA4, Meta Pixel, Microsoft Clarity). Safe to call when a tool is blocked or missing.
type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const track = (event: string, params: Params = {}) => {
  const w = window;
  try {
    if (typeof w.gtag === 'function') w.gtag('event', event, params);
    if (typeof w.clarity === 'function') w.clarity('event', event);
  } catch {
    /* analytics must never break the page */
  }
};

export const trackCheckoutIntent = (params: Params & { value: number }) => {
  const w = window;
  const { value } = params;
  track('begin_checkout', { currency: 'EUR', ...params, value });
  try {
    if (typeof w.fbq === 'function') w.fbq('track', 'InitiateCheckout', { currency: 'EUR', value });
  } catch {
    /* ignore */
  }
};

// ---- Site-wide click and form tracking -------------------------------------------------------
// One delegated listener covers every page, so new buttons and links are tracked automatically.
// Add data-cta="my_label" to an element to override its automatic label, or data-no-track to skip it.

const slug = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);

const pageKey = () => slug(window.location.pathname.replace(/^\/|\/$/g, '')) || 'home';

const describeDestination = (anchor: HTMLAnchorElement) => {
  try {
    const url = new URL(anchor.href, window.location.href);
    return url.host === window.location.host ? `${url.pathname}${url.hash}` : `${url.host}${url.pathname}`;
  } catch {
    return '';
  }
};

const onClick = (event: MouseEvent) => {
  const target = event.target as Element | null;
  const el = target?.closest?.('a[href], button, [role="button"]') as HTMLElement | null;
  if (!el || el.closest('[data-no-track]')) return;

  const label =
    el.getAttribute('data-cta') ||
    el.getAttribute('aria-label') ||
    (el.textContent || '').replace(/\s+/g, ' ').trim() ||
    el.getAttribute('title') ||
    '';
  if (!label) return;

  const isAnchor = el instanceof HTMLAnchorElement;
  const area = el.closest('footer') ? 'footer' : el.closest('header, nav') ? 'navigation' : 'content';
  const section = el.closest('section[id]')?.id ?? '';
  const params: Params = {
    // "cta" feeds the GA4 CTA dimension. Format: <page>__<label> so values stay readable and unique per page.
    cta: `${pageKey()}__${el.getAttribute('data-cta') || slug(label)}`,
    cta_text: label.slice(0, 80),
    cta_type: isAnchor ? 'link' : 'button',
    cta_area: area,
    page_path: window.location.pathname,
  };
  if (section) params.cta_section = section;
  if (isAnchor) params.link_url = describeDestination(el as HTMLAnchorElement);

  track('cta_click', params);
};

const onSubmit = (event: Event) => {
  const form = event.target as HTMLFormElement | null;
  if (!form || form.closest?.('[data-no-track]')) return;
  track('form_submit', {
    form_id: form.id || form.getAttribute('name') || 'form',
    page_path: window.location.pathname,
  });
};

export const startGlobalTracking = () => {
  // Capture phase so handlers that stop propagation cannot hide a click.
  document.addEventListener('click', onClick, true);
  document.addEventListener('submit', onSubmit, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('submit', onSubmit, true);
  };
};
