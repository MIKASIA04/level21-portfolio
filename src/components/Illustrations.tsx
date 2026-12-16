import React from 'react';

const INK = '#1E1E1E';
const CREAM = '#E7DDD0';
const WHITE = '#FFFFFF';
const BG = '#D8D8D8';

/** Slide 1: Three characters looking up at three floating filament lightbulbs */
export const CoverIllustration: React.FC<{ activeBulb?: number | null; onSelectBulb?: (idx: number) => void }> = ({
  activeBulb,
  onSelectBulb,
}) => (
  <svg viewBox="0 0 760 440" className="l21-svg cover-svg" aria-label="Three creative characters looking up at glowing lightbulbs">
    <defs>
      <radialGradient id="floorShadow1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8A8A8A" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={CREAM} stopOpacity="0.9" />
        <stop offset="100%" stopColor={CREAM} stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Floor shadow */}
    <ellipse cx="380" cy="412" rx="270" ry="22" fill="url(#floorShadow1)" />

    {/* Three Floating Lightbulbs */}
    {[
      { cx: 195, cy: 78, scale: 0.92, rays: false },
      { cx: 382, cy: 58, scale: 1.08, rays: true },
      { cx: 565, cy: 82, scale: 0.92, rays: false },
    ].map((b, idx) => {
      const isLit = activeBulb === idx || (activeBulb == null && idx === 1);
      return (
        <g
          key={idx}
          transform={`translate(${b.cx}, ${b.cy}) scale(${b.scale})`}
          onClick={() => onSelectBulb?.(idx)}
          style={{ cursor: onSelectBulb ? 'pointer' : 'default' }}
          className="bulb-group"
        >
          <g className={isLit ? 'bulb-float-inner is-lit' : 'bulb-float-inner'}>
            {isLit && <circle cx="0" cy="-6" r="46" fill="url(#bulbGlow)" />}
            {/* Radiating burst lines */}
            {(b.rays || isLit) && (
              <g stroke={INK} strokeWidth="2" strokeLinecap="round">
                <line x1="0" y1="-44" x2="0" y2="-56" />
                <line x1="-32" y1="-32" x2="-42" y2="-40" />
                <line x1="32" y1="-32" x2="42" y2="-40" />
                <line x1="-42" y1="-4" x2="-54" y2="-4" />
                <line x1="42" y1="-4" x2="54" y2="-4" />
              </g>
            )}
            {/* Bulb glass */}
            <path
              d="M -22 -10 C -22 -27, 22 -27, 22 -10 C 22 4, 12 10, 11 22 L -11 22 C -12 10, -22 4, -22 -10 Z"
              fill={isLit ? CREAM : WHITE}
              stroke={INK}
              strokeWidth="2.4"
            />
            {/* Filament */}
            <path d="M -6 18 L -6 -2 L -2 -7 L 2 -2 L 6 -7 L 6 18" fill="none" stroke={INK} strokeWidth="1.8" />
            {/* Base */}
            <rect x="-9" y="22" width="18" height="6" rx="1.5" fill={INK} />
            <rect x="-7" y="29" width="14" height="5" rx="1.5" fill={WHITE} stroke={INK} strokeWidth="2" />
          </g>
        </g>
      );
    })}

    {/* Character 1 (Left): Bob-haired freckled woman with hand on chin */}
    <g transform="translate(175, 165)">
      {/* Bob hair */}
      <path d="M -28 32 C -34 2, -20 -24, 6 -24 C 32 -24, 42 -2, 34 34 L 22 30 C 20 12, 16 2, 4 2 C -10 2, -16 12, -16 32 Z" fill={INK} />
      {/* Face */}
      <path d="M -14 8 C -14 28, -4 40, 8 40 C 20 40, 26 28, 26 10 C 26 2, 16 -2, 4 -2 C -8 -2, -14 2, -14 8 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Eyes looking up & freckles */}
      <circle cx="4" cy="14" r="2.2" fill={INK} />
      <circle cx="17" cy="14" r="2.2" fill={INK} />
      <path d="M 1 8 Q 5 5 9 8" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M 14 8 Q 18 5 22 8" fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx="0" cy="21" r="0.9" fill={INK} />
      <circle cx="4" cy="22" r="0.9" fill={INK} />
      <circle cx="19" cy="21" r="0.9" fill={INK} />
      <path d="M 6 29 Q 12 31 16 28" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Torso / jacket */}
      <path d="M -26 62 C -26 46, -12 42, 6 42 C 26 42, 36 52, 38 72 L 42 150 L -32 150 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M -8 44 L 8 92 L 24 44" fill="none" stroke={INK} strokeWidth="2" />
      {/* Hand on chin */}
      <path d="M -22 96 L -8 58 L 8 42 L 16 48 L 2 68 L -10 104" fill={WHITE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Trousers */}
      <path d="M -30 150 L -34 242 L -6 242 L 2 178 L 10 242 L 38 242 L 36 150 Z" fill={INK} />
      <path d="M -34 242 L -44 250 L -6 250 L -6 242 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 10 242 L 10 250 L 48 250 L 38 242 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>

    {/* Character 2 (Center): Messy-haired character in striped shirt & open jacket with tan mechanical arm */}
    <g transform="translate(382, 138)">
      {/* Messy hair */}
      <path d="M -24 22 C -32 -4, -18 -26, 4 -24 C 14 -30, 32 -20, 28 4 C 34 10, 28 24, 20 26 L -18 26 Z" fill={INK} />
      {/* Head */}
      <path d="M -16 8 C -16 30, -6 42, 6 42 C 18 42, 24 30, 24 10 C 24 2, 14 -2, 2 -2 C -10 -2, -16 2, -16 8 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <circle cx="-1" cy="14" r="2.2" fill={INK} />
      <circle cx="12" cy="14" r="2.2" fill={INK} />
      <path d="M -5 8 Q 0 5 4 8" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M 9 8 Q 13 5 17 8" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M 2 29 Q 8 33 14 28" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Striped inner shirt */}
      <path d="M -18 46 L 22 46 L 26 154 L -22 154 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {[62, 76, 90, 104, 118, 132, 146].map((y) => (
        <line key={y} x1="-18" y1={y} x2="22" y2={y} stroke={INK} strokeWidth="2" />
      ))}
      {/* Open jacket lapels */}
      <path d="M -20 46 L -38 58 L -42 156 L -12 156 L -12 52 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <path d="M 24 46 L 42 58 L 46 156 L 16 156 L 16 52 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      {/* Raised tan mechanical/prosthetic right arm pointing up */}
      <g>
        <path d="M 38 66 L 76 18 L 88 26 L 48 80 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <circle cx="82" cy="22" r="7" fill={WHITE} stroke={INK} strokeWidth="2.2" />
        <path d="M 80 15 L 78 -30 L 90 -30 L 88 15 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <circle cx="84" cy="-34" r="6" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <line x1="84" y1="-40" x2="84" y2="-56" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Left arm */}
      <path d="M -36 62 L -52 126 L -40 132 L -26 78" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      {/* Pants & sneakers */}
      <path d="M -36 156 L -40 266 L -8 266 L 2 186 L 12 266 L 44 266 L 40 156 Z" fill={INK} />
      <path d="M -40 266 L -50 276 L -6 276 L -8 266 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 12 266 L 10 276 L 54 276 L 44 266 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
    </g>

    {/* Character 3 (Right): Balding man pointing upward toward right lightbulb */}
    <g transform="translate(572, 168)">
      {/* Head with side hair */}
      <path d="M -18 10 C -18 -8, 22 -8, 22 10 C 22 28, 12 40, 2 40 C -10 40, -18 28, -18 10 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 18 4 C 24 8, 24 20, 18 24" fill={INK} />
      <path d="M -18 8 C -22 12, -22 20, -16 24" fill={INK} />
      <circle cx="-4" cy="14" r="2.2" fill={INK} />
      <circle cx="9" cy="14" r="2.2" fill={INK} />
      <path d="M -8 9 Q -4 6 0 9" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M 5 9 Q 9 6 13 9" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M -2 28 Q 4 31 10 27" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Sweater */}
      <path d="M -26 52 C -24 42, 24 42, 28 54 L 34 150 L -32 150 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      {/* Pointing arm */}
      <path d="M -24 60 L -54 12 L -44 4 L -12 52" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <line x1="-50" y1="6" x2="-58" y2="-10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* Pants */}
      <path d="M -30 150 L -32 238 L -4 238 L 2 176 L 8 238 L 36 238 L 34 150 Z" fill={INK} />
      <path d="M -32 238 L -42 246 L -4 246 L -4 238 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 8 238 L 8 246 L 46 246 L 36 238 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>
  </svg>
);

