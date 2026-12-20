import conversation from '@/assets/mastermind/conversation-1800.webp';
import { pages, missing, origin } from './routes';

function escape(text: string) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// The initial response and client navigation share exactly the same head.
export function pageHead(path: string) {
  const page = pages[path] ?? missing;
  const { lang, alternate } = page;
  const url = origin + path;
  const title = escape(page.title);
  const description = escape(page.description);
  const image = path.startsWith('/mastermind') ? new URL(conversation, origin).href : origin + '/assets/logo.png';
  const indexed = !page.private && import.meta.env.MODE === 'production';
  const tags = [
    '<title data-isa>' + title + '</title>',
    '<meta data-isa name="description" content="' + description + '">',
    '<meta data-isa name="robots" content="' + (indexed ? 'index, follow' : 'noindex, nofollow') + '">',
  ];
  if (!page.private) {
    tags.push('<link data-isa rel="canonical" href="' + url + '">');
    if (alternate) {
      const en = lang === 'en' ? path : alternate;
      const de = lang === 'de' ? path : alternate;
      for (const [code, target] of Object.entries({ en, de, 'x-default': en }))
        tags.push('<link data-isa rel="alternate" hreflang="' + code + '" href="' + origin + target + '">');
    }
    tags.push('<meta data-isa property="og:type" content="' + (path.startsWith('/resources/') ? 'article' : 'website') + '">');
    tags.push('<meta data-isa name="twitter:card" content="summary_large_image">');
    for (const [key, value] of Object.entries({ title, description, url, image })) {
      tags.push('<meta data-isa property="og:' + key + '" content="' + value + '">');
      tags.push('<meta data-isa name="twitter:' + key + '" content="' + value + '">');
    }
  }
  return { lang, html: tags.join('\n    ') };
}

export function updateHead(path: string) {
  const { lang, html } = pageHead(path);
  document.documentElement.lang = lang;
  document.head.querySelectorAll('[data-isa]').forEach(node => node.remove());
  document.head.insertAdjacentHTML('beforeend', html);
}
