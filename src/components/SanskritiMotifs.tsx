import React from 'react';
import { Language } from '../data/templeContent';

/**
 * Mangal Torana (मङ्गल तोरण) — Traditional mango-leaf (Amra-Pallava) & marigold festoon
 * architectural ribbon welcoming devotees at the temple portal threshold.
 */
export const MangalTorana: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden bg-gradient-to-b from-[#9A3412]/10 to-transparent border-b border-[#D6C2A3]/70 select-none"
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-6 sm:h-7 block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top Sacred Kumkum & Gold Thread */}
        <line x1="0" y1="2" x2="1200" y2="2" stroke="#9A3412" strokeWidth="2.5" />
        <line x1="0" y1="5" x2="1200" y2="5" stroke="#B45309" strokeWidth="0.9" strokeOpacity="0.6" />

        {/* Repeating Torana Scallops with Mango Leaves & Marigold Beads */}
        {Array.from({ length: 15 }).map((_, i) => {
          const x = i * 80;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              {/* Garland swag arc */}
              <path
                d="M0 3 Q40 24 80 3"
                stroke="#B45309"
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
              {/* Twin Mango Leaves (Amra-Pallava) */}
              <path
                d="M20 11 C15 17 17 24 22 26 C26 22 25 15 20 11 Z"
                fill="#166534"
                fillOpacity="0.72"
              />
              <path
                d="M60 11 C65 17 63 24 58 26 C54 22 55 15 60 11 Z"
                fill="#166534"
                fillOpacity="0.72"
              />
              {/* Center Marigold Flower (Genda Pushpa) */}
              <circle cx="40" cy="17" r="4.8" fill="#D97706" />
              <circle cx="40" cy="17" r="2.6" fill="#F59E0B" />
              <circle cx="40" cy="17" r="1.1" fill="#9A3412" />
              {/* Flanking Kumkum Buds */}
              <circle cx="0" cy="6" r="2.2" fill="#9A3412" />
              <circle cx="80" cy="6" r="2.2" fill="#9A3412" />
              {/* Lower tiny gold tassel drop */}
              <path
                d="M40 22 L38 28 L42 28 Z"
                fill="#9A3412"
                fillOpacity="0.85"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Mangalacharan (मङ्गलाचरण) — Traditional Sanskrit auspicious invocation header strip
 * flanked by delicate lotus & Kalasha ornaments.
 */
export const MangalacharanCrest: React.FC<{ lang: Language }> = ({ lang }) => {
  const invocation =
    lang === 'en'
      ? '॥ श्री गणेशाय नमः · जय श्री राम · ॐ नमः शिवाय ॥'
      : lang === 'hi'
      ? '॥ श्री गणेशाय नमः · जय सियाराम · ॐ नमः शिवाय ॥'
      : '॥ श्रीगणेशाय नमः · श्रीरामचन्द्राय नमः · ॐ नमः शिवाय ॥';

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 py-2 text-center select-none">
      <LotusFlourish flip={false} />
      <p className="font-serif-display text-xs sm:text-sm font-semibold tracking-wider text-[#9A3412]">
        {invocation}
      </p>
      <LotusFlourish flip={true} />
    </div>
  );
};

const LotusFlourish: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    viewBox="0 0 64 16"
    fill="none"
    aria-hidden="true"
    className={`w-10 sm:w-14 h-3.5 text-[#B45309] shrink-0 ${
      flip ? 'scale-x-[-1]' : ''
    }`}
  >
    <path
      d="M2 8 H42"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.55"
    />
    <path
      d="M44 8 C47 3 53 3 56 8 C53 13 47 13 44 8 Z"
      stroke="#9A3412"
      strokeWidth="1.2"
      fill="#F59E0B"
      fillOpacity="0.2"
    />
    <circle cx="50" cy="8" r="1.5" fill="#9A3412" />
    <circle cx="60" cy="8" r="1.3" fill="currentColor" />
  </svg>
);

/**
 * SacredLotusDivider (पद्म विभाजक) — Carved temple stone chapter separator
 * featuring an 8-petal Padma (lotus) medallion with optional sacred emblem.
 */
export const SacredLotusDivider: React.FC<{
  symbol?: 'om' | 'lotus' | 'kalasha' | 'trishul';
  className?: string;
}> = ({ symbol = 'lotus', className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 sm:gap-5 select-none ${className}`}
    >
      <div className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-[#B45309]/45 to-[#9A3412]/70" />
      <div className="flex items-center gap-2 text-[#9A3412]">
        <svg viewBox="0 0 24 12" className="w-5 h-2.5 text-[#B45309]" fill="none">
          <path
            d="M22 6 C16 1 10 1 2 6 C10 11 16 11 22 6 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>

        {symbol === 'om' ? (
          <span className="font-serif-display text-lg sm:text-xl font-bold leading-none text-[#9A3412] px-1">
            ॐ
          </span>
        ) : symbol === 'kalasha' ? (
          <KalashaIcon className="w-6 h-6 text-[#9A3412]" />
        ) : symbol === 'trishul' ? (
          <BilvaTrishulIcon className="w-6 h-6 text-[#9A3412]" />
        ) : (
          <PadmaMandalaIcon className="w-6 h-6 text-[#9A3412]" />
        )}

        <svg
          viewBox="0 0 24 12"
          className="w-5 h-2.5 text-[#B45309] scale-x-[-1]"
          fill="none"
        >
          <path
            d="M22 6 C16 1 10 1 2 6 C10 11 16 11 22 6 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      </div>
      <div className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-[#B45309]/45 to-[#9A3412]/70" />
    </div>
  );
};

/**
 * Padma Mandala (अष्टदल कमल) — 8-Petal Sacred Lotus Symbol
 */
export const PadmaMandalaIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="16" cy="16" r="14" stroke="#B45309" strokeWidth="0.9" strokeOpacity="0.45" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <path
        key={deg}
        d="M16 4 C18.5 8 18.5 12 16 14.5 C13.5 12 13.5 8 16 4 Z"
        transform={`rotate(${deg} 16 16)`}
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    ))}
    <circle cx="16" cy="16" r="3" fill="#B45309" />
  </svg>
);

/**
 * Purna Kalasha (मङ्गल कलश) — Auspicious Temple Vessel with Coconut & Mango Leaves
 */
export const KalashaIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Mango leaves fanning from neck */}
    <path d="M16 11 C12 7 8 7 6 10 C9 11 12 12 16 12 Z" fill="#166534" fillOpacity="0.8" />
    <path d="M16 11 C20 7 24 7 26 10 C23 11 20 12 16 12 Z" fill="#166534" fillOpacity="0.8" />
    <path d="M16 10 C14 6 13 4 16 3 C19 4 18 6 16 10 Z" fill="#B45309" />
    {/* Sacred Kalasha vessel body */}
    <path
      d="M11 12 H21 L19.5 15 C23.5 17 24.5 23 20.5 27 H11.5 C7.5 23 8.5 17 12.5 15 L11 12 Z"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Sacred Tilak mark on Kalasha */}
    <path d="M16 18 V24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="16" cy="20.5" r="1.2" fill="#B45309" />
    <line x1="10" y1="28.5" x2="22" y2="28.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/**
 * Bilva Patra & Trishul Emblem (त्रिशूल एवं त्रिदल बिल्वपत्र) — For Adhipati Mahadeva & Vilva Brksa
 */
export const BilvaTrishulIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 4 V28"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M9 8 C9 15 12 17 16 17 C20 17 23 15 23 8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M16 4 L13.8 7.5 H18.2 L16 4 Z" fill="currentColor" />
    <path d="M9 6.5 L7.5 9.5 H10.5 L9 6.5 Z" fill="currentColor" />
    <path d="M23 6.5 L21.5 9.5 H24.5 L23 6.5 Z" fill="currentColor" />
    {/* Subtle Tripundra three horizontal lines */}
    <line x1="12.5" y1="21.5" x2="19.5" y2="21.5" stroke="#B45309" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="12.5" y1="24" x2="19.5" y2="24" stroke="#B45309" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

/**
 * Brass Temple Deepam (प्रज्वलित दीप) — Traditional oil lamp silhouette
 */
export const BrassDeepamIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Glowing flame */}
    <path
      d="M16 4 C19 9 20 12 16 16 C12 12 13 9 16 4 Z"
      fill="#F59E0B"
      stroke="#9A3412"
      strokeWidth="1"
    />
    <path
      d="M16 8.5 C17.4 11 17.6 13 16 14.8 C14.4 13 14.6 11 16 8.5 Z"
      fill="#FEF3C7"
    />
    {/* Brass diya bowl */}
    <path
      d="M6 19 C9 25 23 25 26 19 C22 20.5 10 20.5 6 19 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M12 26.5 H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * Carved Temple Corner Filigree — Applied delicately to the 4 corners of sacred Pothi / Shloka panels
 */
export const PothiCornerOrnament: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
}> = ({ position }) => {
  const posClasses = {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2 -scale-x-100',
    bl: 'bottom-2 left-2 -scale-y-100',
    br: 'bottom-2 right-2 scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-5 h-5 text-[#B45309]/55 ${posClasses}`}
    >
      <path
        d="M2 22 V6 C2 3.8 3.8 2 6 2 H22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 15 V8 C6 6.9 6.9 6 8 6 H15"
        stroke="#9A3412"
        strokeWidth="1"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="1.4" fill="#9A3412" />
    </svg>
  );
};

