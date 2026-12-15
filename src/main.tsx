import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
const hasPrerenderedHome =
  rootEl.firstElementChild?.getAttribute('data-prerendered') === 'true';
const path = window.location.pathname.toLowerCase();
const hash = window.location.hash.toLowerCase();
const isHomeRoute =
  (path === '/' || path === '' || path === '/index.html') && hash !== '#blogs';

if (hasPrerenderedHome && isHomeRoute) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
