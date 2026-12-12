
import { Facebook, Instagram } from 'lucide-react';
import { socials } from '../../data/socials.js';
import './SocialSection.css';
import XLogo from '../XLogo/XLogo.jsx';
import TikTokLogo from '../TikTokLogo/TikTokLogo.jsx';

const icons = {
  facebook: Facebook,
  instagram: Instagram,
  tiktok: TikTokLogo,
  x: XLogo,
};

export default function SocialSection() {
  const activeSocials = socials.filter(
    (social) => social.url?.trim() && icons[social.type]
  );

  if (activeSocials.length === 0) return null;

  return (
    <section
      className="section social-section container"
      aria-labelledby="social-title"
    >
      <h2 id="social-title">
        Suivez-nous
      </h2>

      <div className="social-section__grid">
        {activeSocials.map((social) => {
          const Icon = icons[social.type];

          return (
            <div
              className="social-section__card"
              key={social.label}
            >
              <Icon size={36} aria-hidden="true" />

              <h3>{social.label}</h3>

              <a
                className="btn"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Voir notre compte VIGI sur ${social.label}`}
              >
                Voir notre compte
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
