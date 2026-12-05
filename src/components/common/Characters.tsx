import React from 'react'

export type HerMood = 'happy' | 'shy' | 'curious' | 'upset' | 'blushing'
export type HimMood =
  | 'happy'
  | 'nervous'
  | 'confused'
  | 'laughing'
  | 'angry'
  | 'hungry'
  | 'sleepy'
  | 'sad'
  | 'innocent'

export type OutfitTheme = 'casual' | 'puja' | 'rainy' | 'night'

interface HerProps {
  mood?: HerMood
  outfit?: OutfitTheme
  facing?: 'left' | 'right'
  holdingFlower?: string | null
  className?: string
}

export const HerCharacter: React.FC<HerProps> = ({
  mood = 'happy',
  outfit = 'casual',
  facing = 'right',
  holdingFlower = null,
  className = 'w-24 h-36',
}) => {
  const topColor =
    outfit === 'puja'
      ? '#C83E4D'
      : outfit === 'rainy'
        ? '#8D6E82'
        : outfit === 'night'
          ? '#D97F8C'
          : '#F29CA3'
  const accentColor =
    outfit === 'puja' ? '#F4C15D' : outfit === 'rainy' ? '#E4D5DF' : '#FFF3E8'

  return (
    <svg
      viewBox="0 0 120 175"
      className={className}
      style={{ transform: facing === 'left' ? 'scaleX(-1)' : undefined }}
      aria-label="Sayantika"
    >
      {/* Back Hair */}
      <path
        d="M28 52 C22 78, 22 118, 30 132 C38 124, 42 104, 44 82 L76 82 C78 104, 82 124, 90 132 C98 118, 98 78, 92 52 C88 14, 32 14, 28 52 Z"
        fill="#2A1B22"
      />
      {/* Shadow under feet */}
      <ellipse cx="60" cy="166" rx="22" ry="5" fill="rgba(59,31,39,0.16)" />

      {/* Legs */}
      <rect x="47" y="132" width="9" height="28" rx="4" fill="#F2C6A7" />
      <rect x="64" y="132" width="9" height="28" rx="4" fill="#F2C6A7" />
      {/* Shoes */}
      <ellipse cx="51" cy="161" rx="7" ry="4" fill="#6B2737" />
      <ellipse cx="69" cy="161" rx="7" ry="4" fill="#6B2737" />

      {/* Dress / Kurti */}
      <path
        d="M42 82 L78 82 L88 136 C74 140, 46 140, 32 136 Z"
        fill={topColor}
      />
      {/* Puja Saree / Dupatta Drape */}
      {outfit === 'puja' && (
        <path
          d="M42 83 C56 96, 68 112, 84 134 L73 137 C58 116, 48 102, 38 92 Z"
          fill={accentColor}
          opacity="0.92"
        />
      )}
      {outfit !== 'puja' && (
        <path d="M50 82 Q60 92 70 82" fill="none" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Neck */}
      <rect x="54" y="70" width="12" height="14" rx="5" fill="#F5CCB0" />

      {/* Arms */}
      {mood === 'upset' ? (
        <>
          <path d="M42 87 C32 97, 40 107, 57 104" fill="none" stroke="#F5CCB0" strokeWidth="7" strokeLinecap="round" />
          <path d="M78 87 C88 97, 80 107, 63 104" fill="none" stroke="#F5CCB0" strokeWidth="7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M42 86 C33 98, 34 114, 39 122" fill="none" stroke="#F5CCB0" strokeWidth="7" strokeLinecap="round" />
          <path
            d={holdingFlower ? 'M78 86 C89 96, 95 94, 98 86' : 'M78 86 C87 98, 86 114, 81 122'}
            fill="none"
            stroke="#F5CCB0"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Optional Flower in Hand */}
      {holdingFlower && (
        <g transform="translate(96, 70)">
          <line x1="2" y1="16" x2="2" y2="2" stroke="#4F772D" strokeWidth="2.5" />
          <circle cx="2" cy="0" r="6" fill={holdingFlower} />
          <circle cx="2" cy="0" r="2.2" fill="#FFD166" />
        </g>
      )}

      {/* Head */}
      <ellipse cx="60" cy="49" rx="23" ry="25" fill="#F7D2B7" />

      {/* Hair Bangs */}
      <path
        d="M35 47 C34 11, 86 11, 85 47 C77 35, 67 34, 60 39 C51 34, 42 36, 35 47 Z"
        fill="#2A1B22"
      />
      {/* Cute Bindi for Puja */}
      {outfit === 'puja' && <circle cx="60" cy="43" r="1.8" fill="#8C1C2E" />}

      {/* Cheeks */}
      <ellipse
        cx="45"
        cy="55"
        rx="4.5"
        ry="2.5"
        fill="#E87A88"
        opacity={mood === 'blushing' || mood === 'shy' ? 0.65 : 0.35}
      />
      <ellipse
        cx="75"
        cy="55"
        rx="4.5"
        ry="2.5"
        fill="#E87A88"
        opacity={mood === 'blushing' || mood === 'shy' ? 0.65 : 0.35}
      />

      {/* Eyes */}
      {mood === 'shy' || mood === 'blushing' ? (
        <>
          <path d="M46 50 Q50 47 54 50" fill="none" stroke="#2A1B22" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M66 50 Q70 47 74 50" fill="none" stroke="#2A1B22" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="50" cy="50" r="3" fill="#2A1B22" />
          <circle cx="70" cy="50" r="3" fill="#2A1B22" />
          <circle cx="51" cy="48.8" r="1" fill="#FFFFFF" />
          <circle cx="71" cy="48.8" r="1" fill="#FFFFFF" />
        </>
      )}

      {/* Eyebrows */}
      {mood === 'upset' ? (
        <>
          <line x1="45" y1="43" x2="54" y2="46" stroke="#2A1B22" strokeWidth="2" strokeLinecap="round" />
          <line x1="75" y1="43" x2="66" y2="46" stroke="#2A1B22" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M46 44 Q50 42 54 44" fill="none" stroke="#2A1B22" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M66 44 Q70 42 74 44" fill="none" stroke="#2A1B22" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {/* Mouth */}
      {mood === 'upset' ? (
        <path d="M55 62 Q60 58 65 62" fill="none" stroke="#7A2E3B" strokeWidth="2" strokeLinecap="round" />
      ) : mood === 'curious' ? (
        <circle cx="60" cy="61" r="2.2" fill="#7A2E3B" />
      ) : (
        <path d="M54 59 Q60 65 66 59" fill="none" stroke="#7A2E3B" strokeWidth="2.1" strokeLinecap="round" />
      )}
    </svg>
  )
}

interface HimProps {
  mood?: HimMood
  outfit?: OutfitTheme
  facing?: 'left' | 'right'
  holdingFlower?: string | null
  className?: string
}

export const HimCharacter: React.FC<HimProps> = ({
  mood = 'happy',
  outfit = 'casual',
  facing = 'right',
  holdingFlower = null,
  className = 'w-24 h-36',
}) => {
  const shirtColor =
    outfit === 'puja'
      ? '#F7E3C3'
      : outfit === 'rainy'
        ? '#4B5568'
        : outfit === 'night'
          ? '#5A2A3B'
          : '#6B2737'

  return (
    <svg
      viewBox="0 0 120 175"
      className={className}
      style={{ transform: facing === 'left' ? 'scaleX(-1)' : undefined }}
      aria-label="Boyfriend"
    >
      {/* Shadow */}
      <ellipse cx="60" cy="166" rx="23" ry="5" fill="rgba(59,31,39,0.16)" />

      {/* Pants */}
      <rect x="45" y="122" width="12" height="38" rx="4" fill="#2D3142" />
      <rect x="63" y="122" width="12" height="38" rx="4" fill="#2D3142" />
      {/* Shoes */}
      <ellipse cx="51" cy="161" rx="8" ry="4.5" fill="#1F1A24" />
      <ellipse cx="69" cy="161" rx="8" ry="4.5" fill="#1F1A24" />

      {/* Shirt / Panjabi */}
      <path
        d={
          outfit === 'puja'
            ? 'M38 78 L82 78 L85 130 L35 130 Z'
            : 'M38 78 L82 78 L83 124 L37 124 Z'
        }
        fill={shirtColor}
        rx="8"
      />
      {outfit === 'puja' && (
        <line x1="60" y1="80" x2="60" y2="108" stroke="#D99B52" strokeWidth="2.5" strokeLinecap="round" />
      )}

      {/* Neck */}
      <rect x="53" y="66" width="14" height="14" rx="5" fill="#EAC0A2" />

      {/* Arms */}
      <path d="M39 83 C30 96, 31 112, 36 121" fill="none" stroke="#EAC0A2" strokeWidth="7.5" strokeLinecap="round" />
      <path
        d={holdingFlower ? 'M81 83 C91 93, 97 92, 100 84' : 'M81 83 C90 96, 89 112, 84 121'}
        fill="none"
        stroke="#EAC0A2"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {holdingFlower && (
        <g transform="translate(99, 68)">
          <line x1="2" y1="16" x2="2" y2="2" stroke="#4F772D" strokeWidth="2.5" />
          <circle cx="2" cy="0" r="6" fill={holdingFlower} />
          <circle cx="2" cy="0" r="2.2" fill="#FFD166" />
        </g>
      )}

      {/* Head */}
      <ellipse cx="60" cy="46" rx="23" ry="25" fill="#EDC4A6" />

      {/* Hair */}
      <path
        d="M35 45 C33 8, 87 8, 85 45 C80 33, 70 28, 60 31 C50 28, 40 33, 35 45 Z"
        fill="#1E171D"
      />
      <path
        d="M42 26 Q56 14 75 23"
        fill="none"
        stroke="#2E242C"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Blush / Sweat drop if nervous */}
      {(mood === 'nervous' || mood === 'innocent') && (
        <>
          <ellipse cx="44" cy="53" rx="4.2" ry="2.2" fill="#E87A88" opacity="0.45" />
          <ellipse cx="76" cy="53" rx="4.2" ry="2.2" fill="#E87A88" opacity="0.45" />
        </>
      )}
      {mood === 'nervous' && (
        <path d="M84 36 C87 41, 87 45, 84 46 C81 45, 81 41, 84 36 Z" fill="#8CD2F4" />
      )}

      {/* Eyes */}
      {mood === 'laughing' ? (
        <>
          <path d="M45 48 Q50 43 55 48" fill="none" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M65 48 Q70 43 75 48" fill="none" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : mood === 'sleepy' ? (
        <>
          <line x1="45" y1="48" x2="54" y2="48" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="66" y1="48" x2="75" y2="48" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="50" cy="47" r="3" fill="#1E171D" />
          <circle cx="70" cy="47" r="3" fill="#1E171D" />
          <circle cx="51" cy="45.8" r="1" fill="#FFFFFF" />
          <circle cx="71" cy="45.8" r="1" fill="#FFFFFF" />
        </>
      )}

      {/* Eyebrows */}
      {mood === 'angry' ? (
        <>
          <line x1="44" y1="40" x2="55" y2="44" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="76" y1="40" x2="65" y2="44" stroke="#1E171D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : mood === 'confused' ? (
        <>
          <path d="M45 40 Q50 38 54 41" fill="none" stroke="#1E171D" strokeWidth="2" strokeLinecap="round" />
          <path d="M66 43 Q70 40 75 41" fill="none" stroke="#1E171D" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M45 41 Q50 39 54 41" fill="none" stroke="#1E171D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M66 41 Q70 39 74 41" fill="none" stroke="#1E171D" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {/* Mouth */}
      {mood === 'laughing' || mood === 'hungry' ? (
        <path d="M52 56 Q60 66 68 56 Z" fill="#8C2D3D" />
      ) : mood === 'angry' || mood === 'sad' ? (
        <path d="M54 61 Q60 56 66 61" fill="none" stroke="#6B2737" strokeWidth="2.2" strokeLinecap="round" />
      ) : mood === 'confused' ? (
        <path d="M55 59 Q58 57 61 59 Q64 61 66 59" fill="none" stroke="#6B2737" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M53 57 Q60 63 67 57" fill="none" stroke="#6B2737" strokeWidth="2.2" strokeLinecap="round" />
      )}

      {/* Hungry food bubble or Sleepy Zzz */}
      {mood === 'sleepy' && (
        <text x="82" y="28" fontSize="12" fontWeight="bold" fill="#6B2737">
          Zzz
        </text>
      )}
      {mood === 'confused' && (
        <text x="84" y="26" fontSize="15" fontWeight="bold" fill="#6B2737">
          ?
        </text>
      )}
    </svg>
  )
}
