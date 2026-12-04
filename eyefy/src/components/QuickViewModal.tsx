import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Heart, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { ProductVisual } from './EyewearStudioRender';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, colorwayName: string) => void;
  onToggleWishlist: (productId: string) => void;
  onViewFullDetails: (productId: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
  onViewFullDetails,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeColorway = product.colorways[selectedColorIdx] ?? product.colorways[0];

  const handleAdd = () => {
    onAddToBag(product, activeColorway.name);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#F7F1E9] border border-[#E5DBCF] shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#111111] hover:text-[#B69A68] transition-colors bg-[#F7F1E9]/85"
        >
          <X className="w-5 h-5" strokeWidth={1.4} />
        </button>

        {/* Image Side */}
        <div className="md:col-span-6 bg-[#F5EEE5] border-b md:border-b-0 md:border-r border-[#E5DBCF] aspect-[4/3] md:aspect-auto flex items-center justify-center">
          <ProductVisual
            name={product.name}
            silhouette={product.silhouette}
            colorway={activeColorway}
            primaryPhoto={product.primaryPhoto}
            usePhoto={selectedColorIdx === 0 && Boolean(product.primaryPhoto)}
          />
        </div>

        {/* Details Side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68]">
              {product.collectionLabel} COLLECTION
            </p>
            <h2
              id="quickview-title"
              className="mt-1.5 font-serif text-[28px] tracking-[0.04em] text-[#111111] font-normal"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-[16px] text-[#111111] tabular-nums">${product.price}</p>

            <p className="mt-4 text-[13px] leading-relaxed text-[#777067]">
              {product.description}
            </p>

            {/* Colorway Switcher */}
            <div className="mt-5">
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#777067] mb-2">
                Finish: <span className="text-[#111111]">{activeColorway.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colorways.map((cw, idx) => (
                  <button
                    key={cw.id}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select ${cw.name}`}
                    className={`w-6 h-6 rounded-full border transition-all ${
                      idx === selectedColorIdx
                        ? 'border-[#111111] ring-1 ring-[#B69A68] ring-offset-2 ring-offset-[#F7F1E9]'
                        : 'border-[#D6C2A0]'
                    }`}
                    style={{ backgroundColor: cw.frameColor }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DBCF] text-[11px] text-[#777067] space-y-1">
              <p>{product.material}</p>
              <p className="tabular-nums">
                Measurements: {product.dimensions.lensWidth} □ {product.dimensions.bridge} — {product.dimensions.temple} mm
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[44px] bg-[#111111] hover:bg-[#2A2A2A] text-white text-[11px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-colors"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#D6C2A0]" strokeWidth={1.6} />
                    <span>ADDED TO BAG</span>
                  </>
                ) : (
                  <span>ADD TO BAG</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="min-w-[44px] min-h-[44px] border border-[#D6C2A0] hover:border-[#111111] flex items-center justify-center bg-[#F5EEE5]"
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={isWishlisted ? '#B69A68' : 'none'}
                  color={isWishlisted ? '#B69A68' : '#111111'}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onViewFullDetails(product.id);
              }}
              className="w-full py-2 text-[10px] tracking-[0.2em] uppercase text-[#111111] hover:text-[#B69A68] inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>VIEW FULL SPECIFICATIONS</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
