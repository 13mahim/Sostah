import React, { useState } from 'react';
import type { ProductVisualSpec, VisualArtworkKind } from '../types/marketplace';

interface ProductVisualProps {
  visual: ProductVisualSpec;
  alt: string;
  className?: string;
  showSecondaryOnHover?: boolean;
  forceArtwork?: boolean;
}

export const StudioVectorArtwork: React.FC<{
  kind: VisualArtworkKind;
  accentTone?: string;
  className?: string;
}> = ({ kind, accentTone = '#171717', className = '' }) => {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-[#EFEFED] overflow-hidden select-none ${className}`}
    >
      {/* Subtle architectural travertine backdrop shadow */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F4F4F1 55%, #E7E6E2 100%)',
        }}
      />
      <div className="absolute bottom-[14%] w-[58%] h-[8%] rounded-full bg-black/8 blur-md" />

      <svg
        viewBox="0 0 240 200"
        className="relative z-10 w-[72%] h-[72%] drop-shadow-[0_12px_20px_rgba(0,0,0,0.08)]"
        fill="none"
        aria-hidden="true"
      >
        {kind === 'coat' && (
          <g>
            <path
              d="M84 34L60 56L46 138L70 144L78 86V170H162V86L170 144L194 138L180 56L156 34C144 44 132 48 120 48C108 48 96 44 84 34Z"
              fill={accentTone}
            />
            <path d="M102 36L120 74L138 36" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />
            <line x1="120" y1="74" x2="120" y2="170" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
            <circle cx="114" cy="102" r="2.5" fill="#E5E5E0" />
            <circle cx="114" cy="126" r="2.5" fill="#E5E5E0" />
          </g>
        )}

        {kind === 'knit' && (
          <g>
            <path
              d="M84 36L52 58L42 132L66 138L74 84V164H166V84L174 138L198 132L188 58L156 36C146 48 134 54 120 54C106 54 94 48 84 36Z"
              fill="#EAE6DC"
              stroke="#C7C0B3"
              strokeWidth="2"
            />
            <path d="M92 38C100 56 140 56 148 38" stroke="#B5AD9E" strokeWidth="4" strokeLinecap="round" />
            <line x1="84" y1="84" x2="84" y2="160" stroke="#D5CFC3" strokeWidth="2" strokeDasharray="3 4" />
            <line x1="120" y1="58" x2="120" y2="160" stroke="#D5CFC3" strokeWidth="2" strokeDasharray="3 4" />
            <line x1="156" y1="84" x2="156" y2="160" stroke="#D5CFC3" strokeWidth="2" strokeDasharray="3 4" />
          </g>
        )}

        {kind === 'bag' && (
          <g>
            <path
              d="M90 66V52C90 36 103 26 120 26C137 26 150 36 150 52V66"
              stroke={accentTone}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="56" y="66" width="128" height="96" rx="8" fill={accentTone} />
            <path d="M56 84L120 116L184 84" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
            <rect x="114" y="108" width="12" height="16" rx="2" fill="#D4AF37" />
          </g>
        )}

        {kind === 'sneaker' && (
          <g>
            <path
              d="M42 126C42 114 54 102 74 96L104 68C112 76 124 82 140 82L152 74L188 106C198 114 202 124 200 134H42V126Z"
              fill="#FFFFFF"
              stroke="#D6D3D1"
              strokeWidth="2"
            />
            <rect x="40" y="132" width="162" height="16" rx="6" fill="#E7E5E4" stroke="#D6D3D1" strokeWidth="1.5" />
            <path d="M112 78L136 96" stroke={accentTone} strokeWidth="3" strokeLinecap="round" />
            <path d="M122 74L144 90" stroke={accentTone} strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {kind === 'headphones' && (
          <g>
            <path
              d="M58 106V92C58 58 86 32 120 32C154 32 182 58 182 92V106"
              stroke="#3F3F46"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <rect x="44" y="96" width="28" height="58" rx="14" fill="#D4D4D8" stroke="#A1A1AA" strokeWidth="2" />
            <rect x="168" y="96" width="28" height="58" rx="14" fill="#D4D4D8" stroke="#A1A1AA" strokeWidth="2" />
            <rect x="64" y="102" width="10" height="46" rx="5" fill="#27272A" />
            <rect x="166" y="102" width="10" height="46" rx="5" fill="#27272A" />
          </g>
        )}

        {kind === 'speaker' && (
          <g>
            <rect x="74" y="42" width="92" height="122" rx="18" fill="#3F3F46" />
            <ellipse cx="120" cy="48" rx="46" ry="10" fill="#52525B" />
            <rect x="74" y="84" width="92" height="62" fill="#27272A" fillOpacity="0.65" />
            <circle cx="120" cy="48" r="3" fill="#E4E4E7" />
          </g>
        )}

        {kind === 'keyboard' && (
          <g>
            <rect x="34" y="64" width="172" height="74" rx="8" fill="#27272A" />
            <rect x="42" y="72" width="156" height="58" rx="4" fill="#18181B" />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={48 + col * 18}
                  y={78 + row * 16}
                  width="14"
                  height="12"
                  rx="2"
                  fill={row === 2 && col === 0 ? '#D9411E' : '#E4E4E7'}
                />
              ))
            )}
            <rect x="76" y="110" width="88" height="12" rx="2" fill="#D4D4D8" />
          </g>
        )}

        {kind === 'watch' && (
          <g>
            <rect x="102" y="24" width="36" height="152" rx="4" fill="#A1A1AA" />
            <circle cx="120" cy="100" r="42" fill="#D4D4D8" stroke="#71717A" strokeWidth="3" />
            <circle cx="120" cy="100" r="34" fill="#FAFAFA" />
            <line x1="120" y1="100" x2="120" y2="76" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="120" y1="100" x2="138" y2="108" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
            <circle cx="120" cy="100" r="3" fill="#0A5C3B" />
          </g>
        )}

        {(kind === 'lamp' || kind === 'vase') && (
          <g>
            <path d="M84 44H156L172 96H68L84 44Z" fill="#EFE8DA" stroke="#D6CFC0" strokeWidth="2" />
            <path
              d="M98 96C84 114 82 146 96 164H144C158 146 156 114 142 96H98Z"
              fill="#D6CFC0"
            />
          </g>
        )}

        {kind === 'kettle' && (
          <g>
            <path d="M82 64L70 156H158L146 64H82Z" fill="#171717" />
            <path d="M74 134C54 128 52 92 44 74" stroke="#171717" strokeWidth="7" strokeLinecap="round" />
            <path d="M150 78H176V128" stroke="#78350F" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="92" y="54" width="44" height="10" rx="3" fill="#27272A" />
          </g>
        )}

        {(kind === 'serum' || kind === 'fragrance') && (
          <g>
            <rect x="108" y="34" width="24" height="24" rx="4" fill="#171717" />
            <rect x="102" y="54" width="36" height="14" rx="2" fill="#27272A" />
            <rect x="82" y="68" width="76" height="96" rx="12" fill={accentTone} fillOpacity="0.88" />
            <rect x="94" y="96" width="52" height="42" rx="2" fill="#F7F7F5" />
            <line x1="104" y1="112" x2="136" y2="112" stroke="#171717" strokeWidth="2" />
            <line x1="108" y1="122" x2="132" y2="122" stroke="#78716C" strokeWidth="1.5" />
          </g>
        )}

        {kind === 'sunglasses' && (
          <g>
            <rect x="44" y="76" width="64" height="48" rx="16" fill="#292524" stroke="#451A03" strokeWidth="5" />
            <rect x="132" y="76" width="64" height="48" rx="16" fill="#292524" stroke="#451A03" strokeWidth="5" />
            <path d="M108 92C114 86 126 86 132 92" stroke="#451A03" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {kind === 'kids-set' && (
          <g>
            <path
              d="M84 34L62 50L50 86L70 92L78 68V116H162V68L170 92L190 86L178 50L156 34C146 42 134 46 120 46C106 46 94 42 84 34Z"
              fill={accentTone}
            />
            <path d="M84 122H156L164 168H128L120 144L112 168H76L84 122Z" fill="#E5DFD5" stroke="#C7C0B3" strokeWidth="2" />
          </g>
        )}

        {kind === 'desk-tray' && (
          <g>
            <rect x="46" y="72" width="148" height="68" rx="8" fill="#D6C6B2" stroke="#A8957E" strokeWidth="3" />
            <rect x="58" y="84" width="124" height="44" rx="4" fill="#E7DCD0" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  visual,
  alt,
  className = '',
  showSecondaryOnHover = false,
  forceArtwork = false,
}) => {
  const [primaryError, setPrimaryError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);

  const hasPrimaryPhoto = Boolean(visual.primaryImage) && !primaryError && !forceArtwork;

  if (!hasPrimaryPhoto) {
    return (
      <StudioVectorArtwork
        kind={visual.artworkKind}
        accentTone={visual.accentTone}
        className={className}
      />
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#EFEFED] ${className}`}>
      <img
        src={visual.primaryImage}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setPrimaryError(true)}
        className={`w-full h-full object-cover transition-all duration-500 ease-out ${
          showSecondaryOnHover
            ? 'group-hover:scale-[1.03] group-hover:opacity-0'
            : 'group-hover:scale-[1.03]'
        }`}
      />
      {showSecondaryOnHover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none">
          {visual.secondaryImage && !secondaryError ? (
            <img
              src={visual.secondaryImage}
              alt={`${alt} alternate angle`}
              referrerPolicy="no-referrer"
              onError={() => setSecondaryError(true)}
              className="w-full h-full object-cover scale-[1.02]"
            />
          ) : (
            <StudioVectorArtwork
              kind={visual.artworkKind}
              accentTone={visual.accentTone}
            />
          )}
        </div>
      )}
    </div>
  );
};
