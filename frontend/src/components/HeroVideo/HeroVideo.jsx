import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroVideo.css';

export default function HeroVideo() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = true;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section
      className="hero"
      aria-label="Présentation du syndicat VIGI – Ministère de l’Intérieur"
    >
      <video
        ref={videoRef}
        className="hero__video"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        poster={`${import.meta.env.BASE_URL}images/hero-poster.jpg`}
        aria-hidden="true"
      >
        <source
          src={`${import.meta.env.BASE_URL}videos/vigi-accueil.mp4`}
          type="video/mp4"
        />
      </video>

      <button
        type="button"
        className="media-control hero__pause"
        onClick={() => {
          const video = videoRef.current;

          if (!video) return;

          if (video.paused) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }}
      >
        {paused ? 'Lire la vidéo de fond' : 'Mettre en pause'}
      </button>

      <div className="hero__shade" />

      <div className="hero__content container">
        <p className="hero__eyebrow">
          VIGI – Ministère de l’Intérieur
        </p>

        <h1>
          Défendre ceux<br />qui protègent.
        </h1>

        <p>
          VIGI, un syndicat au service des personnels
          du ministère de l’Intérieur et de leurs droits.
        </p>

        <Link
          to="/presentation"
          className="btn btn--red"
        >
          Découvrir VIGI
        </Link>
      </div>
    </section>
  );
}
