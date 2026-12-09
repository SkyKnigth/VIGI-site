import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://vigi-syndicat.pages.dev';

const SITE_NAME = 'VIGI – Ministère de l’Intérieur';

const pages = {
  '/': {
    title: 'VIGI – Syndicat du ministère de l’Intérieur',
    description:
      'VIGI défend les droits et les intérêts des personnels du ministère de l’Intérieur. Découvrez nos engagements et nos actions syndicales.',
  },

  '/presentation': {
    title: 'Présentation de VIGI',
    description:
      'Découvrez l’histoire, les valeurs, les engagements et l’organisation du syndicat VIGI – Ministère de l’Intérieur.',
  },

  '/qui-sommes-nous': {
    title: 'Présentation de VIGI',
    description:
      'Découvrez l’histoire et les engagements du syndicat VIGI.',
    canonical: '/presentation',
  },

  '/videos': {
    title: 'Nos vidéos',
    description:
      'Retrouvez les vidéos, interventions et prises de parole du syndicat VIGI.',
  },

  '/tracts': {
    title: 'Nos tracts',
    description:
      'Consultez et téléchargez les tracts et publications syndicales de VIGI.',
  },

  '/contact': {
    title: 'Contactez VIGI',
    description:
      'Contactez le syndicat VIGI pour vos questions, vos droits et vos demandes d’accompagnement syndical.',
  },

  '/adherer': {
    title: 'Adhérer à VIGI',
    description:
      'Découvrez comment rejoindre le syndicat VIGI – Ministère de l’Intérieur.',
  },

  '/mentions-legales': {
    title: 'Mentions légales',
    description:
      'Consultez les mentions légales du site internet du syndicat VIGI.',
  },

  '/confidentialite': {
    title: 'Politique de confidentialité',
    description:
      'Découvrez les modalités de traitement et de protection des données personnelles sur le site VIGI.',
  },
};

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export default function SEO() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';

    const page = pages[path];

    const title = page
      ? path === '/'
        ? page.title
        : `${page.title} | ${SITE_NAME}`
      : SITE_NAME;

    const description =
      page?.description ||
      'Site internet du syndicat VIGI – Ministère de l’Intérieur.';

    const canonical = `${SITE_URL}${page?.canonical || path}`;

    document.title = title;

    setMeta('name', 'description', description);

    setMeta(
      'name',
      'robots',
      page ? 'index, follow' : 'noindex, follow'
    );

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);

    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonicalLink = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!page) {
      canonicalLink?.remove();
      return;
    }

    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.setAttribute('href', canonical);
  }, [pathname]);

  return null;
}