import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { FaceShapeId, PRODUCTS } from '../data/catalog';
import { FACE_SHAPE_PROFILES } from '../data/editorial';
import { FaceLineIllustration } from './FaceLineIllustration';
import { ProductCard } from './ProductCard';

interface FaceShapeGuideViewProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onBack: () => void;
}

export const FaceShapeGuideView: React.FC<FaceShapeGuideViewProps> = ({
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onBack,
}) => {
  const [selectedShape, setSelectedShape] = useState<FaceShapeId>('oval');

  const activeProfile =
    FACE_SHAPE_PROFILES.find((p) => p.id === selectedShape) ?? FACE_SHAPE_PROFILES[0];

  const matchingFrames = PRODUCTS.filter((p) => p.faceShapes.includes(selectedShape));

  return (
    <section className="py-10 sm:py-14 bg-[#F7F1E9] min-h-[70vh]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#777067] hover:text-[#111111] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Flagship</span>
        </button>

        {/* Interactive Guide Header Panel */}
        <div className="bg-[#F5EEE5] border border-[#E5DBCF] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2">
              OPTICAL PROPORTION CONSULTATION
            </p>
            <h1 className="font-serif text-[32px] sm:text-[42px] leading-[1.12] text-[#111111] font-normal">
              The Art of Finding Your Frame
            </h1>
            <p className="mt-3 text-[14px] text-[#777067] leading-relaxed max-w-xl">
              Select your facial contour below to explore balanced eyewear proportions curated by
              Maison Élora opticians.
            </p>

            {/* Interactive Face Shape Selector */}
            <div className="mt-6 flex flex-wrap gap-2">
              {FACE_SHAPE_PROFILES.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelectedShape(profile.id)}
                  className={`min-h-[40px] px-4 text-[11px] tracking-[0.18em] uppercase border transition-colors ${
                    selectedShape === profile.id
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-[#F7F1E9] text-[#111111] border-[#D6C2A0] hover:border-[#111111]'
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>

            {/* Active Profile Notes */}
            <div className="mt-7 pt-6 border-t border-[#E5DBCF] space-y-2.5">
              <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#B69A68]">
                <span>{activeProfile.label} Silhouette</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#777067]">{activeProfile.tagline}</span>
              </div>
              <p className="text-[14px] text-[#111111] leading-relaxed">
                {activeProfile.description}
              </p>
              <p className="text-[12px] text-[#777067]">
                <strong className="font-medium text-[#111111]">Recommended Silhouettes:</strong>{' '}
                {activeProfile.recommendedShapes}
              </p>
              <p className="text-[12px] text-[#777067]">
                <strong className="font-medium text-[#111111]">Atelier Note:</strong>{' '}
                {activeProfile.tip}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#E5DBCF] p-8 flex flex-col items-center justify-center bg-[#F0E8DE]">
            <div className="w-[180px] sm:w-[210px]">
              <FaceLineIllustration activeShape={selectedShape} />
            </div>
            <p className="mt-3 text-[10px] tracking-[0.22em] uppercase text-[#777067]">
              {activeProfile.label} Contour Study
            </p>
          </div>
        </div>

        {/* Tailored Frame Recommendations */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-7 pb-4 border-b border-[#E5DBCF]">
            <h2 className="font-serif text-[24px] sm:text-[28px] tracking-[0.06em] uppercase text-[#111111] font-normal">
              RECOMMENDED FOR {activeProfile.label.toUpperCase()} PROPORTIONS
            </h2>
            <span className="text-[11px] tracking-[0.16em] uppercase text-[#777067] tabular-nums">
              {matchingFrames.length} Frames
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
            {matchingFrames.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
