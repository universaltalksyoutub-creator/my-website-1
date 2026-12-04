import React from 'react';
import { FaceShapeId } from '../data/catalog';

interface FaceLineIllustrationProps {
  activeShape?: FaceShapeId;
  className?: string;
}

export const FaceLineIllustration: React.FC<FaceLineIllustrationProps> = ({
  activeShape = 'oval',
  className = '',
}) => {
  // Subtle contour adjustments depending on selected face shape
  const contourPath: Record<FaceShapeId, string> = {
    oval: 'M86 38 C58 38 42 66 44 102 C46 138 62 168 86 174 C110 168 126 138 128 102 C130 66 114 38 86 38 Z',
    square: 'M86 38 C56 38 42 64 43 102 C44 134 50 156 64 166 C74 172 98 172 108 166 C122 156 128 134 129 102 C130 64 116 38 86 38 Z',
    round: 'M86 44 C54 44 40 72 42 106 C44 142 62 164 86 168 C110 164 128 142 130 106 C132 72 118 44 86 44 Z',
    heart: 'M86 38 C52 38 38 66 44 98 C50 130 68 164 86 174 C104 164 122 130 128 98 C134 66 120 38 86 38 Z',
    diamond: 'M86 36 C64 38 48 64 41 96 C38 116 54 148 86 174 C118 148 134 116 131 96 C124 64 108 38 86 36 Z',
  };

  return (
    <svg
      viewBox="0 0 172 200"
      className={`select-none ${className}`}
      fill="none"
      role="img"
      aria-label={`Minimalist editorial portrait contour for ${activeShape} face shape`}
    >
      {/* Subtle hairline studio arch */}
      <path
        d="M24 190 L24 72 C24 34 52 14 86 14 C120 14 148 34 148 72 L148 190"
        stroke="#D6C2A0"
        strokeWidth="0.9"
      />
      {/* Neck & Collar lines */}
      <path
        d="M68 164 L66 190 M104 164 L106 190 M46 190 C58 183 66 182 66 182 M126 190 C114 183 106 182 106 182"
        stroke="#777067"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Face contour */}
      <path
        d={contourPath[activeShape]}
        stroke="#111111"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hair sweep */}
      <path
        d="M44 88 C42 54 60 28 88 28 C116 28 132 54 128 88"
        stroke="#111111"
        strokeWidth="0.95"
        strokeDasharray="2 2"
        opacity="0.45"
      />
      {/* Refined minimalist brows */}
      <path d="M56 84 Q66 79 76 83" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M96 83 Q106 79 116 84" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />
      {/* Minimalist champagne-gold frame overlay */}
      <rect
        x="52"
        y="88"
        width="28"
        height="19"
        rx="7"
        stroke="#B69A68"
        strokeWidth="1.35"
      />
      <rect
        x="92"
        y="88"
        width="28"
        height="19"
        rx="7"
        stroke="#B69A68"
        strokeWidth="1.35"
      />
      <path d="M80 95 Q86 91 92 95" stroke="#B69A68" strokeWidth="1.35" />
      {/* Eyes */}
      <path d="M59 97 Q66 94 73 97" stroke="#111111" strokeWidth="1" strokeLinecap="round" />
      <path d="M99 97 Q106 94 113 97" stroke="#111111" strokeWidth="1" strokeLinecap="round" />
      {/* Nose & Lips */}
      <path d="M86 96 L84 122 Q86 125 90 123" stroke="#111111" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M75 142 Q86 146 97 142" stroke="#111111" strokeWidth="1.05" strokeLinecap="round" />
      <path d="M78 141 Q86 138 94 141" stroke="#777067" strokeWidth="0.85" strokeLinecap="round" />
      {/* Minimalist gold earrings */}
      <circle cx="42" cy="116" r="3" stroke="#B69A68" strokeWidth="1.1" />
      <circle cx="130" cy="116" r="3" stroke="#B69A68" strokeWidth="1.1" />
    </svg>
  );
};
