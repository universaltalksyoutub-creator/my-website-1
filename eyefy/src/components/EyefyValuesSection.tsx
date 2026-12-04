import React from 'react';
import { ArrowRight } from 'lucide-react';
import opticalBgPoster from '../assets/images/optical_bg_refraction_1796202286581.jpg';

interface EyefyValuesSectionProps {
  onContinueTest: () => void;
}

const CORE_VALUES = [
  {
    index: '01.',
    title: 'Clinical Honesty',
    subtitle: 'Clarity before guesswork',
    body: 'Transparent preliminary vision checks with clear refractive ranges and plain-language guidance—built to prepare you thoughtfully for an optometrist consultation.',
  },
  {
    index: '02.',
    title: 'Accessible Precision',
    subtitle: 'Calibrated at home for ₹29',
    body: 'Screen-adapted logarithmic optotypes and astigmatic orientation checks make reliable preliminary vision awareness accessible from any quiet room.',
  },
  {
    index: '03.',
    title: 'Visual Endurance',
    subtitle: 'Engineered for screen-first days',
    body: 'Every lens specification prioritizes inner anti-reflective clarity, full UV400 filtration, and sustained comfort across long hours of reading and digital work.',
  },
  {
    index: '04.',
    title: 'Architectural Craft',
    subtitle: 'Made to endure daily wear',
    body: 'Cured cotton-cellulose acetate, balanced titanium bridges, and timeless geometry selected to complement your facial proportions across years of wear.',
  },
];

const OPTICAL_BENCHMARKS = [
  { metric: '6 / 6', label: 'LogMAR Acuity Reference', detail: 'Calibrated to screen distance' },
  { metric: '0.25 D', label: 'Diopter Step Granularity', detail: 'Standard clinical increment' },
  { metric: '100%', label: 'UVA & UVB Filtration', detail: 'Across every optical tint' },
  { metric: '₹29', label: 'Fixed Screening Fee', detail: 'Verified one-time access' },
];

export const EyefyValuesSection: React.FC<EyefyValuesSectionProps> = ({
  onContinueTest,
}) => {
  return (
    <section
      aria-labelledby="eyefy-values-heading"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 bg-[#0B0B0B] text-[#F7F1E9] border-b border-white/15"
    >
      {/* Full-bleed HD Copyright-Free Optical Background Video */}
      <figure
        aria-hidden="true"
        className="absolute inset-0 m-0 pointer-events-none select-none overflow-hidden"
      >
        <img
          src={opticalBgPoster}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={opticalBgPoster}
          src="/assets/eyefy_optical_showcase_hd.mp4"
          className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/48 to-[#0B0B0B]/82" />
      </figure>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/20">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#D6C2A0] font-medium">
              Our Principles &amp; Optical Standard
            </p>
            <h2
              id="eyefy-values-heading"
              className="mt-2 font-serif text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] text-white font-normal"
            >
              Built on Clarity, Craft &amp; Honest Optical Care
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onContinueTest}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F7F1E9] hover:bg-[#D6C2A0] text-[#111111] text-[11px] tracking-[0.18em] uppercase font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Begin Eye Test</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#111111]" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* 4 Core Value Pillars — Translucent Obsidian Glass Over HD Video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CORE_VALUES.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 sm:p-7 border border-white/20 bg-[#0D0D0C]/55 backdrop-blur-md hover:bg-[#0D0D0C]/72 hover:border-[#D6C2A0]/65 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif text-[21px] text-[#D6C2A0] tabular-nums tracking-[0.04em] inline-block pb-2 mb-3 border-b border-[#D6C2A0]/35">
                  {pillar.index}
                </span>
                <h3 className="font-serif text-[21px] text-white font-normal leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] uppercase text-[#D6C2A0]/90">
                  {pillar.subtitle}
                </p>
                <p className="mt-3.5 text-[13px] leading-relaxed text-white/80">
                  {pillar.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Column Optical Benchmarks Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-7 border-t border-white/20">
          {OPTICAL_BENCHMARKS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-serif text-[26px] sm:text-[30px] text-white tabular-nums leading-none">
                {item.metric}
              </p>
              <p className="text-[12px] font-medium text-[#F7F1E9] pt-1">{item.label}</p>
              <p className="text-[11px] text-white/70">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
