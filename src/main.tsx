import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { updateHead } from './seo/head';
import './index.css';

const root = document.getElementById('root')!;
const path = location.pathname.replace(/\/+$/, '') || '/';

// Keep the private editor independent of public navigation and site analytics.
if (path === '/admin/courses') {
  updateHead(path);
  import('./pages/CourseManager').then(({ default: CourseManager }) => createRoot(root).render(<CourseManager />));
} else {
  import('./App').then(({ default: App }) => {
    const app = <BrowserRouter><App /></BrowserRouter>;
    if (root.dataset.route === path) hydrateRoot(root, app);
    else createRoot(root).render(app);
  });
}
