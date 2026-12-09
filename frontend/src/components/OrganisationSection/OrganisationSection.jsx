import './OrganisationSection.css';

const base = `${import.meta.env.BASE_URL}images/`;

const organisations = [
  { name: 'Renseignement', image: 'renseignement.png' },
  { name: 'CRS', image: 'crs.png' },
  { name: 'EU.Pol', image: 'logo-eupol.png' },
  { name: 'Police aux frontières', image: 'paf.png' },
  { name: 'Police judiciaire', image: 'pj.png' },
  { name: 'Préfecture', image: 'prefecture.png' },
];

export default function OrganisationSection() {
  return (
    <section className="section organisation-section">
      <div className="container">
        <div className="organisation-section__heading">
          <h2>L’organisme en images</h2>
          <div
            className="organisation-section__tricolor"
            aria-hidden="true"
          />
        </div>

        <div className="organisation-section__slider">
          <div className="organisation-section__track">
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
                      alt={organisation.name}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          className="organisation-section__line"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}