/** Slide 2: RPG-inspired 3 characters (Wizard, Sword+Shield, Cyclops Runner) */
export const ThesisIllustration: React.FC = () => (
  <svg viewBox="0 0 640 380" className="l21-svg thesis-svg" aria-label="Three RPG-inspired characters marching forward">
    <defs>
      <radialGradient id="floorShadow2" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#888888" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="315" cy="350" rx="250" ry="20" fill="url(#floorShadow2)" />

    {/* Character 1: Wizard hat + sunglasses + sun/star-tipped staff */}
    <g className="thesis-character thesis-character-wizard" transform="translate(105, 118)">
      {/* Staff */}
      <line x1="-38" y1="-34" x2="-18" y2="230" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="-39" cy="-42" r="14" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <path d="M -39 -62 L -39 -56 M -39 -28 L -39 -22 M -59 -42 L -53 -42 M -25 -42 L -19 -42 M -53 -56 L -48 -51 M -25 -28 L -30 -33 M -53 -28 L -48 -33 M -25 -56 L -30 -51" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Wizard Hat */}
      <path d="M -30 22 L 38 22 L 10 -46 Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="4" cy="22" rx="44" ry="8" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      {/* Face & sunglasses */}
      <path d="M -14 28 C -14 48, -4 58, 8 58 C 20 58, 26 48, 26 28 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <rect x="-10" y="34" width="16" height="9" rx="2" fill={INK} />
      <rect x="9" y="34" width="16" height="9" rx="2" fill={INK} />
      <line x1="6" y1="38" x2="9" y2="38" stroke={INK} strokeWidth="2" />
      {/* White shirt & pants */}
      <path d="M -24 62 L 30 62 L 34 152 L -26 152 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M -24 152 L -26 226 L -2 226 L 4 176 L 10 226 L 34 226 L 32 152 Z" fill={INK} />
      <path d="M -26 226 L -34 234 L -2 234 L -2 226 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 10 226 L 10 234 L 42 234 L 34 226 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>

    {/* Character 2: Headband + tan sword and shield */}
    <g className="thesis-character thesis-character-knight" transform="translate(245, 134)">
      {/* Head + headband */}
      <circle cx="8" cy="24" r="22" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <rect x="-14" y="10" width="44" height="9" rx="3" fill={CREAM} stroke={INK} strokeWidth="2" />
      <circle cx="2" cy="26" r="2" fill={INK} />
      <circle cx="15" cy="26" r="2" fill={INK} />
      <circle cx="-2" cy="32" r="0.9" fill={INK} />
      <circle cx="18" cy="32" r="0.9" fill={INK} />
      {/* Shirt */}
      <path d="M -18 48 L 32 48 L 36 136 L -20 136 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Sword */}
      <path d="M -42 -22 L -30 -32 L -12 36 L -24 42 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <rect x="-34" y="34" width="24" height="7" rx="2" transform="rotate(-24 -22 37)" fill={INK} />
      {/* Shield */}
      <path d="M 22 68 L 62 68 L 58 118 C 56 134, 42 144, 42 144 C 42 144, 26 134, 24 118 Z" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <path d="M 42 78 L 42 130 M 30 98 L 54 98" stroke={INK} strokeWidth="2.2" />
      {/* Pants */}
      <path d="M -18 136 L -20 210 L 4 210 L 8 162 L 14 210 L 36 210 L 34 136 Z" fill={INK} />
      <path d="M -20 210 L -28 218 L 4 218 L 4 210 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 14 210 L 14 218 L 44 218 L 36 210 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>

    {/* Character 3: Running figure with giant arched tan cyclops-eye helmet */}
    <g className="thesis-character thesis-character-cyclops" transform="translate(435, 110)">
      {/* Giant arched helmet */}
      <path d="M -52 72 C -54 -22, 54 -22, 52 72 L 38 112 L -38 112 Z" fill={CREAM} stroke={INK} strokeWidth="2.6" />
      {/* Giant Cyclops Eye */}
      <ellipse cx="4" cy="46" rx="26" ry="18" fill={WHITE} stroke={INK} strokeWidth="2.6" />
      <circle cx="8" cy="46" r="10" fill={INK} />
      <circle cx="11" cy="43" r="3" fill={WHITE} />
      {/* Running legs in solid black trousers + white shoes */}
      <path d="M -28 112 L 32 112 L 62 216 L 34 222 L 4 152 L -36 226 L -64 214 Z" fill={INK} />
      <path d="M -64 214 L -82 224 L -48 238 L -36 226 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 34 222 L 34 236 L 76 236 L 62 216 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
    </g>
  </svg>
);

