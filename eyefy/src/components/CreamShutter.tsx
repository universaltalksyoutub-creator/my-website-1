import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

type ShutterPhase = 'closed' | 'unlatch' | 'rolling' | 'fading' | 'removed';

export const CreamShutter: React.FC = () => {
  const [phase, setPhase] = useState<ShutterPhase>('closed');

  useEffect(() => {
    if (phase === 'closed' || phase === 'unlatch') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'unlatch') {
      const t = window.setTimeout(() => setPhase('rolling'), 110);
      return () => window.clearTimeout(t);
    }
    if (phase === 'rolling') {
      const t = window.setTimeout(() => setPhase('fading'), 950);
      return () => window.clearTimeout(t);
    }
    if (phase === 'fading') {
      const t = window.setTimeout(() => setPhase('removed'), 260);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  if (phase === 'removed') return null;

  const triggerOpen = () => {
    if (phase === 'closed') {
      setPhase('unlatch');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  };

  const isInteracting = phase !== 'closed';
  const isCurtainRolled = phase === 'rolling' || phase === 'fading';

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Open EYEFY boutique rolling shutter"
      onClick={triggerOpen}
      onKeyDown={handleKeyDown}
      className={`fixed inset-0 z-[100] w-full h-full select-none cursor-pointer focus:outline-none transition-opacity duration-[250ms] ease-out ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      } ${isInteracting ? 'pointer-events-none' : ''}`}
    >
      {/* Fixed Side Guide Channels */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-3 sm:w-5 z-20 bg-gradient-to-r from-[#CFC1AF] via-[#ECE2D4] to-[#C4B49F] border-r border-[#AE9E89] shadow-[inset_-2px_0_5px_rgba(17,17,17,0.14)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-3 sm:w-5 z-20 bg-gradient-to-l from-[#CFC1AF] via-[#ECE2D4] to-[#C4B49F] border-l border-[#AE9E89] shadow-[inset_2px_0_5px_rgba(17,17,17,0.14)]"
      />

      {/* Fixed Top Shutter Cassette / Housing Box */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 z-30 h-5 sm:h-7 bg-gradient-to-b from-[#DFD3C2] via-[#EFE7DC] to-[#CBBBA7] border-b border-[#AA9984] shadow-[0_6px_16px_rgba(17,17,17,0.18)] flex flex-col justify-end"
      >
        <div className="w-full h-1.5 bg-[#2A241E]/35 border-t border-white/25" />
      </div>

      {/* Moving Interlocking Cream Louver Curtain */}
      <div
        className={`relative w-full h-full flex flex-col justify-between px-3 sm:px-5 pt-5 sm:pt-7 will-change-transform bg-[#F7F1E9] bg-[repeating-linear-gradient(180deg,#FDFBF7_0px,#FDFBF7_2px,#F7F1E9_5px,#EFE6D9_28px,#DDD0BE_31px,#B9A893_32px,#EFE7DC_33px)] shadow-[0_28px_65px_rgba(17,17,17,0.34)] ${
          phase === 'unlatch'
            ? 'translate-y-[4px] transition-transform duration-100 ease-out'
            : isCurtainRolled
            ? '-translate-y-full transition-transform duration-[950ms] ease-[cubic-bezier(0.76,0,0.24,1)]'
            : 'translate-y-0 transition-transform duration-300'
        }`}
      >
        {/* Subtle top slat shadow beneath cassette */}
        <div
          aria-hidden="true"
          className="w-full h-4 bg-gradient-to-b from-[#111111]/12 to-transparent pointer-events-none"
        />

        {/* Mounted Brushed-Cream Center Nameplate */}
        <div
          className={`mx-auto my-auto w-full max-w-[360px] sm:max-w-[420px] bg-[#FAF6F0]/95 border border-[#D4C7B4] px-7 py-9 sm:px-10 sm:py-11 flex flex-col items-center text-center shadow-[0_12px_32px_rgba(17,17,17,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-out ${
            isCurtainRolled ? 'opacity-90' : 'opacity-100'
          }`}
        >
          {/* Corner brass mounting pins */}
          <div className="w-full flex justify-between -mt-4 mb-3 opacity-70" aria-hidden="true">
            <span className="w-1.5 h-1.5 bg-[#B69A68] border border-[#8E744A]" />
            <span className="w-1.5 h-1.5 bg-[#B69A68] border border-[#8E744A]" />
          </div>

          <img
            src="/assets/aistudio/Bold_Geometric_Eye_Emblem_592a0176.webp"
            alt="EYEFY Emblem"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain mb-3.5 opacity-90"
          />
          <span className="font-serif text-[30px] sm:text-[40px] tracking-[0.34em] uppercase text-[#111111] pl-[0.34em] leading-none">
            EYEFY
          </span>
          <div className="w-16 h-[1px] bg-[#B69A68] my-4" />
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#6D655C]">
            See Beyond the Blur
          </p>

          <div className="mt-8 inline-flex flex-col items-center gap-2">
            <ChevronUp className="w-4 h-4 text-[#9F8354] animate-bounce" strokeWidth={1.7} />
            <span className="text-[10px] tracking-[0.26em] uppercase border border-[#CBBBA5] bg-[#F7F1E9] px-5 py-2.5 text-[#111111] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              Click Anywhere to Open Shutter
            </span>
          </div>

          <div className="w-full flex justify-between mt-5 -mb-4 opacity-70" aria-hidden="true">
            <span className="w-1.5 h-1.5 bg-[#B69A68] border border-[#8E744A]" />
            <span className="w-1.5 h-1.5 bg-[#B69A68] border border-[#8E744A]" />
          </div>
        </div>

        {/* Weighted Bottom T-Bar Rail & Brass Pull Handle */}
        <div className="w-full bg-gradient-to-b from-[#EDE3D5] via-[#E1D4C2] to-[#C8B7A2] border-t border-white/75 border-b-2 border-[#A7947D] py-3.5 px-6 flex items-center justify-center gap-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
          <span className="hidden sm:block w-12 h-[1px] bg-[#9E8B74]" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="relative w-32 sm:w-40 h-3 bg-gradient-to-b from-[#E0CAA4] via-[#B69A68] to-[#876C40] border border-[#7A6035] shadow-[0_3px_6px_rgba(17,17,17,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-between px-2"
          >
            <span className="w-1 h-1 bg-[#4B3B21]" />
            <span className="w-4 h-[2px] bg-[#5E4A29]/60" />
            <span className="w-1 h-1 bg-[#4B3B21]" />
          </div>
          <span className="hidden sm:block w-12 h-[1px] bg-[#9E8B74]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
