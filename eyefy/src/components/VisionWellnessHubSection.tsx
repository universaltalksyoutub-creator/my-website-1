import React, { useEffect, useState } from 'react';
import { Eye, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';

interface VisionWellnessHubSectionProps {
  onContinueTest: () => void;
}

const PRESCRIPTION_PRESETS = [
  { label: 'Mild Myopia', sph: -1.25, cyl: 0, axis: 90 },
  { label: 'Astigmatism', sph: -0.75, cyl: -0.75, axis: 180 },
  { label: 'Reading +1.50', sph: 1.5, cyl: 0, axis: 90 },
  { label: 'Zero Power', sph: 0, cyl: 0, axis: 90 },
];

function formatDiopter(val: number): string {
  if (val === 0) return '0.00 D';
  return `${val > 0 ? '+' : ''}${val.toFixed(2)} D`;
}

function getPrescriptionGuidance(sph: number, cyl: number, axis: number) {
  const absSph = Math.abs(sph);
  const absCyl = Math.abs(cyl);
  const effectivePower = absSph + absCyl;

  let visionType = 'Balanced Distance Focus (Plano)';
  let summary =
    'No distance or near refractive offset indicated. Clear non-prescription blue-comfort or UV400 lenses support daily screen endurance.';

  if (sph < 0 && cyl < 0) {
    visionType = `${absSph >= 3 ? 'Moderate-to-High' : 'Mild'} Myopic Astigmatism`;
    summary = `Indicates nearsightedness (${formatDiopter(sph)}) combined with corneal curvature correction (${formatDiopter(cyl)} at ${axis}°). Distant signage and screens sharpen with cylindrical alignment.`;
  } else if (sph < 0) {
    visionType =
      absSph >= 3
        ? 'Moderate-to-High Myopia (Nearsightedness)'
        : 'Mild Myopia (Nearsightedness)';
    summary = `Near reading remains natural while distant objects soften beyond arm’s reach (${formatDiopter(sph)}).`;
  } else if (sph > 0 && cyl < 0) {
    visionType = 'Hyperopic Astigmatism';
    summary = `Positive focal boost (${formatDiopter(sph)}) paired with cylindrical clarity (${formatDiopter(cyl)} at ${axis}°) reduces reading fatigue and halos.`;
  } else if (sph > 0) {
    visionType = 'Hyperopia / Near Reading Support';
    summary = `Positive magnification (${formatDiopter(sph)}) relaxes eye muscles during close reading, fine print, and prolonged laptop work.`;
  } else if (cyl < 0) {
    visionType = 'Simple Astigmatism';
    summary = `Directional blur correction (${formatDiopter(cyl)} aligned at ${axis}°) sharpens vertical or horizontal edge contrast, especially at night.`;
  }

  let lensIndex = '1.56 Standard CR-39 Optical';
  if (effectivePower >= 4) {
    lensIndex = '1.67 Ultra-Thin High-Index Aspheric';
  } else if (effectivePower >= 2) {
    lensIndex = '1.60 Thin High-Index Optical';
  }

  const coating =
    absCyl >= 0.5 || effectivePower > 0
      ? 'Multi-Layer Anti-Reflective + UV400 & Hydrophobic Seal'
      : 'Anti-Glare Screen Filter + UV400 Protection';

  return { visionType, summary, lensIndex, coating };
}

export const VisionWellnessHubSection: React.FC<VisionWellnessHubSectionProps> = ({
  onContinueTest,
}) => {
  // Interactive Prescription Decoder State
  const [sph, setSph] = useState<number>(-1.25);
  const [cyl, setCyl] = useState<number>(0);
  const [axis, setAxis] = useState<number>(90);

  // Interactive 20-20-20 Eye Relief Timer State
  const [timerMode, setTimerMode] = useState<'focus' | 'break'>('break');
  const [secondsLeft, setSecondsLeft] = useState<number>(20);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const totalDuration = timerMode === 'focus' ? 20 * 60 : 20;

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const switchTimerMode = (mode: 'focus' | 'break') => {
    setTimerRunning(false);
    setTimerMode(mode);
    setSecondsLeft(mode === 'focus' ? 20 * 60 : 20);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(totalDuration);
  };

  const clampStep = (val: number, delta: number, min: number, max: number) =>
    Math.round(Math.min(max, Math.max(min, val + delta)) * 100) / 100;

  const guidance = getPrescriptionGuidance(sph, cyl, axis);
  const minutesDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secondsDisplay = String(secondsLeft % 60).padStart(2, '0');
  const progressPct = Math.round(((totalDuration - secondsLeft) / totalDuration) * 100);

  return (
    <section
      aria-labelledby="vision-hub-heading"
      className="py-12 sm:py-16 lg:py-[72px] bg-[#F0E8DE] border-b border-[#E5DBCF]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#9F8354] font-medium">
            Complimentary Optical Tools
          </p>
          <h2
            id="vision-hub-heading"
            className="mt-2 font-serif text-[28px] sm:text-[34px] leading-[1.15] text-[#111111] font-normal"
          >
            Everyday Tools for Sharper Vision
          </h2>
          <p className="mt-2.5 text-[14px] text-[#5C544B] leading-relaxed">
            Understand your lens numbers in seconds and give your eyes guided 20-20-20 recovery
            breaks between screen sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Panel: Prescription & Lens Index Decoder */}
          <div className="lg:col-span-7 bg-[#111111] text-[#F7F1E9] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/15">
                <div>
                  <h3 className="font-serif text-[22px] text-white font-normal">
                    Prescription &amp; Lens Decoder
                  </h3>
                  <p className="text-[12px] text-white/70 mt-0.5">
                    Adjust SPH, CYL &amp; Axis to preview optical meaning and lens index fit
                  </p>
                </div>

                {/* Preset Segmented Controls */}
                <div className="flex flex-wrap gap-1.5">
                  {PRESCRIPTION_PRESETS.map((preset) => {
                    const isActive =
                      sph === preset.sph && cyl === preset.cyl && axis === preset.axis;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setSph(preset.sph);
                          setCyl(preset.cyl);
                          setAxis(preset.axis);
                        }}
                        className={`px-3 py-1.5 text-[11px] tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#F7F1E9] text-[#111111] border-[#F7F1E9] font-medium'
                            : 'bg-[#0B0B0B] text-white/85 border-white/20 hover:border-[#D6C2A0]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Parameter Steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                {/* SPH */}
                <div className="bg-[#0B0B0B] border border-white/15 p-4">
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#D6C2A0]">
                    Sphere (SPH)
                  </span>
                  <div className="mt-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSph((v) => clampStep(v, -0.25, -8, 6))}
                      aria-label="Decrease Sphere power"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-serif text-[20px] text-white tabular-nums">
                      {formatDiopter(sph)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSph((v) => clampStep(v, 0.25, -8, 6))}
                      aria-label="Increase Sphere power"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* CYL */}
                <div className="bg-[#0B0B0B] border border-white/15 p-4">
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#D6C2A0]">
                    Cylinder (CYL)
                  </span>
                  <div className="mt-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCyl((v) => clampStep(v, -0.25, -4, 0))}
                      aria-label="Decrease Cylinder power"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-serif text-[20px] text-white tabular-nums">
                      {formatDiopter(cyl)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCyl((v) => clampStep(v, 0.25, -4, 0))}
                      aria-label="Increase Cylinder power"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* AXIS */}
                <div className="bg-[#0B0B0B] border border-white/15 p-4">
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#D6C2A0]">
                    Axis (Degrees)
                  </span>
                  <div className="mt-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setAxis((v) => Math.max(0, v - 15))}
                      aria-label="Decrease Axis degrees"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-serif text-[20px] text-white tabular-nums">
                      {cyl === 0 ? '—' : `${axis}°`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAxis((v) => Math.min(180, v + 15))}
                      aria-label="Increase Axis degrees"
                      className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decoded Clinical Insight */}
              <div className="border-t border-white/15 pt-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif text-[20px] text-white">{guidance.visionType}</p>
                  <span className="text-[11px] tracking-[0.12em] uppercase text-[#D6C2A0] font-medium">
                    {guidance.lensIndex}
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-white/75">{guidance.summary}</p>
                <p className="text-[12px] text-white/65">
                  Recommended Finish: <span className="text-white">{guidance.coating}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-end gap-4">
              <button
                type="button"
                onClick={onContinueTest}
                className="text-[11px] tracking-[0.16em] uppercase text-[#D6C2A0] border-b border-[#D6C2A0]/50 hover:text-white hover:border-white pb-1 transition-colors whitespace-nowrap shrink-0"
              >
                Measure Your Power (₹29)
              </button>
            </div>
          </div>

          {/* Right Panel: 20-20-20 Eye Comfort Timer & Fit Bridge */}
          <div className="lg:col-span-5 bg-[#FAF6F0] border border-[#E5DBCF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5DBCF]">
                <div>
                  <h3 className="font-serif text-[22px] text-[#111111] font-normal">
                    20-20-20 Eye Relief Timer
                  </h3>
                  <p className="text-[12px] text-[#777067] mt-0.5">
                    Every 20 minutes, gaze 20 feet away for 20 seconds
                  </p>
                </div>
                <Eye className="w-5 h-5 text-[#9F8354] shrink-0 mt-1" strokeWidth={1.5} />
              </div>

              {/* Mode Selector */}
              <div className="grid grid-cols-2 gap-2 mt-5">
                <button
                  type="button"
                  onClick={() => switchTimerMode('break')}
                  className={`py-2 px-3 text-[11px] tracking-[0.1em] uppercase border transition-colors whitespace-nowrap ${
                    timerMode === 'break'
                      ? 'bg-[#111111] text-[#F7F1E9] border-[#111111]'
                      : 'bg-white text-[#111111] border-[#D8CEC0] hover:border-[#9F8354]'
                  }`}
                >
                  20-Sec Gaze Break
                </button>
                <button
                  type="button"
                  onClick={() => switchTimerMode('focus')}
                  className={`py-2 px-3 text-[11px] tracking-[0.1em] uppercase border transition-colors whitespace-nowrap ${
                    timerMode === 'focus'
                      ? 'bg-[#111111] text-[#F7F1E9] border-[#111111]'
                      : 'bg-white text-[#111111] border-[#D8CEC0] hover:border-[#9F8354]'
                  }`}
                >
                  20-Min Focus Cycle
                </button>
              </div>

              {/* Countdown Display */}
              <div className="mt-5 bg-white border border-[#E5DBCF] p-5 text-center">
                <p className="font-serif text-[42px] sm:text-[48px] text-[#111111] tabular-nums leading-none">
                  {minutesDisplay}:{secondsDisplay}
                </p>
                <p className="mt-2 text-[12px] text-[#5C544B]">
                  {secondsLeft === 0
                    ? timerMode === 'break'
                      ? 'Break complete — eyes refreshed.'
                      : '20 minutes reached — switch to a 20-second distant gaze break.'
                    : timerMode === 'break'
                    ? 'Focus gently on a distant window or wall 20 feet away.'
                    : 'Screen focus timer active. Blink naturally every few seconds.'}
                </p>

                {/* Progress Hairline */}
                <div className="mt-4 w-full h-1 bg-[#EFE8DE] overflow-hidden">
                  <div
                    className="h-full w-full origin-left bg-[#9F8354] transition-transform duration-300"
                    style={{ transform: `scaleX(${progressPct / 100})` }}
                  />
                </div>

                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (secondsLeft === 0) {
                        setSecondsLeft(totalDuration);
                      }
                      setTimerRunning((r) => !r);
                    }}
                    className="min-h-[42px] px-5 bg-[#111111] hover:bg-[#2A2622] text-[#F7F1E9] text-[11px] tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#D6C2A0]" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#D6C2A0]" />
                        <span>{secondsLeft === 0 ? 'Restart' : 'Start'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimer}
                    className="min-h-[42px] px-4 border border-[#D8CEC0] hover:border-[#111111] text-[#111111] text-[11px] tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Practical Daily Care Notes */}
              <div className="mt-5 space-y-2 text-[12px] text-[#5C544B]">
                <div className="flex justify-between border-b border-[#E5DBCF] pb-1.5">
                  <span>Ideal Screen Distance</span>
                  <span className="text-[#111111] font-medium tabular-nums">50 – 65 cm</span>
                </div>
                <div className="flex justify-between border-b border-[#E5DBCF] pb-1.5">
                  <span>Upper Screen Eye-Line</span>
                  <span className="text-[#111111] font-medium tabular-nums">10° – 15° Below</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
