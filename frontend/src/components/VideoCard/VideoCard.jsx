import { useState } from 'react';
import './VideoCard.css';

export default function VideoCard({ item }) {
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const isDailymotion = item.platform === 'dailymotion';

  const videoUrl = isDailymotion
    ? `https://www.dailymotion.com/video/${item.dailymotionId}`
    : `https://www.youtube.com/watch?v=${item.youtubeId}`;

  const thumbnail = isDailymotion
    ? `https://www.dailymotion.com/thumbnail/video/${item.dailymotionId}`
    : `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1`;

  const handlePlay = () => {
    if (isDailymotion) {
      window.open(videoUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setPlaying(true);
  };

  return (
    <article className="video-card">
      <div className="video-card__media">
        {!allowed ? (
          <div className="external-preview">
            <p>Vidéo {isDailymotion ? 'Dailymotion' : 'YouTube'} : des cookies peuvent être déposés.</p>
            <button type="button" className="media-control" onClick={() => setAllowed(true)}>Autoriser le contenu</button>
          </div>
        ) : playing && !isDailymotion ? (
          <iframe
            title={item.title}
            src={embedUrl}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            {!imageFailed ? (
              <img
                src={thumbnail}
                alt=""
                loading="lazy"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="video-card__placeholder">
                VIGI
              </div>
            )}

            <button
              type="button"
              className="video-card__trigger"
              onClick={handlePlay}
              aria-label={`Lire la vidéo : ${item.title}`}
            >
              <span className="video-card__play">▶</span>
            </button>
          </>
        )}
      </div>

      <div className="video-card__body">
        {allowed && <button type="button" className="media-control" onClick={() => { setAllowed(false); setPlaying(false); }}>Retirer l’autorisation</button>}
        <h3>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.title}
          </a>
        </h3>

        {item.date && (
          <time dateTime={item.date}>
            {new Date(`${item.date}T12:00:00`).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        )}
      </div>
    </article>
  );
}
