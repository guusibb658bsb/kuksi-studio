import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('KUKSI STUDIO: root element #root was not found.');
}

// Remove the static boot splash from index.html as soon as React takes over.
document.getElementById('boot')?.remove();

// On GitHub Pages the site lives in a subfolder (for example /kuksi-studio/).
// Vite sets BASE_URL from the build base path. On the domain root it is "/".
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
