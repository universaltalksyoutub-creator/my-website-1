import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface OnlineEyeTestViewProps {
  onBack: () => void;
}

const EYE_TEST_PAGE_SRC =
  '/assets/aistudio/eyefy_screen_based_refractive_power_estimation__5__91ae52c1.html';

export const OnlineEyeTestView: React.FC<OnlineEyeTestViewProps> = ({ onBack }) => {
  const [frameHeight, setFrameHeight] = useState<number>(680);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; height?: unknown } | null;
      if (
        data &&
        data.type === 'eyefy-test-height' &&
        typeof data.height === 'number' &&
        Number.isFinite(data.height) &&
        data.height >= 300
      ) {
        setFrameHeight(Math.ceil(data.height));
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <section className="bg-[#F7F1E9] text-[#111111]">
      <div className="bg-[#FAF6F0] border-b border-[#D8CEC0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#5C544B] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to Showcase</span>
          </button>
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#9F8354] font-medium">
            EYEFY Refractive Power Estimation
          </span>
        </div>
      </div>

      <iframe
        src={EYE_TEST_PAGE_SRC}
        title="EYEFY Screen-Based Refractive Power Estimation"
        style={{ height: `${frameHeight}px` }}
        className="w-full border-0 block bg-[#F7F1E9]"
      />
    </section>
  );
};
