import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import App from '../App';
import { pageHead } from './head';
import { pages } from './routes';

export function render(route: string, template: string) {
  const { lang, html } = pageHead(route);
  const content = route === '/admin/courses' ? '' :
    renderToString(<StaticRouter location={route}><App /></StaticRouter>);
  if (pages[route] && !pages[route].private && (!content.includes('<h1') || content.includes('Oops! Page not found')))
    throw new Error('Missing page content for ' + route);
  return template
    .replace('<html lang="en">', '<html lang="' + lang + '">')
    .replace('<!--isa-head-->', () => html)
    .replace('<div id="root"></div>', () => '<div id="root" data-route="' + route + '">' + content + '</div>');
}
