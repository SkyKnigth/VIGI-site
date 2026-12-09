import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import SEO from './components/SEO/SEO.jsx';
import './styles/global.css';

const isGitHubPages =
  import.meta.env.BASE_URL === '/VIGI-site/';

const Router = isGitHubPages
  ? HashRouter
  : BrowserRouter;

if (
  !isGitHubPages &&
  window.location.pathname === '/' &&
  window.location.hash.startsWith('#/')
) {
  const path = window.location.hash.slice(1);

  if (!path.startsWith('//') && !path.includes('\\')) {
    window.history.replaceState(null, '', path);
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <App />
      <SEO />
    </Router>
  </React.StrictMode>
);