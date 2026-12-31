import { useI18n } from '../../i18n/I18nProvider';
import './HeroVisual.css';

/**
 * Decorative hero composition built from CSS shapes and a small inline SVG.
 * It is purely presentational and hidden from assistive technology.
 */
export function HeroVisual() {
  const { t } = useI18n();
  const hero = t.home.hero;

  return (
    <div className="hero-visual" aria-hidden="true">
      <span className="hero-visual__halo" />
      <span className="hero-visual__orbit hero-visual__orbit--outer" />
      <span className="hero-visual__orbit hero-visual__orbit--middle" />
      <span className="hero-visual__orbit hero-visual__orbit--inner" />

      <svg className="hero-visual__path" viewBox="0 0 600 620" fill="none">
        <defs>
          <linearGradient id="hero-path-gradient" x1="60" y1="520" x2="540" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D9B46B" stopOpacity="0" />
            <stop offset="0.5" stopColor="#F0D18F" stopOpacity="0.85" />
            <stop offset="1" stopColor="#D9B46B" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M58 498C160 548 336 502 438 378C506 296 532 186 552 92"
          stroke="url(#hero-path-gradient)"
          strokeWidth="1.4"
          strokeDasharray="5 8"
          className="hero-visual__dash"
        />
        <path d="M92 86L102 110L126 120L102 130L92 154L82 130L58 120L82 110L92 86Z" fill="#D9B46B" opacity="0.85" />
        <path d="M520 472L527 489L544 496L527 503L520 520L513 503L496 496L513 489L520 472Z" fill="#F5F3EE" opacity="0.5" />
      </svg>

      <div className="hero-visual__plate">
        <div className="hero-visual__plate-top">
          <span>{hero.visualTop}</span>
          <span className="hero-visual__coordinates">43°N · 78°E</span>
        </div>

        <div className="hero-visual__monogram-wrap">
          <span className="hero-visual__monogram">K</span>
          <span className="hero-visual__monogram-dot" />
        </div>

        <div className="hero-visual__plate-bottom">
          <span>{hero.visualLabel}</span>
          <span>{hero.visualBottom}</span>
        </div>
      </div>

      <span className="hero-visual__chip hero-visual__chip--one">{hero.chip1}</span>
      <span className="hero-visual__chip hero-visual__chip--two">{hero.chip2}</span>
      <span className="hero-visual__chip hero-visual__chip--three">{hero.chip3}</span>

      <div className="hero-visual__note">
        <span className="dot" />
        <p>{t.common.tagline}</p>
      </div>
    </div>
  );
}
