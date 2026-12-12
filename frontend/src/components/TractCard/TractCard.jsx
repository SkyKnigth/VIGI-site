import { Link } from 'react-router-dom';
import PdfPreview from '../PdfPreview/PdfPreview.jsx';
import './TractCard.css';

export default function TractCard({ item }) {
  return (
    <article className="tract-card">
      <Link
        to={`/tracts?tract=${encodeURIComponent(item.id)}`}
        className="tract-card__link"
        aria-label={`Consulter le tract : ${item.title}`}
      >
        <div className="tract-card__preview">
          <PdfPreview
            url={item.external_url}
            title={item.title}
          />
        </div>

        <div className="tract-card__content">
          <h3>{item.title}</h3>

          {item.published_at && (
            <time dateTime={item.published_at}>
              {new Date(
                `${item.published_at}T12:00:00`
              ).toLocaleDateString('fr-FR')}
            </time>
          )}
        </div>
      </Link>
    </article>
  );
}