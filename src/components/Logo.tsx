import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero';
  variant?: 'circle-emblem' | 'circle-icon' | 'horizontal' | 'badge';
  dark?: boolean;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'circle-emblem',
  dark = false,
  showText = true,
}) => {
  // Dimensions for different sizes
  const sizeMap = {
    sm: { box: 'w-8 h-8', iconSize: 32, text: 'text-base', subText: 'text-[9px]' },
    md: { box: 'w-11 h-11', iconSize: 44, text: 'text-xl', subText: 'text-[11px]' },
    lg: { box: 'w-16 h-16', iconSize: 64, text: 'text-2xl', subText: 'text-xs' },
    xl: { box: 'w-24 h-24', iconSize: 96, text: 'text-3xl', subText: 'text-sm' },
    '2xl': { box: 'w-32 h-32', iconSize: 128, text: 'text-4xl', subText: 'text-base' },
    hero: { box: 'w-40 h-40 sm:w-48 sm:h-48', iconSize: 192, text: 'text-4xl sm:text-5xl', subText: 'text-sm sm:text-base' },
  };

  const { box, text, subText } = sizeMap[size] || sizeMap.md;

  // Render pure circular emblem (the exact mountain, golden sun arch, waves, & Sky View branding enclosed in a circle)
  if (variant === 'circle-emblem') {
    return (
      <div
        className={`relative rounded-full overflow-hidden flex items-center justify-center select-none shadow-md transition-transform ${box} ${className}`}
        style={{ aspectRatio: '1/1' }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Ring & Subtle Shadow */}
          <circle cx="100" cy="100" r="98" fill={dark ? '#0c131f' : '#ffffff'} stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx="100" cy="100" r="92" fill="none" stroke="#0f243e" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="3 3" />

          {/* Golden Sun Arc / Halo */}
          <path
            d="M 52 82 A 52 52 0 1 1 148 82"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="7.5"
            strokeLinecap="round"
          />

          {/* Navy Mountain Peaks */}
          {/* Background Ridge / Right Peak */}
          <path
            d="M 108 55 L 126 40 L 152 76 Z"
            fill="#1e3a5f"
          />
          {/* Main Central Mountain Peak */}
          <polygon
            points="100,24 64,74 136,74"
            fill="#0a2540"
          />
          {/* Highlight ridge on central mountain */}
          <polygon
            points="100,24 100,74 136,74"
            fill="#153658"
          />

          {/* Left Sub-Peak */}
          <polygon
            points="76,46 56,74 94,74"
            fill="#0a2540"
          />
          <polygon
            points="76,46 76,74 94,74"
            fill="#153658"
          />

          {/* Upper Golden Swoosh Wave */}
          <path
            d="M 50 82 Q 78 72 100 83 Q 124 94 150 83 Q 126 102 98 89 Q 74 78 50 82 Z"
            fill="#f59e0b"
          />

          {/* Lower Deep Navy Swoosh Wave */}
          <path
            d="M 42 88 Q 72 80 100 95 Q 128 110 158 92 Q 132 118 98 103 Q 68 88 42 88 Z"
            fill="#0a2540"
          />

          {/* SKY VIEW Typography inside circle */}
          <text
            x="100"
            y="136"
            textAnchor="middle"
            fill={dark ? '#ffffff' : '#0a2540'}
            fontFamily="'Cinzel', 'Playfair Display', serif, system-ui"
            fontWeight="900"
            fontSize="21"
            letterSpacing="3.5"
          >
            SKY VIEW
          </text>

          {/* Divider lines & RESORT */}
          <line x1="38" y1="154" x2="68" y2="154" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="100"
            y="159"
            textAnchor="middle"
            fill={dark ? '#cbd5e1' : '#0a2540'}
            fontFamily="'Cinzel', 'Playfair Display', serif, system-ui"
            fontWeight="700"
            fontSize="12.5"
            letterSpacing="5.5"
          >
            RESORT
          </text>
          <line x1="132" y1="154" x2="162" y2="154" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />

          {/* Bottom circular accent star / dot */}
          <circle cx="100" cy="176" r="2.5" fill="#f59e0b" />
        </svg>
      </div>
    );
  }

  // Circular Icon Only (no inner text, great for compact buttons/navbars)
  if (variant === 'circle-icon') {
    return (
      <div
        className={`relative rounded-full overflow-hidden flex items-center justify-center select-none shadow-md transition-transform ${box} ${className}`}
        style={{ aspectRatio: '1/1' }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="48" fill={dark ? '#0c131f' : '#ffffff'} stroke="#f59e0b" strokeWidth="3" />
          
          {/* Golden Sun Arc */}
          <path
            d="M 22 45 A 28 28 0 1 1 78 45"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Mountain Peaks */}
          <polygon points="50,15 30,48 70,48" fill="#0a2540" />
          <polygon points="50,15 50,48 70,48" fill="#1e3a5f" />
          <polygon points="36,28 24,48 48,48" fill="#0a2540" />

          {/* Golden & Navy Waves */}
          <path
            d="M 20 48 Q 36 41 50 50 Q 64 58 80 50 Q 66 61 50 54 Q 34 47 20 48 Z"
            fill="#f59e0b"
          />
          <path
            d="M 16 53 Q 34 47 50 58 Q 66 68 84 56 Q 68 73 50 63 Q 32 53 16 53 Z"
            fill="#0a2540"
          />

          <circle cx="50" cy="78" r="2.5" fill="#f59e0b" />
        </svg>
      </div>
    );
  }

  // Horizontal Brand layout (Circular emblem + Elegant typography beside it)
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <div
        className={`relative rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-md ${box}`}
        style={{ aspectRatio: '1/1' }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="98" fill={dark ? '#0c131f' : '#ffffff'} stroke="#f59e0b" strokeWidth="3.5" />
          <path
            d="M 52 82 A 52 52 0 1 1 148 82"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path d="M 108 55 L 126 40 L 152 76 Z" fill="#1e3a5f" />
          <polygon points="100,24 64,74 136,74" fill="#0a2540" />
          <polygon points="100,24 100,74 136,74" fill="#153658" />
          <polygon points="76,46 56,74 94,74" fill="#0a2540" />
          <polygon points="76,46 76,74 94,74" fill="#153658" />
          <path
            d="M 50 82 Q 78 72 100 83 Q 124 94 150 83 Q 126 102 98 89 Q 74 78 50 82 Z"
            fill="#f59e0b"
          />
          <path
            d="M 42 88 Q 72 80 100 95 Q 128 110 158 92 Q 132 118 98 103 Q 68 88 42 88 Z"
            fill="#0a2540"
          />
          <text
            x="100"
            y="136"
            textAnchor="middle"
            fill={dark ? '#ffffff' : '#0a2540'}
            fontFamily="'Cinzel', 'Playfair Display', serif, system-ui"
            fontWeight="900"
            fontSize="21"
            letterSpacing="3.5"
          >
            SKY VIEW
          </text>
          <line x1="38" y1="154" x2="68" y2="154" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="100"
            y="159"
            textAnchor="middle"
            fill={dark ? '#cbd5e1' : '#0a2540'}
            fontFamily="'Cinzel', 'Playfair Display', serif, system-ui"
            fontWeight="700"
            fontSize="12.5"
            letterSpacing="5.5"
          >
            RESORT
          </text>
          <line x1="132" y1="154" x2="162" y2="154" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span
            className={`font-serif-luxury font-black tracking-wider leading-tight ${text} ${
              dark ? 'text-white' : 'text-stone-900'
            }`}
          >
            SKY VIEW RESORT
          </span>
          <span className={`uppercase font-bold tracking-widest text-amber-500 mt-0.5 ${subText}`}>
            Seven to Seven • Rwanda
          </span>
        </div>
      )}
    </div>
  );
};
