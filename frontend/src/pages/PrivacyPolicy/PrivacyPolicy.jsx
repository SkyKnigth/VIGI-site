import '../LegalPages.css';

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="legal-page__container">

        <header className="legal-page__header">
          <h1>Politique de confidentialité</h1>
          <div className="legal-page__tricolor" aria-hidden="true" />
        </header>

        <section className="legal-page__section">
          <h2>1. Préambule</h2>

          <p>
            VIGI – Ministère de l’Intérieur accorde une importance
            particulière au respect de la vie privée et à la
            protection des données personnelles des utilisateurs
            de son site internet.
          </p>

          <p>
            La présente politique s’inscrit dans le cadre du
            règlement général sur la protection des données
            (RGPD), règlement européen 2016/679, et de la loi
            Informatique et Libertés du 6 janvier 1978 modifiée.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>2. Responsable du traitement</h2>

          <p>
            Le responsable du traitement des données personnelles
            est VIGI – Ministère de l’Intérieur.
          </p>

          <ul>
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
          </ul>
        </section>

        <section className="legal-page__section">
          <h2>3. Données personnelles collectées</h2>

          <p>
            Dans le cadre de l’utilisation du site, les données
            suivantes peuvent être collectées :
          </p>

          <ul>
            <li>Nom et prénom ;</li>
            <li>Adresse électronique ;</li>
            <li>Objet de la demande ;</li>
            <li>Contenu des messages transmis ;</li>
            <li>Informations volontairement communiquées ;</li>
            <li>Données techniques de connexion et de navigation.</li>
          </ul>

          <p>
            Les champs obligatoires sont identifiés dans les
            formulaires. Leur absence peut empêcher le traitement
            de la demande.
          </p>

          <p>
            L’espace adhérent n’étant pas actuellement opérationnel,
            aucune donnée de compte utilisateur n’est collectée
            par cet espace.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>4. Finalités du traitement</h2>

          <p>
            Les données personnelles peuvent être traitées afin de :
          </p>

          <ul>
            <li>Répondre aux demandes de contact et de renseignements ;</li>
            <li>Informer et accompagner les personnels ;</li>
            <li>Traiter les sollicitations adressées à VIGI ;</li>
            <li>Assurer le fonctionnement et la sécurité du site ;</li>
            <li>Prévenir les utilisations abusives des formulaires ;</li>
            <li>Respecter les obligations légales applicables.</li>
          </ul>
        </section>

        <section className="legal-page__section">
          <h2>5. Bases légales des traitements</h2>

          <p>
            Selon la nature du traitement, celui-ci peut reposer sur :
          </p>

          <ul>
            <li>
              L’intérêt légitime de VIGI à répondre aux demandes
              et à assurer le fonctionnement de son site ;
            </li>
            <li>
              L’exécution de mesures précontractuelles,
              lorsque celles-ci sont applicables ;
            </li>
            <li>
              Le consentement de l’utilisateur, notamment
              pour certains contenus externes ;
            </li>
            <li>
              Le respect des obligations légales auxquelles
              VIGI est soumis.
            </li>
          </ul>
        </section>

        <section className="legal-page__section">
          <h2>6. Protection des données syndicales</h2>

          <p>
            Les informations susceptibles de révéler une appartenance
            syndicale constituent une catégorie particulière de
            données personnelles au sens de l’article 9 du RGPD.
          </p>

          <p>
            Ces données font l’objet d’une protection renforcée
            et ne peuvent être traitées que dans les conditions
            autorisées par la réglementation applicable.
          </p>

          <p>
            Leur traitement peut notamment relever des activités
            légitimes d’une organisation syndicale, dans les
            limites prévues par l’article 9, paragraphe 2,
            point d), du RGPD, ou d’une autre exception
            légalement applicable.
          </p>

          <p>
            L’accès à ces informations doit être limité aux
            personnes habilitées à traiter les demandes concernées.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>7. Destinataires des données</h2>

          <p>Les données personnelles peuvent être accessibles :</p>

          <ul>
            <li>
              Aux représentants habilités de VIGI chargés
              du traitement des demandes ;
            </li>
            <li>
              Aux prestataires techniques nécessaires au
              fonctionnement du site et à la transmission
              des messages ;
            </li>
            <li>
              Aux autorités compétentes lorsqu’une obligation
              légale l’impose.
            </li>
          </ul>

          <p>
            Les données personnelles ne sont pas destinées
            à être vendues ou commercialisées.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>8. Prestataires et services externes</h2>

          <h3>Cloudflare Pages</h3>

          <p>
            Service assurant l’hébergement principal du site internet,
            la distribution de ses contenus et la protection de son
            infrastructure réseau.
          </p>

          <p>
            Dans le cadre de ces services, Cloudflare peut traiter
            certaines données techniques, notamment les adresses IP
            et les informations relatives aux connexions.
          </p>

          <a
            href="https://www.cloudflare.com/fr-fr/privacypolicy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de Cloudflare
          </a>

          <h3>GitHub Pages</h3>

          <p>
            Service assurant l’hébergement secondaire du site internet.
            GitHub est également utilisé pour la gestion du code source
            et le déploiement des mises à jour.
          </p>

          <a
            href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de GitHub
          </a>

          <h3>EmailJS</h3>

          <p>
            Service permettant la transmission des messages
            envoyés depuis le formulaire de contact vers
            l’adresse électronique de VIGI.
          </p>

          <a
            href="https://www.emailjs.com/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité d’EmailJS
          </a>

          <h3>Google Gmail</h3>

          <p>
            Service de messagerie utilisé pour assurer la transmission
            des messages envoyés depuis le formulaire de contact.
          </p>

          <a
            href="https://policies.google.com/privacy?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de Google
          </a>

          <h3>YouTube</h3>

          <p>
            Service permettant la consultation de contenus vidéo.
          </p>

          <a
            href="https://policies.google.com/privacy?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de YouTube
          </a>

          <h3>Dailymotion</h3>

          <p>
            Service permettant la consultation de contenus vidéo.
          </p>

          <a
            href="https://www.dailymotion.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de Dailymotion
          </a>

          <h3>Google Maps</h3>

          <p>
            Service permettant l’affichage de cartes géographiques
            interactives après autorisation de l’utilisateur.
          </p>

          <a
            href="https://policies.google.com/privacy?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politique de confidentialité de Google Maps
          </a>
        </section>

        <section className="legal-page__section">
          <h2>9. Transferts internationaux de données</h2>

          <p>
            Certains prestataires techniques peuvent être amenés
            à traiter des données personnelles en dehors de
            l’Union européenne.
          </p>

          <p>
            Ces transferts doivent être encadrés conformément
            aux dispositions du chapitre V du RGPD, notamment
            au moyen de décisions d’adéquation ou de garanties
            appropriées.
          </p>

          <p>
            Les garanties applicables à chaque prestataire
            restent à confirmer après vérification de leurs
            conditions contractuelles.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>10. Durée de conservation</h2>

          <p>
            Les données personnelles sont conservées pendant
            une durée limitée et proportionnée aux finalités
            pour lesquelles elles sont collectées.
          </p>

          <ul>
            <li>
              Demandes de contact : durée à confirmer par VIGI.
            </li>
            <li>
              Demandes d’accompagnement : durée à confirmer par VIGI.
            </li>
            <li>
              Données techniques : selon les durées applicables
              aux services utilisés.
            </li>
          </ul>

          <p>
            Certaines données peuvent être conservées plus longtemps
            lorsque cela est nécessaire au respect d’une obligation
            légale ou à la constatation, à l’exercice ou à la
            défense de droits en justice.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>11. Cookies et traceurs</h2>

          <p>
            Le site peut utiliser des cookies et des technologies
            similaires nécessaires à son fonctionnement et
            à sa sécurité.
          </p>

          <p>
            Les contenus provenant de plateformes externes,
            notamment YouTube, Dailymotion et Google Maps,
            peuvent entraîner le dépôt de cookies ou
            l’utilisation de traceurs par leurs fournisseurs.
          </p>

          <p>
            Les traceurs non essentiels soumis au consentement
            ne doivent être activés qu’après autorisation
            de l’utilisateur.
          </p>

          <p>
            L’utilisateur doit pouvoir refuser ces traceurs
            et retirer son consentement à tout moment,
            aussi facilement qu’il l’a accordé.
          </p>

          <p>
            Pour Google Maps, l’utilisateur peut retirer son
            autorisation directement depuis la page de contact,
            à l’aide du bouton prévu à cet effet.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>12. Sécurité des données</h2>

          <p>
            VIGI veille à mettre en œuvre des mesures techniques
            et organisationnelles adaptées afin de protéger
            les données personnelles contre :
          </p>

          <ul>
            <li>Les accès non autorisés ;</li>
            <li>La divulgation accidentelle ;</li>
            <li>La perte ou la destruction ;</li>
            <li>La modification non autorisée ;</li>
            <li>Les utilisations abusives.</li>
          </ul>

          <p>
            Les communications avec le site sont protégées
            par le protocole HTTPS.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>13. Droits des utilisateurs</h2>

          <p>
            Conformément à la réglementation applicable,
            chaque personne dispose, selon les conditions
            prévues par le RGPD :
          </p>

          <ul>
            <li>D’un droit d’accès ;</li>
            <li>D’un droit de rectification ;</li>
            <li>D’un droit à l’effacement ;</li>
            <li>D’un droit à la limitation du traitement ;</li>
            <li>D’un droit d’opposition ;</li>
            <li>D’un droit à la portabilité ;</li>
            <li>
              Du droit de retirer son consentement lorsque
              le traitement repose sur celui-ci.
            </li>
          </ul>

          <p>
            Ces droits peuvent être exercés par courrier
            électronique à l’adresse suivante :{' '}
            <a href="mailto:j.gigou@vigimi.fr">
              j.gigou@vigimi.fr
            </a>.
          </p>

          <p>Ou par courrier postal :</p>

          <address>
            VIGI – Ministère de l’Intérieur
            <br />
            7, rue Descartes
            <br />
            95330 Domont – France
          </address>

          <p>
            Une réponse est apportée dans les délais prévus
            par la réglementation applicable.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>14. Réclamation auprès de la CNIL</h2>

          <p>
            Toute personne estimant que ses droits ne sont
            pas respectés peut introduire une réclamation
            auprès de la Commission nationale de
            l’informatique et des libertés (CNIL).
          </p>

          <a
            href="https://www.cnil.fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.cnil.fr
          </a>
        </section>

        <section className="legal-page__section">
          <h2>15. Modification de la politique de confidentialité</h2>

          <p>
            La présente politique de confidentialité pourra
            être actualisée afin de tenir compte des évolutions
            législatives, réglementaires, organisationnelles
            et techniques du site.
          </p>
        </section>

        <p className="legal-page__updated">
          Dernière mise à jour : 10 décembre 2026.
        </p>

      </div>
    </main>
  );
}