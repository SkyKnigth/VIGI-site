import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
} from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';

const ContentPage = lazy(() =>
  import('./pages/ContentPage/ContentPage.jsx')
);

const InfoPage = lazy(() =>
  import('./pages/InfoPage/InfoPage.jsx')
);

const Presentation = lazy(() =>
  import('./pages/Presentation.jsx')
);

const Contact = lazy(() =>
  import('./pages/Contact/Contact.jsx')
);

const MemberArea = lazy(() =>
  import('./pages/MemberArea/MemberArea.jsx')
);

const Join = lazy(() =>
  import('./pages/Join/Join.jsx')
);

const LegalNotice = lazy(() =>
  import('./pages/LegalNotice/LegalNotice.jsx')
);

const PrivacyPolicy = lazy(() =>
  import('./pages/PrivacyPolicy/PrivacyPolicy.jsx')
);

const informationPages = [
  ['/revendications', 'Revendications'],
  ['/grille-salaires', 'Grille des salaires'],
  ['/faq', 'Questions fréquentes'],
  ['/signaler-un-probleme', 'Signaler un problème'],
  ['/liens-utiles', 'Liens utiles'],
];

function PageLoading() {
  return (
    <main className="page-loading" aria-busy="true">
      <p role="status">Chargement de la page…</p>
    </main>
  );
}

function PageContent() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useLayoutEffect(() => {
    if (previous.current !== pathname) {
      const main = document.querySelector('main');

      main?.setAttribute('tabindex', '-1');
      main?.focus({ preventScroll: true });
    }

    previous.current = pathname;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/qui-sommes-nous"
        element={<Presentation />}
      />

      <Route
        path="/presentation"
        element={<Presentation />}
      />

      <Route
        path="/videos"
        element={
          <ContentPage type="video" title="Nos vidéos" />
        }
      />

      <Route
        path="/tracts"
        element={
          <ContentPage type="tract" title="Nos tracts" />
        }
      />

      <Route
        path="/actualites"
        element={
          <ContentPage type="news" title="Actualités" />
        }
      />

      <Route
        path="/communiques"
        element={
          <ContentPage
            type="press"
            title="Communiqués de presse"
          />
        }
      />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="/espace-adherent"
        element={<MemberArea />}
      />

      <Route path="/adherer" element={<Join />} />

      <Route
        path="/mentions-legales"
        element={<LegalNotice />}
      />

      <Route
        path="/confidentialite"
        element={<PrivacyPolicy />}
      />

      {informationPages.map(([path, title]) => (
        <Route
          key={path}
          path={path}
          element={<InfoPage title={title} />}
        />
      ))}

      <Route
        path="*"
        element={
          <InfoPage
            title="Page introuvable"
            description="Cette page n'existe pas."
          />
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <>
      <button
        className="skip-link"
        type="button"
        onClick={() => {
          const main = document.querySelector('main');

          main?.setAttribute('tabindex', '-1');
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Aller au contenu principal
      </button>

      <Header />

      <Suspense fallback={<PageLoading />}>
        <PageContent />
      </Suspense>

      <Footer />
    </>
  );
}
