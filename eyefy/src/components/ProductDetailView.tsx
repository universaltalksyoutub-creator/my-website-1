import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Heart, ShieldCheck, Globe, RotateCcw } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { EyewearStudioRender, ProductVisual } from './EyewearStudioRender';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  wishlistIds: string[];
  onAddToBag: (product: Product, colorwayName: string) => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
  onQuickView: (productId: string) => void;
  onBack: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  wishlistIds,
  onAddToBag,
  onToggleWishlist,
  onSelectProduct,
  onQuickView,
  onBack,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'primary' | 'technical'>('primary');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setViewMode('primary');
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const activeColorway = product.colorways[selectedColorIdx] ?? product.colorways[0];
  const isWishlisted = wishlistIds.includes(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)
  ).slice(0, 4);

  const handleAdd = () => {
    onAddToBag(product, activeColorway.name);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-[#F7F1E9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#777067] hover:text-[#111111] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back</span>
        </button>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-28">
            <div className="aspect-[4/3] w-full bg-[#F5EEE5] border border-[#E5DBCF] overflow-hidden relative">
              {viewMode === 'primary' ? (
                <ProductVisual
                  name={product.name}
                  silhouette={product.silhouette}
                  colorway={activeColorway}
                  primaryPhoto={product.primaryPhoto}
                  usePhoto={selectedColorIdx === 0 && Boolean(product.primaryPhoto)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#F5EEE5]">
                  <div className="w-full max-w-md">
                    <EyewearStudioRender silhouette={product.silhouette} colorway={activeColorway} />
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#E5DBCF] w-full max-w-sm grid grid-cols-3 text-center text-[11px] text-[#777067] tabular-nums">
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#B69A68]">
                        LENS WIDTH
                      </span>
                      <span className="text-[#111111] font-medium">{product.dimensions.lensWidth} mm</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#B69A68]">
                        BRIDGE
                      </span>
                      <span className="text-[#111111] font-medium">{product.dimensions.bridge} mm</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#B69A68]">
                        TEMPLE
                      </span>
                      <span className="text-[#111111] font-medium">{product.dimensions.temple} mm</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Gallery View Switcher */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setViewMode('primary')}
                className={`py-2.5 text-[10px] tracking-[0.18em] uppercase border transition-colors ${
                  viewMode === 'primary'
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-[#F5EEE5] text-[#111111] border-[#E5DBCF] hover:border-[#B69A68]'
                }`}
              >
                Studio Presentation
              </button>
              <button
                type="button"
                onClick={() => setViewMode('technical')}
                className={`py-2.5 text-[10px] tracking-[0.18em] uppercase border transition-colors ${
                  viewMode === 'technical'
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-[#F5EEE5] text-[#111111] border-[#E5DBCF] hover:border-[#B69A68]'
                }`}
              >
                Silhouette &amp; Calibre ({product.dimensions.lensWidth} □ {product.dimensions.bridge})
              </button>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-5 bg-[#F5EEE5] border border-[#E5DBCF] p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#B69A68]">
              <span>{product.collectionLabel} COLLECTION</span>
              <span className="text-[#777067]">{product.category}</span>
            </div>

            <h1 className="mt-2.5 font-serif text-[32px] sm:text-[38px] tracking-[0.04em] text-[#111111] font-normal leading-tight">
              {product.name}
            </h1>
            <p className="mt-1 text-[13px] text-[#777067]">{product.subtitle}</p>

            <p className="mt-4 text-[20px] text-[#111111] tabular-nums font-medium">
              ${product.price}
            </p>

            <p className="mt-5 text-[14px] leading-[1.7] text-[#777067]">
              {product.description}
            </p>

            {/* Colorway Selection */}
            <div className="mt-6 pt-6 border-t border-[#E5DBCF]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#777067]">
                  FRAME FINISH
                </span>
                <span className="text-[12px] text-[#111111] font-medium">
                  {activeColorway.name}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {product.colorways.map((cw, idx) => (
                  <button
                    key={cw.id}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Choose ${cw.name}`}
                    className={`w-8 h-8 rounded-full border transition-all ${
                      idx === selectedColorIdx
                        ? 'border-[#111111] ring-2 ring-[#B69A68] ring-offset-2 ring-offset-[#F5EEE5]'
                        : 'border-[#D6C2A0] hover:scale-105'
                    }`}
                    style={{ backgroundColor: cw.frameColor }}
                  />
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[48px] bg-[#111111] hover:bg-[#2A2A2A] text-white text-[11px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A68]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#D6C2A0]" strokeWidth={1.6} />
                    <span>ADDED TO BAG</span>
                  </>
                ) : (
                  <span>ADD TO BAG — ${product.price}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`min-w-[48px] min-h-[48px] border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'border-[#B69A68] bg-[#F7F1E9] text-[#B69A68]'
                    : 'border-[#D6C2A0] bg-[#F7F1E9] text-[#111111] hover:border-[#111111]'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={isWishlisted ? '#B69A68' : 'none'}
                />
              </button>
            </div>

            {/* Technical Specifications */}
            <div className="mt-8 pt-6 border-t border-[#E5DBCF] space-y-3.5 text-[12px]">
              <div className="flex justify-between gap-4">
                <span className="text-[#777067] uppercase tracking-[0.14em] text-[10px]">
                  Material
                </span>
                <span className="text-[#111111] text-right">{product.material}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777067] uppercase tracking-[0.14em] text-[10px]">
                  Optics
                </span>
                <span className="text-[#111111] text-right">{product.lensSpec}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777067] uppercase tracking-[0.14em] text-[10px]">
                  Dimensions
                </span>
                <span className="text-[#111111] text-right tabular-nums">
                  {product.dimensions.lensWidth} □ {product.dimensions.bridge} — {product.dimensions.temple} mm
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777067] uppercase tracking-[0.14em] text-[10px]">
                  Ideal Fit
                </span>
                <span className="text-[#111111] text-right capitalize">
                  {product.faceShapes.join(', ')}
                </span>
              </div>
            </div>

            {/* Craftsmanship Notes */}
            <div className="mt-6 pt-6 border-t border-[#E5DBCF]">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#B69A68] mb-3">
                ATELIER SPECIFICATIONS
              </p>
              <ul className="space-y-2 text-[12px] text-[#777067]">
                {product.craftNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="text-[#B69A68] mt-0.5">—</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle Trust Markers */}
            <div className="mt-6 pt-5 border-t border-[#E5DBCF] grid grid-cols-3 gap-2 text-center text-[10px] tracking-[0.1em] uppercase text-[#777067]">
              <div className="flex flex-col items-center gap-1">
                <Globe className="w-4 h-4 text-[#B69A68]" strokeWidth={1.3} />
                <span>Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-[#B69A68]" strokeWidth={1.3} />
                <span>30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#B69A68]" strokeWidth={1.3} />
                <span>Lifetime Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Frames */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E5DBCF]">
            <h2 className="font-serif text-[24px] tracking-[0.08em] uppercase text-[#111111] font-normal mb-8">
              COMPLEMENTARY SILHOUETTES
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  isWishlisted={wishlistIds.includes(rel.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
