import type { ProcessId } from '../../types/content';
import './ProcessIllustration.css';

interface ProcessIllustrationProps {
  step: ProcessId;
}

/**
 * Six small abstract illustrations, one per process stage.
 * Built from inline SVG so they stay sharp, lightweight and themeable.
 */
export function ProcessIllustration({ step }: ProcessIllustrationProps) {
  if (step === 'discovery') {
    return (
      <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="pa-discovery-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 150) rotate(90) scale(130)">
            <stop stopColor="#D9B46B" stopOpacity="0.22" />
            <stop offset="1" stopColor="#D9B46B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="240" cy="150" r="138" fill="url(#pa-discovery-glow)" />
        <g className="pa-spin-slow" style={{ transformOrigin: '240px 150px' }}>
          <circle cx="240" cy="150" r="116" stroke="#D9B46B" strokeOpacity="0.24" />
          <circle cx="240" cy="150" r="82" stroke="#F5F3EE" strokeOpacity="0.18" strokeDasharray="3 8" />
          <circle cx="240" cy="150" r="48" stroke="#D9B46B" strokeOpacity="0.5" />
          <circle cx="240" cy="34" r="5" fill="#F0D18F" />
        </g>
        <path d="M84 150H396M240 22V278" stroke="#F5F3EE" strokeOpacity="0.12" strokeDasharray="2 7" />
        <circle cx="290" cy="108" r="9" fill="#D9B46B" />
        <circle cx="290" cy="108" r="21" stroke="#D9B46B" strokeOpacity="0.45" className="pa-pulse" style={{ transformOrigin: '290px 108px' }} />
        <rect x="308" y="80" width="112" height="38" rx="19" fill="#171B22" stroke="#D9B46B" strokeOpacity="0.4" />
        <path d="M324 99H352M362 99H382" stroke="#F5F3EE" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <rect x="132" y="214" width="94" height="34" rx="17" fill="#171B22" stroke="#F5F3EE" strokeOpacity="0.14" />
        <path d="M148 231H172M182 231H198" stroke="#D9B46B" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (step === 'planning') {
    return (
      <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
        <rect x="44" y="44" width="392" height="212" rx="24" fill="#11151B" stroke="#F5F3EE" strokeOpacity="0.12" />
        <path d="M76 84H118M76 84V106M404 216H362M404 216V194" stroke="#D9B46B" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
        <g className="pa-float">
          <rect x="76" y="82" width="102" height="136" rx="16" fill="#171B22" stroke="#D9B46B" strokeOpacity="0.55" />
          <circle cx="98" cy="106" r="7" fill="#D9B46B" />
          <path d="M114 106H150M94 130H160M94 148H146M94 166H154" stroke="#F5F3EE" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
          <rect x="94" y="188" width="44" height="14" rx="7" fill="#D9B46B" fillOpacity="0.2" stroke="#D9B46B" strokeOpacity="0.5" />
        </g>
        <path d="M178 150H194M296 150H312" stroke="#D9B46B" strokeDasharray="3 5" strokeWidth="1.6" />
        <rect x="194" y="102" width="102" height="96" rx="16" fill="#171B22" stroke="#F5F3EE" strokeOpacity="0.16" />
        <path d="M214 126H270M214 144H256M214 162H266M214 180H240" stroke="#F5F3EE" strokeOpacity="0.34" strokeWidth="4" strokeLinecap="round" />
        <g className="pa-float" style={{ animationDelay: '-1.5s' }}>
          <rect x="312" y="74" width="92" height="152" rx="16" fill="#1C212A" stroke="#D9B46B" strokeOpacity="0.55" />
          {[98, 126, 154, 182].map((y, index) => (
            <g key={y}>
              <circle cx="334" cy={y} r="7" fill={index < 3 ? '#D9B46B' : 'none'} stroke="#D9B46B" strokeOpacity="0.6" />
              {index < 3 && <path d={`M${331} ${y}l2 2 4-5`} stroke="#111419" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
              <path d={`M350 ${y}H384`} stroke="#F5F3EE" strokeOpacity={index < 3 ? 0.55 : 0.25} strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
          <rect x="330" y="200" width="56" height="6" rx="3" fill="#D9B46B" fillOpacity="0.5" />
        </g>
        <circle cx="240" cy="44" r="6" fill="#0B0D10" stroke="#D9B46B" strokeOpacity="0.6" />
      </svg>
    );
  }

  if (step === 'design') {
    return (
      <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="pa-design-screen" x1="128" y1="92" x2="360" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1C212A" />
            <stop offset="1" stopColor="#11151B" />
          </linearGradient>
        </defs>
        <g transform="rotate(-6 240 150)">
          <rect x="108" y="74" width="252" height="164" rx="16" fill="#0E1117" stroke="#F5F3EE" strokeOpacity="0.12" />
        </g>
        <g className="pa-float">
          <rect x="120" y="62" width="264" height="176" rx="18" fill="url(#pa-design-screen)" stroke="#D9B46B" strokeOpacity="0.5" />
          <path d="M120 96H384" stroke="#F5F3EE" strokeOpacity="0.1" />
          <circle cx="141" cy="79" r="3.5" fill="#D9B46B" />
          <circle cx="154" cy="79" r="3.5" fill="#F5F3EE" fillOpacity="0.25" />
          <circle cx="167" cy="79" r="3.5" fill="#F5F3EE" fillOpacity="0.25" />
          <text x="150" y="184" fill="#F0D18F" fontFamily="Georgia, 'Times New Roman', serif" fontSize="68" fontStyle="italic">Aa</text>
          <path d="M268 132H352M268 150H338M268 168H346" stroke="#F5F3EE" strokeOpacity="0.36" strokeWidth="5" strokeLinecap="round" />
          <rect x="268" y="188" width="76" height="24" rx="12" fill="#D9B46B" />
          <path d="M286 200H320" stroke="#111419" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="pa-float" style={{ animationDelay: '-2s' }}>
          <rect x="306" y="212" width="126" height="56" rx="16" fill="#171B22" stroke="#F5F3EE" strokeOpacity="0.14" />
          <circle cx="332" cy="240" r="11" fill="#D9B46B" />
          <circle cx="360" cy="240" r="11" fill="#C98F6B" />
          <circle cx="388" cy="240" r="11" fill="#8FA6C9" />
          <circle cx="414" cy="240" r="9" stroke="#F5F3EE" strokeOpacity="0.35" strokeDasharray="2 4" />
        </g>
        <path d="M70 226C112 190 118 130 176 122" stroke="#D9B46B" strokeOpacity="0.7" strokeDasharray="4 6" strokeWidth="1.5" />
        <circle cx="70" cy="226" r="4.5" fill="#0B0D10" stroke="#D9B46B" strokeWidth="1.5" />
        <circle cx="176" cy="122" r="4.5" fill="#0B0D10" stroke="#D9B46B" strokeWidth="1.5" />
      </svg>
    );
  }

  if (step === 'development') {
    return (
      <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
        <g className="pa-float">
          <rect x="64" y="58" width="352" height="184" rx="20" fill="#11151B" stroke="#F5F3EE" strokeOpacity="0.14" />
          <path d="M64 96H416" stroke="#F5F3EE" strokeOpacity="0.1" />
          <circle cx="88" cy="77" r="4" fill="#D9B46B" />
          <circle cx="102" cy="77" r="4" fill="#F5F3EE" fillOpacity="0.22" />
          <circle cx="116" cy="77" r="4" fill="#F5F3EE" fillOpacity="0.22" />
          <path d="M166 132L140 152L166 172M230 132L256 152L230 172" stroke="#D9B46B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M208 120L190 184" stroke="#F0D18F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M292 122H360M292 146H382M292 170H346M292 194H368" stroke="#F5F3EE" strokeOpacity="0.38" strokeWidth="6" strokeLinecap="round" />
          <path d="M292 194H334" stroke="#D9B46B" strokeWidth="6" strokeLinecap="round" className="pa-blink" />
          <rect x="336" y="180" width="8" height="26" rx="2" fill="#F0D18F" className="pa-blink" />
        </g>
        <g className="pa-float" style={{ animationDelay: '-1.8s' }}>
          <rect x="352" y="206" width="88" height="46" rx="14" fill="#1C212A" stroke="#D9B46B" strokeOpacity="0.5" />
          <path d="M372 229l8 8 16-18" stroke="#D9B46B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M406 224H424M406 235H418" stroke="#F5F3EE" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M46 100L34 112L46 124M28 112H16" stroke="#D9B46B" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (step === 'testing') {
    return (
      <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
        <circle cx="186" cy="152" r="102" fill="#11151B" stroke="#F5F3EE" strokeOpacity="0.1" />
        <circle cx="186" cy="152" r="76" fill="none" stroke="#D9B46B" strokeOpacity="0.35" strokeDasharray="16 10" strokeWidth="2" />
        <circle cx="186" cy="152" r="76" fill="none" stroke="#D9B46B" strokeWidth="2" strokeDasharray="330 480" strokeLinecap="round" className="pa-spin-slow" style={{ transformOrigin: '186px 152px' }} />
        <circle cx="186" cy="152" r="48" fill="#171B22" stroke="#D9B46B" strokeOpacity="0.6" />
        <path d="M164 152L180 168L210 134" stroke="#F0D18F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="pa-draw" />
        <g className="pa-float">
          <rect x="300" y="58" width="104" height="184" rx="22" fill="#171B22" stroke="#D9B46B" strokeOpacity="0.5" />
          <rect x="332" y="72" width="40" height="7" rx="3.5" fill="#F5F3EE" fillOpacity="0.2" />
          <rect x="316" y="96" width="72" height="44" rx="10" fill="#1C212A" stroke="#F5F3EE" strokeOpacity="0.12" />
          <path d="M326 118H352M326 129H366" stroke="#F5F3EE" strokeOpacity="0.36" strokeWidth="4" strokeLinecap="round" />
          {[156, 182, 208].map((y) => (
            <g key={y}>
              <circle cx="324" cy={y} r="7" fill="#D9B46B" fillOpacity="0.18" stroke="#D9B46B" strokeOpacity="0.6" />
              <path d={`M${321} ${y}l2 2 4-5`} stroke="#F0D18F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M340 ${y}H378`} stroke="#F5F3EE" strokeOpacity="0.32" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
        </g>
        <g className="pa-float" style={{ animationDelay: '-2.4s' }}>
          <rect x="62" y="216" width="118" height="40" rx="20" fill="#171B22" stroke="#F5F3EE" strokeOpacity="0.14" />
          <circle cx="86" cy="236" r="8" fill="#D9B46B" />
          <path d="M83 236l2 2 4-5" stroke="#111419" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M104 236H162" stroke="#F5F3EE" strokeOpacity="0.38" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="process-art" viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="pa-launch-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 166) rotate(90) scale(150)">
          <stop stopColor="#D9B46B" stopOpacity="0.22" />
          <stop offset="1" stopColor="#D9B46B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="166" r="138" fill="url(#pa-launch-glow)" />
      <ellipse cx="240" cy="242" rx="150" ry="34" stroke="#D9B46B" strokeOpacity="0.24" />
      <ellipse cx="240" cy="242" rx="104" ry="22" stroke="#F5F3EE" strokeOpacity="0.12" strokeDasharray="3 7" />
      <path d="M112 238C150 206 330 206 368 238" stroke="#D9B46B" strokeOpacity="0.35" strokeDasharray="4 6" />
      <g className="pa-float">
        <path d="M240 38C272 72 282 114 272 156L240 186L208 156C198 114 208 72 240 38Z" fill="#1C212A" stroke="#D9B46B" strokeOpacity="0.7" strokeWidth="1.8" />
        <circle cx="240" cy="112" r="15" fill="#0F1319" stroke="#F0D18F" strokeOpacity="0.8" strokeWidth="2" />
        <circle cx="240" cy="112" r="6" fill="#D9B46B" />
        <path d="M210 154L182 184L218 174M270 154L298 184L262 174" fill="#171B22" stroke="#D9B46B" strokeOpacity="0.55" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M240 184C230 208 230 226 240 250C250 226 250 208 240 184Z" fill="#D9B46B" fillOpacity="0.85" />
      </g>
      <g className="pa-spin-slow" style={{ transformOrigin: '240px 166px' }}>
        <circle cx="240" cy="166" r="128" stroke="#F5F3EE" strokeOpacity="0.1" strokeDasharray="2 10" />
      </g>
      <path d="M84 96L90 112L106 118L90 124L84 140L78 124L62 118L78 112L84 96Z" fill="#D9B46B" opacity="0.9" />
      <path d="M388 72L392 84L404 88L392 92L388 104L384 92L372 88L384 84L388 72Z" fill="#F5F3EE" opacity="0.5" />
      <circle cx="394" cy="176" r="4" fill="#D9B46B" fillOpacity="0.7" />
      <circle cx="88" cy="190" r="3" fill="#F5F3EE" fillOpacity="0.4" />
    </svg>
  );
}
