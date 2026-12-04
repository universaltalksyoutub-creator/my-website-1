import React from 'react';
import { Sun, Sparkles, Eye, ShieldCheck, Droplets, Infinity as InfinityIcon } from 'lucide-react';

const LENS_FEATURES = [
  {
    icon: Sun,
    title: '100% UV PROTECTION',
    desc: 'Full UVA & UVB filtration across every sunlit tint.',
  },
  {
    icon: Sparkles,
    title: 'ANTI-REFLECTIVE COATING',
    desc: 'Inner lens treatment eliminates distracting back-glare.',
  },
  {
    icon: Eye,
    title: 'ENHANCED OPTICAL CLARITY',
    desc: 'Distortion-free CR-39 and mineral optics.',
  },
  {
    icon: ShieldCheck,
    title: 'SCRATCH RESISTANT',
    desc: 'Hardened multi-layer surface resists daily abrasion.',
  },
  {
    icon: Droplets,
    title: 'WATER & SMUDGE RESISTANT',
    desc: 'Oleophobic seal repels moisture and fingerprints.',
  },
  {
    icon: InfinityIcon,
    title: 'LIFETIME FRAME CARE',
    desc: 'Complimentary atelier tuning and ultrasonic polish.',
  },
];

export const LensTechnologySection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-[#F7F1E9] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-center gap-5 sm:gap-8 mb-10 sm:mb-12">
          <span className="h-[1px] flex-1 max-w-[140px] bg-[#E5DBCF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] sm:text-[26px] lg:text-[28px] tracking-[0.12em] uppercase text-[#111111] text-center font-normal">
            ENGINEERED FOR EXCEPTIONAL VISION
          </h2>
          <span className="h-[1px] flex-1 max-w-[140px] bg-[#E5DBCF]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-[#E5DBCF]">
          {LENS_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-5 sm:p-6 border-r border-b border-[#E5DBCF] flex flex-col items-center text-center bg-[#F7F1E9]"
              >
                <div className="w-10 h-10 flex items-center justify-center text-[#111111] mb-3.5">
                  <Icon className="w-6 h-6 text-[#111111]" strokeWidth={1.15} />
                </div>
                <h3 className="font-sans text-[10px] tracking-[0.16em] uppercase text-[#111111] font-medium leading-snug">
                  {feat.title}
                </h3>
                <p className="mt-2 text-[11px] leading-relaxed text-[#777067]">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
