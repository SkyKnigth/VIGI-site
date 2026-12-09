import { useSearchParams, Link } from 'react-router-dom';
import { useContent } from '../../hooks/useContent.js';
import TractCard from '../../components/TractCard/TractCard.jsx';
import VideoCard from '../../components/VideoCard/VideoCard.jsx';
import { VIDEOS, TRACTS, sortContent } from '../../data/content.js';
import './ContentPage.css';

const sortedVideos = sortContent(VIDEOS);
const sortedTracts = sortContent(TRACTS);

export default function ContentPage({ type }) {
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

  if (isTract && selectedTract) {
    return (
      <main className="content-page container">
        <Link to="?" className="tract-detail__back">
          ← Retour à nos tracts
        </Link>

        <section className="tract-detail">
          <div className="tract-detail__document">
            <iframe
              src={`${selectedTract.external_url}#toolbar=0&navpanes=0&view=Fit`}
              title={selectedTract.title}
            />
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
    ? sortedVideos
    : isTract
      ? sortedTracts
      : contentItems;

  const title = isVideo
    ? 'Nos vidéos'
    : isTract
      ? 'Nos tracts'
      : 'Nos publications';

  return (
    <main className="content-page container">
      <h1 className={isVideo || isTract ? 'content-page__main-title' : ''}>
        {title}
      </h1>

      <div className="content-page__grid">
        {items.map((item) =>
          isVideo ? (
            <VideoCard
              key={item.id}
              item={item}
            />
          ) : (
            <TractCard
              key={item.id}
              item={item}
            />
          )
        )}
      </div>

      {items.length === 0 && (
        <p>Aucune publication disponible pour le moment.</p>
      )}
    </main>
  );
}