/** Slide 3: Large-scale pondering bust portrait */
export const OperatingSystemIllustration: React.FC = () => (
  <svg viewBox="0 0 420 500" className="l21-svg os-svg" aria-label="Pondering editorial bust portrait">
    <defs>
      <radialGradient id="bustFill" cx="50%" cy="42%" r="55%">
        <stop offset="0%" stopColor="#ECECEC" />
        <stop offset="100%" stopColor="#B8B8B8" />
      </radialGradient>
    </defs>
    {/* Shoulders & Bust */}
    <path
      d="M 40 490 C 48 370, 110 340, 170 330 L 170 282 L 256 282 L 256 330 C 318 340, 376 376, 386 490 Z"
      fill="url(#bustFill)"
      stroke={INK}
      strokeWidth="3.2"
    />
    {/* Hair */}
    <path
      d="M 122 184 C 102 98, 152 36, 224 40 C 304 44, 336 108, 312 192 C 296 142, 266 116, 214 114 C 166 112, 138 144, 122 184 Z"
      fill={INK}
    />
    {/* Face */}
    <path
      d="M 134 156 C 128 242, 162 296, 214 298 C 268 300, 300 248, 298 164 C 296 122, 262 104, 214 104 C 168 104, 138 122, 134 156 Z"
      fill="url(#bustFill)"
      stroke={INK}
      strokeWidth="3.2"
    />
    {/* Ear */}
    <path d="M 298 178 C 316 178, 318 214, 296 220" fill="url(#bustFill)" stroke={INK} strokeWidth="3" />
    {/* Raised eyebrows & thoughtful eyes */}
    <path d="M 156 154 Q 176 140 194 152" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M 226 150 Q 246 136 266 150" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="176" cy="176" rx="8" ry="5" fill={INK} />
    <ellipse cx="244" cy="174" rx="8" ry="5" fill={INK} />
    {/* Nose & mouth */}
    <path d="M 208 172 L 202 222 L 218 226" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 188 252 Q 210 246 232 254" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    {/* Hand & finger resting on chin */}
    <path
      d="M 184 352 L 198 286 C 202 270, 218 270, 220 288 L 216 322 L 244 334 C 254 338, 254 358, 240 368 L 212 396 L 178 386 Z"
      fill={WHITE}
      stroke={INK}
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
  </svg>
);

