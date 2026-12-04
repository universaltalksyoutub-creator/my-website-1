import React, { useId, useState } from 'react';
import { Colorway, FrameSilhouette } from '../data/catalog';

interface EyewearStudioRenderProps {
  silhouette: FrameSilhouette;
  colorway: Colorway;
  className?: string;
}

export const EyewearStudioRender: React.FC<EyewearStudioRenderProps> = ({
  silhouette,
  colorway,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const tortoisePatternId = `tortoise-${uid}`;
  const lensGradId = `lens-${uid}`;
  const sheenGradId = `sheen-${uid}`;
  const metalGradId = `metal-${uid}`;

  const frameFill = colorway.isTortoise ? `url(#${tortoisePatternId})` : colorway.frameColor;
  const metalColor = colorway.metalColor || '#C4A76E';
  const secondary = colorway.frameSecondary || '#B57335';

  // Precision symmetric frame path geometry on a 320x150 studio canvas
  const renderFrameGeometry = () => {
    switch (silhouette) {
      case 'square-architect':
        return (
          <g>
            {/* Inner temples visible softly behind lenses */}
            <path
              d="M36 52 L54 78 C58 84 62 84 66 78 L66 56"
              fill="none"
              stroke={colorway.frameColor}
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.28"
            />
            <path
              d="M284 52 L266 78 C262 84 258 84 254 78 L254 56"
              fill="none"
              stroke={colorway.frameColor}
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.28"
            />
            {/* Sculpted outer frame */}
            <path
              d="M26 42 C26 36 33 33 44 33 L122 33 C136 33 144 39 148 47 L172 47 C176 39 184 33 198 33 L276 33 C287 33 294 36 294 42 L294 56 C294 59 291 61 288 62 L281 94 C278 107 268 114 250 114 L204 114 C187 114 176 105 173 89 L169 65 C168 60 165 58 160 58 C155 58 152 60 151 65 L147 89 C144 105 133 114 116 114 L70 114 C52 114 42 107 39 94 L32 62 C29 61 26 59 26 56 Z"
              fill={frameFill}
            />
            {/* Left & Right Lenses */}
            <path
              d="M44 43 L121 43 C132 43 139 49 139 60 L137 86 C135 98 127 104 114 104 L71 104 C57 104 49 98 47 86 L43 58 C42 49 41 43 44 43 Z"
              fill={`url(#${lensGradId})`}
            />
            <path
              d="M276 43 L199 43 C188 43 181 49 181 60 L183 86 C185 98 193 104 206 104 L249 104 C263 104 271 98 273 86 L277 58 C278 49 279 43 276 43 Z"
              fill={`url(#${lensGradId})`}
            />
            {/* Specular Lens Sheen */}
            <path
              d="M52 46 L76 46 L56 96 L46 86 Z"
              fill={`url(#${sheenGradId})`}
            />
            <path
              d="M190 46 L214 46 L194 96 L184 86 Z"
              fill={`url(#${sheenGradId})`}
            />
            {/* Top Bevel Highlight */}
            <path
              d="M34 35.5 L125 35.5 M195 35.5 L286 35.5"
              stroke="#FFFFFF"
              strokeWidth="0.9"
              opacity="0.22"
              strokeLinecap="round"
            />
            {/* Champagne Gold Temple Pins */}
            <rect x="33" y="45" width="3" height="8" rx="1.2" fill={`url(#${metalGradId})`} />
            <rect x="284" y="45" width="3" height="8" rx="1.2" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'round-panto':
        return (
          <g>
            {/* Subtle temples behind lenses */}
            <path
              d="M42 54 L60 88 C63 94 69 94 72 86"
              fill="none"
              stroke={colorway.frameColor}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.25"
            />
            <path
              d="M278 54 L260 88 C257 94 251 94 248 86"
              fill="none"
              stroke={colorway.frameColor}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.25"
            />
            {/* Champagne Metal Nose Bridge */}
            <path
              d="M142 52 C148 44 172 44 178 52"
              fill="none"
              stroke={`url(#${metalGradId})`}
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Nose pads */}
            <ellipse cx="145" cy="70" rx="2.5" ry="6" fill={metalColor} opacity="0.7" />
            <ellipse cx="175" cy="70" rx="2.5" ry="6" fill={metalColor} opacity="0.7" />
            {/* Left Panto Rim */}
            <path
              d="M26 48 L43 44 C54 33 78 30 100 32 C125 34 142 46 144 65 C146 92 128 117 94 117 C60 117 40 96 38 66 L26 60 Z"
              fill={frameFill}
            />
            {/* Right Panto Rim */}
            <path
              d="M294 48 L277 44 C266 33 242 30 220 32 C195 34 178 46 176 65 C174 92 192 117 226 117 C260 117 280 96 282 66 L294 60 Z"
              fill={frameFill}
            />
            {/* Left & Right Lenses */}
            <path
              d="M47 64 C47 45 66 39 94 39 C121 39 136 49 136 67 C136 91 120 109 94 109 C66 109 47 90 47 64 Z"
              fill={`url(#${lensGradId})`}
            />
            <path
              d="M273 64 C273 45 254 39 226 39 C199 39 184 49 184 67 C184 91 200 109 226 109 C254 109 273 90 273 64 Z"
              fill={`url(#${lensGradId})`}
            />
            {/* Specular Sheen */}
            <path d="M58 46 L78 42 L60 94 L50 82 Z" fill={`url(#${sheenGradId})`} />
            <path d="M195 46 L215 42 L197 94 L187 82 Z" fill={`url(#${sheenGradId})`} />
            {/* Diamond Rivets */}
            <polygon points="34,50 38,52 34,54 30,52" fill={`url(#${metalGradId})`} />
            <polygon points="286,50 290,52 286,54 282,52" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'cat-eye':
        return (
          <g>
            <path
              d="M22 36 C36 32 58 34 86 38 C115 42 138 45 148 52 L172 52 C182 45 205 42 234 38 C262 34 284 32 298 36 L293 52 C288 64 282 88 268 101 C254 114 226 115 204 110 C183 105 174 86 171 67 C169 60 165 58 160 58 C155 58 151 60 149 67 C146 86 137 105 116 110 C94 115 66 114 52 101 C38 88 32 64 27 52 Z"
              fill={frameFill}
            />
            <path
              d="M42 46 C64 43 96 46 122 50 C135 53 141 62 139 76 C137 94 123 103 103 103 C78 103 58 98 48 84 C41 72 38 56 42 46 Z"
              fill={`url(#${lensGradId})`}
            />
            <path
              d="M278 46 C256 43 224 46 198 50 C185 53 179 62 181 76 C183 94 197 103 217 103 C242 103 262 98 272 84 C279 72 282 56 278 46 Z"
              fill={`url(#${lensGradId})`}
            />
            <path d="M51 48 L74 47 L56 90 L46 78 Z" fill={`url(#${sheenGradId})`} />
            <path d="M192 52 L214 49 L198 95 L186 84 Z" fill={`url(#${sheenGradId})`} />
            <path
              d="M30 37 C56 34 88 37 126 42 M194 42 C232 37 264 34 290 37"
              stroke="#FFFFFF"
              strokeWidth="0.9"
              opacity="0.22"
              fill="none"
            />
            <circle cx="33" cy="43" r="2" fill={`url(#${metalGradId})`} />
            <circle cx="287" cy="43" r="2" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'navigator-double':
        return (
          <g>
            {/* Tortoise temple tips peeking softly */}
            <path
              d="M42 55 L58 92 C61 98 67 98 70 90"
              fill="none"
              stroke="#683D1D"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.3"
            />
            <path
              d="M278 55 L262 92 C259 98 253 98 250 90"
              fill="none"
              stroke="#683D1D"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.3"
            />
            {/* Top brow bar */}
            <line
              x1="92"
              y1="33"
              x2="228"
              y2="33"
              stroke={`url(#${metalGradId})`}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Lower nose bridge */}
            <path
              d="M142 52 C149 45 171 45 178 52"
              fill="none"
              stroke={`url(#${metalGradId})`}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Side endpieces */}
            <line x1="26" y1="50" x2="39" y2="50" stroke={`url(#${metalGradId})`} strokeWidth="4" strokeLinecap="round" />
            <line x1="281" y1="50" x2="294" y2="50" stroke={`url(#${metalGradId})`} strokeWidth="4" strokeLinecap="round" />
            {/* Nose pads */}
            <ellipse cx="144" cy="68" rx="2.5" ry="6" fill={metalColor} opacity="0.75" />
            <ellipse cx="176" cy="68" rx="2.5" ry="6" fill={metalColor} opacity="0.75" />
            {/* Left & Right Metal Rims + Lenses */}
            <path
              d="M39 50 C40 37 56 33 92 33 C124 33 142 40 143 56 C144 82 134 114 96 114 C56 114 40 94 39 66 Z"
              fill={`url(#${lensGradId})`}
              stroke={`url(#${metalGradId})`}
              strokeWidth="3.5"
            />
            <path
              d="M281 50 C280 37 264 33 228 33 C196 33 178 40 177 56 C176 82 186 114 224 114 C264 114 280 94 281 66 Z"
              fill={`url(#${lensGradId})`}
              stroke={`url(#${metalGradId})`}
              strokeWidth="3.5"
            />
            <path d="M52 40 L74 37 L56 96 L45 80 Z" fill={`url(#${sheenGradId})`} />
            <path d="M192 40 L214 37 L196 96 L185 80 Z" fill={`url(#${sheenGradId})`} />
          </g>
        );

      case 'browline-classic':
        return (
          <g>
            {/* Lower gold rim wires */}
            <path
              d="M42 61 L44 86 C47 104 62 114 91 114 C122 114 139 102 141 80 L142 58"
              fill={`url(#${lensGradId})`}
              stroke={`url(#${metalGradId})`}
              strokeWidth="2.8"
            />
            <path
              d="M278 61 L276 86 C273 104 258 114 229 114 C198 114 181 102 179 80 L178 58"
              fill={`url(#${lensGradId})`}
              stroke={`url(#${metalGradId})`}
              strokeWidth="2.8"
            />
            {/* Gold nose bridge */}
            <path
              d="M140 53 C148 45 172 45 180 53"
              fill="none"
              stroke={`url(#${metalGradId})`}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Sculpted acetate upper brows */}
            <path
              d="M26 45 C29 36 46 33 88 33 C122 33 141 39 144 51 L139 58 C122 50 100 48 64 50 C48 51 41 56 38 62 L27 56 Z"
              fill={frameFill}
            />
            <path
              d="M294 45 C291 36 274 33 232 33 C198 33 179 39 176 51 L181 58 C198 50 220 48 256 50 C272 51 279 56 282 62 L293 56 Z"
              fill={frameFill}
            />
            <path d="M52 50 L72 50 L56 96 L48 82 Z" fill={`url(#${sheenGradId})`} />
            <path d="M192 50 L212 50 L196 96 L186 84 Z" fill={`url(#${sheenGradId})`} />
            <rect x="31" y="45" width="5" height="2.4" rx="1" fill={`url(#${metalGradId})`} />
            <rect x="284" y="45" width="5" height="2.4" rx="1" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'geometric-hex':
        return (
          <g>
            {/* Outer faceted frame */}
            <path
              d="M26 47 L42 40 L68 32 L118 32 L144 45 L176 45 L202 32 L252 32 L278 40 L294 47 L292 58 L281 62 L272 98 L244 114 L198 114 L175 94 L170 63 C168 58 164 56 160 56 C156 56 152 58 150 63 L145 94 L122 114 L76 114 L48 98 L39 62 L28 58 Z"
              fill={frameFill}
            />
            {/* Hexagonal Lenses */}
            <path
              d="M47 58 L54 44 L74 39 L114 39 L136 50 L138 78 L120 105 L78 105 L54 91 Z"
              fill={`url(#${lensGradId})`}
            />
            <path
              d="M273 58 L266 44 L246 39 L206 39 L184 50 L182 78 L200 105 L242 105 L266 91 Z"
              fill={`url(#${lensGradId})`}
            />
            <path d="M56 46 L76 42 L60 94 L50 80 Z" fill={`url(#${sheenGradId})`} />
            <path d="M192 48 L212 42 L196 96 L186 82 Z" fill={`url(#${sheenGradId})`} />
            <circle cx="34" cy="51" r="2" fill={`url(#${metalGradId})`} />
            <circle cx="286" cy="51" r="2" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'soft-butterfly':
        return (
          <g>
            <path
              d="M24 41 C38 33 64 31 98 33 C124 35 140 42 147 50 L173 50 C180 42 196 35 222 33 C256 31 282 33 296 41 L294 56 L283 62 C280 94 260 115 224 115 C192 115 176 96 172 70 C170 61 165 58 160 58 C155 58 150 61 148 70 C144 96 128 115 96 115 C60 115 40 94 37 62 L26 56 Z"
              fill={frameFill}
            />
            <path
              d="M44 51 C48 41 68 39 98 40 C122 41 138 48 139 66 C140 90 123 106 96 106 C65 106 46 89 44 64 Z"
              fill={`url(#${lensGradId})`}
            />
            <path
              d="M276 51 C272 41 252 39 222 40 C198 41 182 48 181 66 C180 90 197 106 224 106 C255 106 274 89 276 64 Z"
              fill={`url(#${lensGradId})`}
            />
            <path d="M54 44 L76 42 L58 94 L48 80 Z" fill={`url(#${sheenGradId})`} />
            <path d="M192 44 L214 42 L196 94 L186 80 Z" fill={`url(#${sheenGradId})`} />
            <rect x="31" y="45" width="4" height="6" rx="1" fill={`url(#${metalGradId})`} />
            <rect x="285" y="45" width="4" height="6" rx="1" fill={`url(#${metalGradId})`} />
          </g>
        );

      case 'oval-minimal':
      default:
        return (
          <g>
            <path
              d="M26 52 L39 48 C48 39 70 36 94 36 C120 36 139 44 146 54 L174 54 C181 44 200 36 226 36 C250 36 272 39 281 48 L294 52 L292 64 L281 67 C278 90 256 104 226 104 C194 104 176 89 172 70 C169 62 165 60 160 60 C155 60 151 62 148 70 C144 89 126 104 94 104 C64 104 42 90 39 67 L28 64 Z"
              fill={frameFill}
            />
            <ellipse cx="94" cy="70" rx="46" ry="26" fill={`url(#${lensGradId})`} />
            <ellipse cx="226" cy="70" rx="46" ry="26" fill={`url(#${lensGradId})`} />
            <path d="M58 48 L78 46 L62 90 L52 80 Z" fill={`url(#${sheenGradId})`} />
            <path d="M190 48 L210 46 L194 90 L184 80 Z" fill={`url(#${sheenGradId})`} />
            <circle cx="34" cy="56" r="1.8" fill={`url(#${metalGradId})`} />
            <circle cx="286" cy="56" r="1.8" fill={`url(#${metalGradId})`} />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 320 150"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`${colorway.name} eyewear frame illustration`}
    >
      <defs>
        {/* Warm natural tortoise shell pattern */}
        <pattern
          id={tortoisePatternId}
          patternUnits="userSpaceOnUse"
          width="36"
          height="36"
          patternTransform="rotate(25)"
        >
          <rect width="36" height="36" fill={colorway.frameColor} />
          <ellipse cx="9" cy="10" rx="8" ry="5" fill={secondary} opacity="0.72" />
          <ellipse cx="26" cy="24" rx="9" ry="6" fill={secondary} opacity="0.65" />
          <circle cx="25" cy="8" r="4" fill="#2A160B" opacity="0.55" />
          <circle cx="11" cy="28" r="4.5" fill="#2A160B" opacity="0.5" />
        </pattern>

        {/* Optical / sun lens depth gradient */}
        <linearGradient id={lensGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colorway.lensColor} stopOpacity={colorway.lensOpacity} />
          <stop
            offset="100%"
            stopColor={colorway.lensColor}
            stopOpacity={Math.max(0.14, colorway.lensOpacity - 0.14)}
          />
        </linearGradient>

        {/* Specular studio reflection */}
        <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Brushed champagne metal gradient */}
        <linearGradient id={metalGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFCA9E" />
          <stop offset="50%" stopColor={metalColor} />
          <stop offset="100%" stopColor="#947A4B" />
        </linearGradient>

        {/* Ground contact shadow */}
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4A3F32" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#4A3F32" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#4A3F32" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded studio shadow */}
      <ellipse cx="160" cy="126" rx="118" ry="8" fill={`url(#shadow-${uid})`} />

      {renderFrameGeometry()}
    </svg>
  );
};

interface ProductVisualProps {
  name: string;
  silhouette: FrameSilhouette;
  colorway: Colorway;
  primaryPhoto?: string;
  usePhoto?: boolean;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  silhouette,
  colorway,
  primaryPhoto,
  usePhoto = true,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (primaryPhoto && usePhoto && !imgFailed) {
    return (
      <img
        src={primaryPhoto}
        alt={`${name} in ${colorway.name} luxury eyewear`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center p-4 sm:p-5 bg-[#F5EEE5] transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
    >
      <EyewearStudioRender silhouette={silhouette} colorway={colorway} />
    </div>
  );
};
