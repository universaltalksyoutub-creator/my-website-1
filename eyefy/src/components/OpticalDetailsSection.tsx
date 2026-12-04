import React from 'react';
import { ArrowRight } from 'lucide-react';

interface OpticalDetailsSectionProps {
  onContinueTest: () => void;
}

const ACUITY_REFERENCE_ROWS = [
  {
    snellen: '6 / 6',
    logmar: '0.00',
    powerRange: '0.00 to -0.25 D',
    clarityProfile: 'Full sharp distance resolution',
    guidance: 'Maintain routine annual eye checkups and UV400 outdoor protection.',
  },
  {
    snellen: '6 / 9',
    logmar: '0.18',
    powerRange: '-0.50 to -0.75 D',
    clarityProfile: 'Mild night or road-sign softening',
    guidance: 'Consider thin anti-reflective lenses for night driving and extended screens.',
  },
  {
    snellen: '6 / 12',
    logmar: '0.30',
    powerRange: '-1.00 to -1.50 D',
    clarityProfile: 'Noticeable distance blur & squinting',
    guidance: 'Full optometrist refraction recommended for daily optical correction.',
  },
  {
    snellen: '6 / 18 – 6 / 24',
    logmar: '0.48 – 0.60',
    powerRange: '-1.75 to -3.00+ D',
    clarityProfile: 'Clear near focus, blurred room details',
    guidance: 'High-index 1.60+ thin aspheric optics preserve edge clarity and lightness.',
  },
];

const LENS_SPECIFICATIONS = [
  {
    title: 'Standard 1.56 CR-39 Optical',
    abbe: 'Abbe 58',
    bestFor: '0.00 D to ±1.75 D',
    detail:
      'High optical clarity with minimal chromatic dispersion, ideal for light everyday prescriptions and blue-comfort filtering.',
  },
  {
    title: 'Thin Aspheric 1.60 High-Index',
    abbe: 'Abbe 42',
    bestFor: '±2.00 D to ±3.75 D',
    detail:
      'Up to 25% slimmer edge profile with flatter curvature, reducing eye magnification or minification distortion.',
  },
  {
    title: 'Ultra-Thin 1.67 High-Index',
    abbe: 'Abbe 32',
    bestFor: '±4.00 D and above',
    detail:
      'Engineered for featherweight balance in higher prescriptions, keeping thicker powers sleek inside narrow rim frames.',
  },
];

const SCREENING_METHODOLOGY = [
  {
    step: '01.',
    title: 'Angular Optotype Calibration',
    body: 'Letter strokes scale proportionally to your viewing distance so every visual acuity row preserves true 5-arcminute angular geometry on modern displays.',
  },
  {
    step: '02.',
    title: 'Duochrome Focal Balance',
    body: 'Red and green chromatic comparison highlights whether focal rays land slightly ahead of or behind the retina, helping refine myopic or hyperopic trends.',
  },
  {
    step: '03.',
    title: 'Astigmatic Clock-Dial Screening',
    body: 'Radial meridian lines test whether certain angles appear darker or sharper than perpendicular lines—an indicator of corneal cylindrical curvature.',
  },
];

export const OpticalDetailsSection: React.FC<OpticalDetailsSectionProps> = ({
  onContinueTest,
}) => {
  return (
    <section
      aria-labelledby="optical-details-heading"
      className="py-12 sm:py-16 lg:py-[72px] bg-[#F7F1E9] border-b border-[#E5DBCF]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DBCF]">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#9F8354] font-medium">
              Clinical &amp; Material Specifications
            </p>
            <h2
              id="optical-details-heading"
              className="mt-2 font-serif text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] text-[#111111] font-normal"
            >
              Refractive Screening Guide &amp; Lens Specifications
            </h2>
            <p className="mt-2.5 text-[14px] text-[#5C544B] leading-relaxed">
              Detailed reference standards explaining how visual acuity rows map to spherical power
              ranges, how screen-based optical checks work, and which lens index suits your vision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onContinueTest}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#111111] hover:bg-[#2A2622] text-[#F7F1E9] text-[11px] tracking-[0.18em] uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start ₹29 Eye Test</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Part 1: How the Optical Checks Measure Clarity */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5DBCF]">
          {SCREENING_METHODOLOGY.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-7 border-r border-b border-[#E5DBCF] bg-[#FAF6F0]"
            >
              <span className="font-serif text-[20px] text-[#9F8354] tabular-nums block mb-2">
                {item.step}
              </span>
              <h3 className="font-serif text-[21px] text-[#111111] font-normal leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5C544B]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Part 2: Visual Acuity & Diopter Reference Table */}
        <div className="bg-[#111111] text-[#F7F1E9] border border-white/15 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="font-serif text-[24px] text-white font-normal">
              Snellen Acuity &amp; Estimated Diopter Reference
            </h3>
            <span className="text-[12px] text-[#D6C2A0]">
              Preliminary screening orientation only — final prescription requires clinical
              refraction
            </span>
          </div>

          <div className="overflow-x-auto border border-white/15 bg-[#0B0B0B]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/15 bg-black text-[11px] tracking-[0.14em] uppercase text-[#D6C2A0]">
                  <th className="py-3.5 px-5 font-medium text-white">Snellen Score</th>
                  <th className="py-3.5 px-5 font-medium">LogMAR</th>
                  <th className="py-3.5 px-5 font-medium">Typical Spherical Offset</th>
                  <th className="py-3.5 px-5 font-medium">Perceived Vision</th>
                  <th className="py-3.5 px-5 font-medium">Practical Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[13px] text-[#F7F1E9]">
                {ACUITY_REFERENCE_ROWS.map((row) => (
                  <tr key={row.snellen} className="hover:bg-[#171717] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-white tabular-nums whitespace-nowrap">
                      {row.snellen}
                    </td>
                    <td className="py-3.5 px-5 text-white/75 tabular-nums whitespace-nowrap">
                      {row.logmar}
                    </td>
                    <td className="py-3.5 px-5 text-[#D6C2A0] font-medium tabular-nums whitespace-nowrap">
                      {row.powerRange}
                    </td>
                    <td className="py-3.5 px-5 text-white/80">{row.clarityProfile}</td>
                    <td className="py-3.5 px-5 text-white/80">{row.guidance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Part 3: Lens Material & Coating Specifications */}
        <div className="space-y-4">
          <h3 className="font-serif text-[24px] text-[#111111] font-normal">
            Lens Index &amp; Optical Coating Guide
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5DBCF]">
            {LENS_SPECIFICATIONS.map((spec) => (
              <div
                key={spec.title}
                className="p-6 sm:p-7 border-r border-b border-[#E5DBCF] bg-[#FAF6F0] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#777067] tabular-nums mb-2">
                    <span className="text-[#9F8354] font-medium">{spec.abbe}</span>
                    <span aria-hidden="true">·</span>
                    <span>{spec.bestFor}</span>
                  </div>
                  <h4 className="font-serif text-[20px] text-[#111111] font-normal leading-snug">
                    {spec.title}
                  </h4>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#5C544B]">{spec.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