/** Slide 4: Character lifting & stacking three square service blocks */
export const ArchitectureIllustration: React.FC<{ activeBlock?: number; onSelectBlock?: (idx: number) => void }> = ({
  activeBlock,
  onSelectBlock,
}) => (
  <svg viewBox="0 0 460 460" className="l21-svg arch-svg" aria-label="Character stacking three creative blocks">
    <defs>
      <radialGradient id="floorShadow4" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#777777" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="220" cy="432" rx="180" ry="18" fill="url(#floorShadow4)" />

    {/* Bottom Solid Black Block with white 3-dot speech bubble */}
    <g className="arch-speech-block" onClick={() => onSelectBlock?.(2)} style={{ cursor: onSelectBlock ? 'pointer' : 'default' }}>
      <rect
        x="185"
        y="302"
        width="116"
        height="116"
        rx="8"
        fill={INK}
        stroke={activeBlock === 2 ? CREAM : INK}
        strokeWidth="3"
      />
      <path d="M 218 338 H 268 A 10 10 0 0 1 278 348 V 374 A 10 10 0 0 1 268 384 H 242 L 228 398 V 384 H 218 A 10 10 0 0 1 208 374 V 348 A 10 10 0 0 1 218 338 Z" fill={WHITE} />
      <circle className="arch-dot arch-dot-one" cx="228" cy="361" r="4" fill={INK} />
      <circle className="arch-dot arch-dot-two" cx="243" cy="361" r="4" fill={INK} />
      <circle className="arch-dot arch-dot-three" cx="258" cy="361" r="4" fill={INK} />
    </g>

    {/* Middle Cream Block with black lightbulb */}
    <g className="arch-lightbulb-block" onClick={() => onSelectBlock?.(1)} style={{ cursor: onSelectBlock ? 'pointer' : 'default' }}>
      <rect
        x="196"
        y="176"
        width="114"
        height="114"
        rx="8"
        fill={CREAM}
        stroke={INK}
        strokeWidth={activeBlock === 1 ? '4' : '2.6'}
      />
      <path
        d="M 237 224 C 237 210, 269 210, 269 224 C 269 234, 261 239, 260 248 H 246 C 245 239, 237 234, 237 224 Z"
        fill={INK}
      />
      <rect x="247" y="252" width="12" height="5" rx="1.5" fill={INK} />
      <line x1="253" y1="198" x2="253" y2="205" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="227" y1="212" x2="233" y2="216" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="279" y1="212" x2="273" y2="216" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* Top Cream Block with black diagonal pencil */}
    <g className="arch-pencil-block" onClick={() => onSelectBlock?.(0)} style={{ cursor: onSelectBlock ? 'pointer' : 'default' }}>
      <rect
        x="206"
        y="48"
        width="112"
        height="112"
        rx="8"
        fill={CREAM}
        stroke={INK}
        strokeWidth={activeBlock === 0 ? '4' : '2.6'}
      />
      <g transform="translate(262, 104) rotate(-45)">
        <rect x="-26" y="-8" width="44" height="16" rx="2" fill={INK} />
        <polygon points="18,-8 32,0 18,8" fill={WHITE} stroke={INK} strokeWidth="2" />
        <polygon points="27,-3 32,0 27,3" fill={INK} />
      </g>
    </g>

    {/* Character in cream sweater & textured black pants */}
    <g className="arch-character-motion" transform="translate(110, 148)">
      {/* Head */}
      <path d="M 12 20 C 12 0, 50 0, 50 20 C 50 40, 40 50, 28 50 C 16 50, 12 38, 12 20 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 10 20 C 8 2, 46 -4, 48 16 C 36 8, 22 10, 10 20 Z" fill={INK} />
      <circle cx="38" cy="24" r="2" fill={INK} />
      {/* Cream sweater */}
      <path d="M 4 56 C 4 48, 52 48, 56 60 L 62 156 L -4 156 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      {/* Arms reaching to stack top block */}
      <path d="M 42 74 L 106 24 L 116 34 L 54 92" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <path d="M 14 78 L 88 40 L 94 52 L 24 94" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      {/* Textured black pants */}
      <path d="M -2 156 L -12 266 L 18 266 L 28 192 L 42 266 L 72 266 L 60 156 Z" fill={INK} />
      {/* White shoes */}
      <path d="M -12 266 L -24 276 L 18 276 L 18 266 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 42 266 L 42 276 L 84 276 L 72 266 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>
  </svg>
);