/**
 * Nagara Temple Shikhara Architectural Horizon — Subtle carved temple skyline
 * sitting gracefully along the top crest of the dark sandalwood footer.
 */
export const TempleShikharaHorizon: React.FC = () => (
  <div
    aria-hidden="true"
    className="w-full overflow-hidden bg-[#FBF8F1] leading-none select-none"
  >
    <svg
      viewBox="0 0 1200 58"
      preserveAspectRatio="xMidYMax slice"
      className="w-full h-10 sm:h-14 block"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle golden temple contour lines */}
      <path
        d="M0 58 H1200 V46 H740 L718 38 L700 42 L680 30 L660 36 L632 22 L614 14 L600 4 L586 14 L568 22 L540 36 L520 30 L500 42 L482 38 L460 46 H0 V58 Z"
        fill="#1C1917"
      />
      {/* Delicate gold Shikhara kalasha & dhwaja crest */}
      <path
        d="M600 4 L586 14 L568 22 L540 36 L520 30 L500 42 L482 38 L460 46 H0 M600 4 L614 14 L632 22 L660 36 L680 30 L700 42 L718 38 L740 46 H1200"
        stroke="#D97706"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      {/* Saffron Dhwaja (Temple Flag) fluttering softly from Kalasha */}
      <line x1="600" y1="0" x2="600" y2="6" stroke="#F59E0B" strokeWidth="1.2" />
      <path d="M600 1 L612 3.5 L600 6 Z" fill="#EA580C" />
    </svg>
  </div>
);
