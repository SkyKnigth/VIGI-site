
import { Link } from 'react-router-dom';
import { TRACTS, sortContent } from '../../data/content.js';
import TractCard from '../TractCard/TractCard.jsx';
import './TractSection.css';

export default function TractSection() {
  const tracts = sortContent(TRACTS).slice(0, 6);

  return (
    <section
      className="section tract-section"
      id="nos-tracts"
      aria-labelledby="tract-section-title"
    >
      <div className="container">
        <div className="section-heading">
          <h2
            className="display-title"
            id="tract-section-title"
          >
            <span className="title-mark title-mark--red">
              Les tracts
            </span>
          </h2>

          <Link
            className="btn"
            to="/tracts"
            aria-label="Consulter tous les tracts du syndicat VIGI"
          >
            Nos tracts
          </Link>
        </div>

        {tracts.length === 0 && (
          <p className="empty-state">
            Les tracts officiels VIGI seront affichés ici dès leur ajout.
          </p>
        )}

        <div className="tract-section__grid">
          {tracts.map((item) => (
            <TractCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