/** Slide 5: Woman juggling 5 floating office/brand objects */
export const BrandJugglingIllustration: React.FC = () => (
  <svg viewBox="0 0 440 340" className="l21-svg brand-svg" aria-label="Woman juggling brand and digital objects">
    <defs>
      <radialGradient id="floorShadow5" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#777777" stopOpacity="0.42" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="220" cy="318" rx="140" ry="15" fill="url(#floorShadow5)" />

    {/* Floating Object 1: Laptop */}
    <g transform="translate(88, 66) rotate(-14)">
      <rect x="-24" y="-18" width="48" height="32" rx="3" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <polygon points="-28,14 28,14 34,22 -34,22" fill={WHITE} stroke={INK} strokeWidth="2.2" />
    </g>
    {/* Floating Object 2: Coffee Mug */}
    <g transform="translate(154, 34) rotate(10)">
      <rect x="-14" y="-14" width="26" height="28" rx="4" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <path d="M 12 -8 C 22 -8, 22 8, 12 8" fill="none" stroke={INK} strokeWidth="2.2" />
    </g>
    {/* Floating Object 3: Computer Mouse */}
    <g transform="translate(222, 24)">
      <rect x="-12" y="-16" width="24" height="34" rx="12" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <line x1="0" y1="-16" x2="0" y2="-2" stroke={INK} strokeWidth="2" />
    </g>
    {/* Floating Object 4: Paperclip */}
    <g transform="translate(292, 38) rotate(24)">
      <path d="M -8 10 V -10 A 8 8 0 0 1 8 -10 V 12 A 5 5 0 0 1 -2 12 V -6" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </g>
    {/* Floating Object 5: Clipboard */}
    <g transform="translate(350, 72) rotate(14)">
      <rect x="-18" y="-22" width="36" height="46" rx="4" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <rect x="-8" y="-26" width="16" height="8" rx="2" fill={INK} />
      <line x1="-10" y1="-6" x2="10" y2="-6" stroke={INK} strokeWidth="2" />
      <line x1="-10" y1="4" x2="10" y2="4" stroke={INK} strokeWidth="2" />
      <line x1="-10" y1="14" x2="4" y2="14" stroke={INK} strokeWidth="2" />
    </g>

    {/* Woman juggling */}
    <g transform="translate(220, 124)">
      <path d="M -26 24 C -30 -4, -14 -20, 0 -20 C 16 -20, 30 -4, 26 26 L -26 26 Z" fill={INK} />
      <circle cx="0" cy="14" r="18" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <circle cx="-6" cy="12" r="2" fill={INK} />
      <circle cx="6" cy="12" r="2" fill={INK} />
      <path d="M -5 21 Q 0 25 5 21" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Raised arms */}
      <path d="M -20 44 L -64 4 L -54 -6 L -12 34" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 20 44 L 64 4 L 54 -6 L 12 34" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Torso */}
      <path d="M -22 36 L 22 36 L 28 112 L -28 112 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Trousers */}
      <path d="M -26 112 L -28 182 L -4 182 L 0 136 L 4 182 L 28 182 L 26 112 Z" fill={INK} />
      <path d="M -28 182 L -36 190 L -4 190 L -4 182 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M 4 182 L 4 190 L 36 190 L 28 182 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>
  </svg>
);

