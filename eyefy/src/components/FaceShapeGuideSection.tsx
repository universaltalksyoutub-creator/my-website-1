import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FaceLineIllustration } from './FaceLineIllustration';

interface FaceShapeGuideSectionProps {
  onOpenGuide: () => void;
}

export const FaceShapeGuideSection: React.FC<FaceShapeGuideSectionProps> = ({ onOpenGuide }) => {
  return (
    <section className="py-12 sm:py-16 bg-[#F0E8DE] border-b border-[#E5DBCF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="bg-[#F7F1E9] border border-[#E5DBCF] grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Copy Column */}
          <div className="md:col-span-7 p-7 sm:p-10 lg:p-12">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2.5">
              FIND YOUR PERFECT FIT
            </p>
            <h2 className="font-serif text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] text-[#111111] font-normal">
              The Art of Finding Your Frame
            </h2>
            <p className="mt-4 text-[13px] sm:text-[15px] leading-relaxed text-[#777067] max-w-md">
              Explore eyewear silhouettes selected to complement your unique features.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenGuide}
                className="group min-h-[44px] px-7 py-3 bg-[#111111] hover:bg-[#2A2A2A] text-white text-[11px] tracking-[0.2em] uppercase inline-flex items-center gap-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A68]"
              >
                <span>DISCOVER YOUR FRAME</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Editorial Line Portrait Column */}
          <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#E5DBCF] bg-[#F5EEE5] p-6 sm:p-8 flex items-center justify-center">
            <div className="w-[150px] sm:w-[175px]">
              <FaceLineIllustration activeShape="oval" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
