import { useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import ContentPage from './pages/ContentPage/ContentPage.jsx';
import InfoPage from './pages/InfoPage/InfoPage.jsx';
import Presentation from './pages/Presentation.jsx';
import Contact from './pages/Contact/Contact.jsx';
import MemberArea from './pages/MemberArea/MemberArea.jsx';
import Join from './pages/Join/Join.jsx';
import LegalNotice from './pages/LegalNotice/LegalNotice.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy.jsx';

const informationPages = [
  ['/revendications', 'Revendications'],
  ['/grille-salaires', 'Grille des salaires'],
  ['/faq', 'Questions fréquentes'],
  ['/signaler-un-probleme', 'Signaler un problème'],
  ['/liens-utiles', 'Liens utiles'],
];

const pageTitles = {
  ...Object.fromEntries(informationPages),
  '/presentation': 'Présentation',
  '/qui-sommes-nous': 'Présentation',
  '/videos': 'Nos vidéos',
  '/tracts': 'Nos tracts',
  '/actualites': 'Actualités',
  '/communiques': 'Communiqués de presse',
  '/contact': 'Contact',
  '/adherer': 'Adhérer',
  '/espace-adherent': 'Mon espace adhérent',
  '/mentions-legales': 'Mentions légales',
  '/confidentialite': 'Politique de confidentialité',
};

export default function App() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useLayoutEffect(() => {
    const title = pageTitles[pathname];

    document.title = title
      ? `${title} | VIGI – Ministère de l’Intérieur`
      : 'VIGI – Ministère de l’Intérieur';

    if (previous.current !== pathname) {
      const main = document.querySelector('main');
      main?.setAttribute('tabindex', '-1');
      main?.focus({ preventScroll: true });
    }

    previous.current = pathname;
  }, [pathname]);

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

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

      <Footer />
    </>
  );
}