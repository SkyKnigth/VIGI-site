import { useState } from 'react';
import './OrganisationSection.css';

const base = `${import.meta.env.BASE_URL}images/`;

const organisations = [
  { name: 'Renseignement', image: 'renseignement.webp' },
  { name: 'CRS', image: 'crs.webp' },
  { name: 'EU.Pol', image: 'logo-eupol.png' },
  { name: 'Police aux frontières', image: 'paf.webp' },
  { name: 'Police judiciaire', image: 'pj.webp' },
  { name: 'Préfecture', image: 'prefecture.webp' },
];

export default function OrganisationSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="section organisation-section"
      aria-labelledby="organisation-title"
    >
      <div className="container">
        <div className="organisation-section__heading">
          <h2 id="organisation-title">
            L’organisme en images
          </h2>

          <div
            className="organisation-section__tricolor"
            aria-hidden="true"
          />
        </div>

        <div className="organisation-section__slider">
          <div
            className={`organisation-section__track ${paused ? 'organisation-section__track--paused' : ''}`}
          >
            {[0, 1].map((group) => (
              <div
                className="organisation-section__group"
                key={group}
                aria-hidden={group === 1 ? true : undefined}
              >
                {organisations.map((organisation) => (
                  <div
                    className="organisation-section__item"
                    key={organisation.name}
                  >
                    <img
                      src={`${base}${organisation.image}`}
                      alt={group === 0 ? organisation.name : ''}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="media-control organisation-section__pause"
          onClick={() => setPaused((previous) => !previous)}
        >
          {paused
            ? 'Reprendre le défilement'
            : 'Mettre en pause'}
        </button>

        <div
          className="organisation-section__line"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
