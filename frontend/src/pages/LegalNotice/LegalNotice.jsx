import { Link } from 'react-router-dom';
import '../LegalPages.css';

export default function LegalNotice() {
  return (
    <main className="legal-page">
      <div className="legal-page__container">

        <header className="legal-page__header">
          <h1>Mentions légales</h1>
          <div className="legal-page__tricolor" aria-hidden="true" />
        </header>

        <section className="legal-page__section">
          <h2>1. Éditeur du site</h2>

          <p>
            Le présent site internet est édité par VIGI – Ministère
            de l’Intérieur, organisation syndicale ayant pour vocation
            la représentation, l’accompagnement et la défense des
            droits et des intérêts professionnels des personnels
            du ministère de l’Intérieur.
          </p>

          <ul>
            <li>
              <strong>Dénomination :</strong> VIGI – Ministère de l’Intérieur
            </li>
            <li>
              <strong>Adresse de correspondance :</strong> 7, rue Descartes,
              95330 Domont, France
            </li>
            <li>
              <strong>Adresse électronique :</strong>{' '}
              <a href="mailto:j.gigou@vigimi.fr">
                j.gigou@vigimi.fr
              </a>
            </li>
            <li>
              <strong>Directeur de la publication :</strong> Jérôme Gigou
            </li>
          </ul>

          <p>
            VIGI est une organisation syndicale indépendante.
            Le présent site ne constitue pas un site institutionnel
            du ministère de l’Intérieur ni de la Police nationale.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>2. Hébergement</h2>

          <p>
            Le site internet est hébergé principalement par
            Cloudflare, Inc., au moyen du service Cloudflare Pages.
          </p>

          <ul>
            <li>
              <strong>Hébergeur :</strong> Cloudflare, Inc.
            </li>
            <li>
              <strong>Adresse :</strong> 101 Townsend Street,
              San Francisco, CA 94107, États-Unis
            </li>
            <li>
              <strong>Téléphone :</strong>{' '}
              <a href="tel:+16503198930">
                +1 (650) 319-8930
              </a>
            </li>
            <li>
              <strong>Site internet :</strong>{' '}
              <a
                href="https://www.cloudflare.com/fr-fr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.cloudflare.com
              </a>
            </li>
          </ul>

          <h3>Hébergement secondaire</h3>

          <p>
            Une version secondaire du site est également hébergée
            par GitHub, Inc., au moyen du service GitHub Pages.
          </p>

          <ul>
            <li>
              <strong>Hébergeur :</strong> GitHub, Inc.
            </li>
            <li>
              <strong>Adresse :</strong> 88 Colin P. Kelly Jr. Street,
              San Francisco, CA 94107, États-Unis
            </li>
            <li>
              <strong>Site internet :</strong>{' '}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com
              </a>
            </li>
            <li>
              <strong>Assistance :</strong>{' '}
              <a
                href="https://support.github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                support.github.com
              </a>
            </li>
          </ul>
        </section>

        <section className="legal-page__section">
          <h2>3. Objet du site</h2>

          <p>
            Le site a pour objet de présenter l’organisation syndicale
            VIGI, son histoire, ses engagements, ses revendications,
            ses publications et ses actions en faveur des personnels
            du ministère de l’Intérieur.
          </p>

          <p>
            Il permet également aux visiteurs de consulter les
            actualités, les vidéos, les tracts et les informations
            syndicales, ainsi que de prendre contact avec l’organisation.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>4. Propriété intellectuelle</h2>

          <p>
            Les textes, photographies, vidéos, documents, logos,
            éléments graphiques et autres contenus présents sur le
            site sont protégés par les dispositions du Code de la
            propriété intellectuelle lorsqu’ils remplissent les
            conditions légales de protection.
          </p>

          <p>
            Les contenus appartenant à des tiers demeurent la
            propriété de leurs titulaires respectifs.
          </p>

          <p>
            Toute reproduction, représentation, modification ou
            exploitation des contenus protégés nécessite
            l’autorisation préalable de leurs titulaires, sauf
            dans les cas autorisés par la législation en vigueur.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>5. Responsabilité</h2>

          <p>
            VIGI s’efforce de fournir des informations exactes et
            régulièrement actualisées. Toutefois, certaines
            informations peuvent évoluer ou comporter des
            erreurs involontaires.
          </p>

          <p>
            Les informations publiées sur le site ne se substituent
            pas à un accompagnement juridique ou administratif
            adapté à chaque situation individuelle.
          </p>

          <p>
            VIGI s’efforce d’assurer la disponibilité du site,
            sans pouvoir garantir un accès permanent et ininterrompu.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>6. Liens et contenus externes</h2>

          <p>
            Le site peut contenir des liens hypertextes et des
            contenus provenant de services externes, notamment
            YouTube, Dailymotion et Google Maps.
          </p>

          <p>
            Ces services disposent de leurs propres conditions
            d’utilisation et politiques de confidentialité.
            VIGI n’exerce pas de contrôle permanent sur les
            contenus publiés par ces services tiers.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>7. Protection des données personnelles</h2>

          <p>
            Les modalités de collecte, de traitement et de protection
            des données personnelles sont détaillées dans notre{' '}
            <Link to="/confidentialite">
              politique de confidentialité
            </Link>.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>8. Droit applicable</h2>

          <p>
            Le présent site est soumis au droit français.
          </p>

          <p>
            Toute question relative à son utilisation peut être
            adressée à{' '}
            <a href="mailto:j.gigou@vigimi.fr">
              j.gigou@vigimi.fr
            </a>.
          </p>
        </section>

        <p className="legal-page__updated">
          Dernière mise à jour : 10 décembre 2026.
        </p>

      </div>
    </main>
  );
}