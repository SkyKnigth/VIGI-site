import { useLayoutEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useContent } from '../../hooks/useContent.js';
import TractCard from '../../components/TractCard/TractCard.jsx';
import VideoCard from '../../components/VideoCard/VideoCard.jsx';
import PdfPreview from '../../components/PdfPreview/PdfPreview.jsx';
import { VIDEOS, TRACTS, sortContent } from '../../data/content.js';
import './ContentPage.css';

export default function ContentPage({ type, title }) {
  const isVideo = type === 'video';
  const isTract = type === 'tract';

  const [params] = useSearchParams();

  const { items: contentItems = [] } = useContent(
    isVideo || isTract ? null : type
  );

  const selectedTractId = params.get('tract');

  const selectedTract = isTract
    ? TRACTS.find((item) => item.id === selectedTractId)
    : null;

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [selectedTractId, type]);

  if (isTract && selectedTract) {
    return (
      <main className="content-page container">
        <Link
          to="/tracts"
          className="tract-detail__back"
        >
          ← Retour à nos tracts
        </Link>

        <section className="tract-detail">
          <div className="tract-detail__document">
            <a
              href={selectedTract.external_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir le PDF : ${selectedTract.title}`}
            >
              <PdfPreview
                url={selectedTract.external_url}
                title={selectedTract.title}
              />
            </a>
          </div>

          <div className="tract-detail__info">
            <h1>{selectedTract.title}</h1>

            {selectedTract.published_at && (
              <p>
                Publié le{' '}
                {new Date(
                  `${selectedTract.published_at}T12:00:00`
                ).toLocaleDateString('fr-FR')}
              </p>
            )}

            <p>{selectedTract.summary}</p>

            <a
              href={selectedTract.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="tract-detail__open"
            >
              Consulter le PDF complet
            </a>

            <a
              href={selectedTract.external_url}
              download
              className="tract-detail__download"
            >
              Télécharger le PDF
            </a>
          </div>
        </section>
      </main>
    );
  }

  const items = isVideo
    ? sortContent(VIDEOS)
    : isTract
      ? sortContent(TRACTS)
      : contentItems;

  const pageTitle =
    title ||
    (isVideo
      ? 'Nos vidéos'
      : isTract
        ? 'Nos tracts'
        : 'Nos publications');

  return (
    <main className="content-page container">
      <h1
        className={
          isVideo || isTract
            ? 'content-page__main-title'
            : ''
        }
      >
        {pageTitle}
      </h1>

      <div className="content-page__grid">
        {items.map((item) =>
          isVideo ? (
            <VideoCard key={item.id} item={item} />
          ) : (
            <TractCard key={item.id} item={item} />
          )
        )}
      </div>

      {items.length === 0 && (
        <p>Aucune publication disponible pour le moment.</p>
      )}
    </main>
  );
}