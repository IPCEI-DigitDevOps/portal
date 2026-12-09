import { createRoot } from 'react-dom/client';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './index.css';

import App from './App';
import { ConfigProvider } from 'contexts/ConfigContext';

// After a deployment, lazily loaded chunks from the previous build may no longer exist.
// Reload once (fetching version.json first to bypass caches) so the user gets the new build.
window.addEventListener('unhandledrejection', (e) => {
  const msg = String((e as any).reason?.message || (e as any).reason || '');
  if (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Importing a module script failed')
  ) {
    const already = sessionStorage.getItem('chunk_reload_once');
    if (!already) {
      sessionStorage.setItem('chunk_reload_once', '1');
      const base = (import.meta as any).env?.BASE_URL || '/';
      // Try to touch version.json to defeat caches and ensure latest version
      fetch(`${base}version.json?t=${Date.now()}`, { cache: 'no-store' })
        .catch(() => {})
        .finally(() => window.location.reload());
    }
  }
});

const container = document.getElementById('root');
const root = createRoot(container!);

root.render(
  <ConfigProvider>
    <App />
  </ConfigProvider>
);
