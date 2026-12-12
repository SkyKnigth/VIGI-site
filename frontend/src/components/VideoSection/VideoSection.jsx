import { Link } from 'react-router-dom';
import { VIDEOS, sortContent } from '../../data/content.js';
import VideoCard from '../VideoCard/VideoCard.jsx';
import './VideoSection.css';

export default function VideoSection() {
  const videos = sortContent(VIDEOS).slice(0, 3);

  return (
    <section
      className="section video-section"
      id="nos-videos"
      aria-labelledby="video-section-title"
    >
      <div className="container">
        <div className="section-heading">
          <h2
            className="display-title"
            id="video-section-title"
          >
            <span className="title-mark">
              Les news en vidéos
            </span>
          </h2>

          <Link
            className="btn"
            to="/videos"
            aria-label="Découvrir toutes les vidéos du syndicat VIGI"
          >
            Nos vidéos
          </Link>
        </div>

        {videos.length === 0 && (
          <p className="empty-state">
            Les vidéos officielles VIGI seront affichées ici dès leur ajout.
          </p>
        )}

        <div className="video-section__grid">
          {videos.map((item) => (
            <VideoCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
