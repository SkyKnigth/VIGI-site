import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://vigi-syndicat.pages.dev';

const SITE_NAME = 'VIGI – Ministère de l’Intérieur';

const SITE_IMAGE = `${SITE_URL}/images/vigi-logo.jpg`;

const BASE_KEYWORDS =
  'VIGI, VIGI syndicat, VIGI-syndicat, VIGI Police, VIGI PN, VIGI MI, VIGIMI, VIGIPN, VIGI Ministère de l’Intérieur, syndicat VIGI, syndicat police nationale, syndicat ministère de l’Intérieur';

const pages = {
  '/': {
    title: 'VIGI – Syndicat du ministère de l’Intérieur',
    description:
      'VIGI, syndicat du ministère de l’Intérieur, accompagne et défend les droits et les intérêts des policiers et des personnels administratifs, techniques et scientifiques. Découvrez notre syndicat, nos tracts, nos vidéos et nos actions syndicales.',
    keywords:
      'Jérôme Gigou, Jerome Gigou, défense des policiers, droits des personnels, syndicat policier, actions syndicales, adhésion VIGI',
  },

  '/presentation': {
    title: 'Présentation du syndicat VIGI',
    description:
      'Découvrez l’histoire, les valeurs, les engagements et l’organisation du syndicat VIGI – Ministère de l’Intérieur.',
    keywords:
      'Jérôme Gigou, Jerome Gigou, histoire VIGI, organisation VIGI, présentation VIGI, valeurs syndicales',
  },

  '/qui-sommes-nous': {
    title: 'Présentation du syndicat VIGI',
    description:
      'Découvrez l’histoire, les valeurs, les engagements et l’organisation du syndicat VIGI – Ministère de l’Intérieur.',
    keywords:
      'Jérôme Gigou, Jerome Gigou, histoire VIGI, organisation VIGI, présentation VIGI',
    canonical: '/presentation',
  },

  '/videos': {
    title: 'Vidéos du syndicat VIGI',
    description:
      'Retrouvez les vidéos, interventions, interviews et prises de parole du syndicat VIGI – Ministère de l’Intérieur.',
    keywords:
      'vidéos VIGI, interviews VIGI, interventions VIGI, vidéos syndicat police',
  },

  '/tracts': {
    title: 'Tracts et publications du syndicat VIGI',
    description:
      'Consultez et téléchargez les tracts et publications syndicales de VIGI concernant les policiers et les personnels du ministère de l’Intérieur.',
    keywords:
      'tracts VIGI, publications VIGI, tracts police, tracts syndicaux, publications syndicales',
  },

  '/contact': {
    title: 'Contacter le syndicat VIGI',
    description:
      'Contactez le syndicat VIGI – Ministère de l’Intérieur pour vos questions, vos droits et vos demandes d’accompagnement syndical.',
    keywords:
      'contact VIGI, contacter VIGI, coordonnées VIGI, accompagnement syndical',
  },

  '/adherer': {
    title: 'Adhérer au syndicat VIGI',
    description:
      'Découvrez comment rejoindre le syndicat VIGI – Ministère de l’Intérieur et bénéficier d’un accompagnement syndical.',
    keywords:
      'adhésion VIGI, adhérer VIGI, rejoindre VIGI, adhésion syndicat police',
  },

  '/mentions-legales': {
    title: 'Mentions légales',
    description:
      'Consultez les mentions légales du site internet du syndicat VIGI – Ministère de l’Intérieur.',
    keywords: 'mentions légales VIGI',
  },

  '/confidentialite': {
    title: 'Politique de confidentialité',
    description:
      'Découvrez les modalités de traitement et de protection des données personnelles sur le site du syndicat VIGI.',
    keywords: 'confidentialité VIGI, protection des données VIGI',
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

function removeMeta(attribute, name) {
  document.head
    .querySelector(`meta[${attribute}="${name}"]`)
    ?.remove();
}

function setCanonical(url) {
  let canonicalLink = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    canonicalLink?.remove();
    return;
  }

  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }

  canonicalLink.setAttribute('href', url);
}

export default function SEO() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';

    const page = Object.hasOwn(pages, path)
      ? pages[path]
      : null;

    const title = page
      ? path === '/'
        ? page.title
        : `${page.title} | ${SITE_NAME}`
      : SITE_NAME;

    const description =
      page?.description ||
      'Site internet du syndicat VIGI – Ministère de l’Intérieur.';

    const canonical = page
      ? `${SITE_URL}${page.canonical || path}`
      : null;

    document.title = title;

    setMeta('name', 'description', description);

    setMeta(
      'name',
      'robots',
      page
        ? 'index, follow, max-image-preview:large'
        : 'noindex, follow'
    );

    if (page) {
      setMeta(
        'name',
        'keywords',
        `${BASE_KEYWORDS}, ${page.keywords}`
      );
    } else {
      removeMeta('name', 'keywords');
    }

    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', 'fr_FR');
    setMeta('property', 'og:site_name', 'VIGI');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', SITE_IMAGE);
    setMeta(
      'property',
      'og:image:alt',
      'Logo officiel du syndicat VIGI'
    );

    if (canonical) {
      setMeta('property', 'og:url', canonical);
    } else {
      removeMeta('property', 'og:url');
    }

    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', SITE_IMAGE);
    setMeta(
      'name',
      'twitter:image:alt',
      'Logo officiel du syndicat VIGI'
    );

    setCanonical(canonical);
  }, [pathname]);

  return null;
}
