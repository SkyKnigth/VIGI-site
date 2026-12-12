import './Slogan.css';

export default function Slogan() {
  return (
    <section className="slogan">
      <div className="slogan__container">
        <div
          className="slogan__tricolor"
          aria-hidden="true"
        />

        <h2 className="slogan__title">
          Défendre les droits des personnels du ministère
          de l’Intérieur, faire entendre leur voix et agir
          pour leur avenir.
        </h2>

        <div
          className="slogan__line"
          aria-hidden="true"
        />

        <p className="slogan__signature">
          Syndicat VIGI – Un engagement au service des personnels.
        </p>
      </div>
    </section>
  );
}