/** Slide 6: Symmetrical Paper Airplane Rider */
export const PaperAirplaneIllustration: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => (
  <svg
    viewBox="0 0 320 220"
    className="l21-svg plane-svg"
    style={{ transform: mirrored ? 'scaleX(-1)' : undefined }}
    aria-label="Character riding a giant paper airplane"
  >
    <defs>
      <radialGradient id="floorShadow6" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7A7A7A" stopOpacity="0.4" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="160" cy="198" rx="120" ry="14" fill="url(#floorShadow6)" />
    {/* Character peeking out of cockpit */}
    <g transform="translate(148, 62)">
      <path d="M -20 18 C -24 -6, -8 -20, 6 -18 C 22 -16, 26 2, 20 22 Z" fill={INK} />
      <circle cx="4" cy="10" r="14" fill={WHITE} stroke={INK} strokeWidth="2" />
      <circle cx="9" cy="8" r="1.8" fill={INK} />
      <circle cx="15" cy="8" r="1.8" fill={INK} />
      <path d="M 2 24 L 22 24 L 24 44 L -4 44 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
    </g>
    {/* Giant Tan Paper Airplane pointing inward/right */}
    <polygon points="34,76 286,118 52,162 84,122" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    <polygon points="84,122 286,118 112,178 96,144" fill="#D5C8B6" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    <line x1="84" y1="122" x2="286" y2="118" stroke={INK} strokeWidth="2" />
  </svg>
);

/** Slide 7: Two characters assembling giant interlocking puzzle pieces */
export const ReachPuzzleIllustration: React.FC = () => (
  <svg viewBox="0 0 540 440" className="l21-svg reach-svg" aria-label="Two characters assembling giant puzzle pieces">
    {/* Bottom solid black puzzle piece */}
    <path className="reach-bottom-piece"
      d="M 120 280 H 180 A 22 22 0 0 1 224 280 H 280 V 326 A 22 22 0 0 1 280 370 V 420 H 120 Z"
      fill={INK}
    />
    {/* Middle light gray white-outlined puzzle piece */}
    <path className="reach-middle-piece"
      d="M 120 140 H 280 V 188 A 22 22 0 0 1 280 232 V 280 H 224 A 22 22 0 0 0 180 280 H 120 Z"
      fill="#D4D4D4"
      stroke={WHITE}
      strokeWidth="2.5"
    />
    {/* Bright white tilted puzzle piece */}
    <g className="reach-floating-white" transform="translate(305, 155) rotate(22)">
      <path
        d="M -70 -65 H 70 V 65 H 22 A 22 22 0 0 1 -22 65 H -70 V 22 A 22 22 0 0 0 -70 -22 Z"
        fill={WHITE}
      />
    </g>
    {/* Black-outlined floating puzzle piece */}
    <g className="reach-floating-outline" transform="translate(382, 275) rotate(6)">
      <path
        d="M -68 -60 H 68 V 60 H -68 V 22 A 22 22 0 0 0 -68 -22 Z"
        fill={BG}
        stroke={INK}
        strokeWidth="2.2"
      />
    </g>

    {/* Kneeling curly-haired character on top of middle piece */}
    <g className="reach-left-character" transform="translate(205, 58)">
      <path d="M -22 -12 C -34 -30, -10 -48, 12 -40 C 32 -44, 42 -20, 26 -4 C 12 4, -12 4, -22 -12 Z" fill={INK} />
      <circle cx="8" cy="-12" r="18" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <circle cx="14" cy="-14" r="2" fill={INK} />
      <circle cx="21" cy="-14" r="1.8" fill={INK} />
      <path d="M 12 -5 Q 17 -2 21 -5" fill="none" stroke={INK} strokeWidth="1.6" />
      {/* Sweater */}
      <path d="M -22 10 C -22 0, 26 2, 30 16 L 34 64 L -26 64 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Arm guiding white puzzle piece */}
      <path d="M 22 18 L 62 -10 L 70 0 L 34 32" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 18 44 L 58 64 L 50 76 L 10 56" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Kneeling legs */}
      <path d="M -26 64 L 30 64 L 26 112 L -58 112 L -58 92 L -20 92 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      {/* Sneaker */}
      <path d="M -58 84 L -78 116 L -54 122 L -46 92 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <circle cx="-54" cy="94" r="4" fill={INK} />
    </g>

    {/* Standing character on the right slotting black-outlined piece */}
    <g className="reach-right-character" transform="translate(442, 164)">
      <path d="M -32 0 C -34 -24, 6 -30, 18 -10 C 12 -4, -12 -2, -32 0 Z" fill={INK} />
      <circle cx="-12" cy="8" r="18" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <circle cx="-19" cy="10" r="2" fill={INK} />
      <path d="M -22 18 Q -16 21 -12 18" fill="none" stroke={INK} strokeWidth="1.6" />
      {/* White-outlined sweater */}
      <path d="M -22 28 C -10 18, 28 24, 42 52 L 54 114 L 8 122 L -16 64 Z" fill="#D4D4D4" stroke={WHITE} strokeWidth="2.2" />
      {/* Arms holding piece */}
      <path d="M -12 50 L -36 108 L -24 114 L 2 62" fill="#D4D4D4" stroke={WHITE} strokeWidth="2.2" />
      {/* Pants */}
      <path d="M 8 122 L 54 114 L 68 236 L 44 238 L 28 156 L 26 238 L 2 238 Z" fill={BG} stroke={INK} strokeWidth="2.2" />
      {/* Sneakers */}
      <path d="M 2 238 L -26 250 L 26 250 L 26 238 Z" fill={BG} stroke={WHITE} strokeWidth="2.2" />
      <path d="M 44 238 L 18 250 L 72 250 L 68 238 Z" fill={BG} stroke={WHITE} strokeWidth="2.2" />
    </g>
  </svg>
);

/** Slide 8: Reclining character on giant cream analog clock face */
export const SearchClockIllustration: React.FC = () => (
  <svg viewBox="0 0 460 400" className="l21-svg search-svg" aria-label="Character reclining on giant cream clock face">
    <defs>
      <radialGradient id="clockShadow" cx="50%" cy="60%" r="50%">
        <stop offset="0%" stopColor="#777777" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="230" cy="240" rx="185" ry="120" fill="url(#clockShadow)" />
    {/* Giant cream clock face cropped at bottom */}
    <circle cx="230" cy="238" r="154" fill={CREAM} stroke={INK} strokeWidth="3" />
    <circle cx="230" cy="238" r="138" fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="3 8" />
    {/* Clock tick marks */}
    {Array.from({ length: 12 }).map((_, i) => {
      const ang = (i * 30 * Math.PI) / 180;
      const x1 = 230 + Math.cos(ang) * 124;
      const y1 = 238 + Math.sin(ang) * 124;
      const x2 = 230 + Math.cos(ang) * 142;
      const y2 = 238 + Math.sin(ang) * 142;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />;
    })}
    {/* Clock hands */}
    <g className="clock-hand clock-hour-hand">
      <line x1="230" y1="238" x2="148" y2="178" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
    <g className="clock-hand clock-minute-hand">
      <line x1="230" y1="238" x2="328" y2="196" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </g>
    <circle cx="230" cy="238" r="8" fill={INK} />

    {/* Reclining curly-haired character */}
    <g transform="translate(210, 128)">
      <path d="M -68 20 C -76 2, -52 -12, -38 -2 C -26 -10, -14 4, -24 18 Z" fill={INK} />
      <circle cx="-44" cy="14" r="14" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M -28 24 L 22 38 L 16 62 L -36 46 Z" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M 18 38 L 88 26 L 94 46 L 42 58 L 82 78 L 70 96 L 12 62 Z" fill={INK} />
    </g>

    {/* White pill badge below center hub with pencil & cursor */}
    <g transform="translate(230, 286)">
      <rect x="-46" y="-18" width="92" height="36" rx="18" fill={WHITE} stroke={INK} strokeWidth="2" />
      <g transform="translate(-14, 0) rotate(-35)">
        <rect x="-10" y="-3.5" width="18" height="7" fill={INK} />
        <polygon points="8,-3.5 14,0 8,3.5" fill={CREAM} stroke={INK} strokeWidth="1.2" />
      </g>
      <polygon points="10,-8 10,9 15,5 20,12 23,10 18,3 24,2" fill={INK} />
    </g>
  </svg>
);

/** Slide 9: Balding man looking through oversized tan binoculars with star lenses */
export const AutomationIllustration: React.FC = () => (
  <svg viewBox="0 0 420 340" className="l21-svg auto-svg" aria-label="Character looking through giant binoculars">
    <defs>
      <radialGradient id="autoGlow" cx="45%" cy="55%" r="50%">
        <stop offset="0%" stopColor="#9A9A9A" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="190" cy="190" r="145" fill="url(#autoGlow)" />

    {/* Muted gray WhatsApp speech-bubble outline behind character */}
    <g transform="translate(155, 86)" opacity="0.28">
      <path
        d="M 0 0 C 52 0, 92 38, 92 86 C 92 134, 52 172, 0 172 C -18 172, -34 167, -48 158 L -84 168 L -72 134 C -84 120, -92 104, -92 86 C -92 38, -52 0, 0 0 Z"
        fill="none"
        stroke="#4A4A4A"
        strokeWidth="12"
      />
      <path
        d="M -28 60 C -34 72, -24 96, -4 112 C 16 128, 34 126, 42 118 L 28 104 C 22 108, 12 104, 2 94 C -8 84, -12 76, -8 70 Z"
        fill="#4A4A4A"
      />
    </g>

    {/* Character */}
    <g transform="translate(145, 130)">
      {/* Head */}
      <circle cx="16" cy="36" r="24" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      <path d="M -8 30 C -12 36, -12 46, -6 50" fill={INK} />
      {/* Sweater */}
      <path d="M -20 66 C -14 54, 42 54, 48 68 L 56 184 L -26 184 Z" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      {/* Arms holding binoculars */}
      <path d="M -18 82 L 42 54 L 54 68 L -4 102" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      <path d="M 38 78 L 82 64 L 86 78 L 44 96" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      {/* Giant Tan Binoculars */}
      <g transform="translate(52, 22)">
        <polygon points="-24,10 56,-6 62,36 -18,38" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="66" cy="8" rx="14" ry="20" fill={WHITE} stroke={INK} strokeWidth="2.4" />
        <ellipse cx="74" cy="24" rx="14" ry="20" fill={WHITE} stroke={INK} strokeWidth="2.4" />
        {/* Star shapes inside lenses */}
        <polygon points="66,-2 69,5 76,6 70,11 72,18 66,14 60,18 62,11 56,6 63,5" fill={INK} />
        <polygon points="74,14 77,21 84,22 78,27 80,34 74,30 68,34 70,27 64,22 71,21" fill={INK} />
      </g>
    </g>
  </svg>
);

/** Slide 10: Three smiling tan puzzle-piece characters walking side-by-side */
export const WebLabIllustration: React.FC = () => (
  <svg viewBox="0 0 600 290" className="l21-svg weblab-svg" aria-label="Three smiling puzzle-piece characters standing together">
    <defs>
      <radialGradient id="floorShadow10" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#777777" stopOpacity="0.45" />
        <stop offset="100%" stopColor={BG} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="300" cy="268" rx="220" ry="16" fill="url(#floorShadow10)" />

    {[175, 300, 425].map((x, idx) => (
      <g key={idx} transform={`translate(${x}, ${idx === 1 ? 82 : 90})`}>
        {/* Smiling tan puzzle-piece upper body/head */}
        <path
          d="M -38 -42 H -14 A 15 15 0 1 1 14 -42 H 38 V -14 A 15 15 0 1 0 38 14 V 44 H -38 V 14 A 15 15 0 1 1 -38 -14 Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="2.4"
        />
        {/* Smiling face */}
        <circle cx="-11" cy="-8" r="2.6" fill={INK} />
        <circle cx="11" cy="-8" r="2.6" fill={INK} />
        <path d="M -10 8 Q 0 18 10 8" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        {/* Solid black trousers & white shoes */}
        <path d="M -28 44 L 28 44 L 32 152 L 6 152 L 0 88 L -6 152 L -32 152 Z" fill={INK} />
        <path d="M -32 152 L -42 162 L 6 162 L 6 152 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
        <path d="M 6 152 L 6 162 L 42 162 L 32 152 Z" fill={WHITE} stroke={INK} strokeWidth="2" />
      </g>
    ))}
  </svg>
);
