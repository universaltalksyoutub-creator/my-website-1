import React, { useState } from 'react';
import { Eye, Heart } from 'lucide-react';
import { Product } from '../data/catalog';
import { ProductVisual } from './EyewearStudioRender';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  rank?: number;
  showQuickView?: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  rank,
  showQuickView = true,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColorway = product.colorways[selectedColorIdx] ?? product.colorways[0];

  return (
    <article className="group flex flex-col bg-[#F7F1E9]">
      {/* Studio Product Canvas */}
      <div className="relative aspect-[4/3] w-full bg-[#F5EEE5] border border-[#E5DBCF] group-hover:border-[#D6C2A0] transition-colors overflow-hidden">
        {/* Top-left subtle indicator: Ranking Numeral OR clean unboxed NEW label */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-2">
          {typeof rank === 'number' ? (
            <span className="font-serif text-[15px] tracking-[0.08em] text-[#111111] bg-[#F7F1E9]/90 px-2 py-0.5 border border-[#E5DBCF] tabular-nums">
              {String(rank).padStart(2, '0')}
            </span>
          ) : product.isNew ? (
            <span className="text-[9px] tracking-[0.22em] uppercase font-medium text-[#8C703E]">
              NEW
            </span>
          ) : null}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 z-10 min-w-[36px] min-h-[36px] flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111] ${
            isWishlisted
              ? 'opacity-100 text-[#B69A68]'
              : 'opacity-70 lg:opacity-0 lg:group-hover:opacity-100 text-[#111111] hover:text-[#B69A68]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.5}
            fill={isWishlisted ? '#B69A68' : 'none'}
          />
        </button>

        {/* Clickable Image Area */}
        <button
          type="button"
          onClick={() => onSelectProduct(product.id)}
          className="w-full h-full block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#111111]"
          aria-label={`View ${product.name}`}
        >
          <ProductVisual
            name={product.name}
            silhouette={product.silhouette}
            colorway={activeColorway}
            primaryPhoto={product.primaryPhoto}
            usePhoto={selectedColorIdx === 0 && Boolean(product.primaryPhoto)}
          />
        </button>

        {/* Subtle Hover Quick-View Reveal */}
        {showQuickView && (
          <div className="hidden lg:block absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-out z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product.id);
              }}
              className="w-full h-9 bg-[#111111]/90 hover:bg-[#111111] text-white text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" strokeWidth={1.4} />
              <span>QUICK VIEW</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Metadata */}
      <div className="pt-3.5 pb-1 flex flex-col items-center text-center">
        <button
          type="button"
          onClick={() => onSelectProduct(product.id)}
          className="text-[12px] sm:text-[13px] tracking-[0.16em] uppercase text-[#111111] hover:text-[#B69A68] transition-colors font-medium focus-visible:outline-none focus-visible:underline"
        >
          {product.name}
        </button>

        <p className="mt-1 text-[12px] sm:text-[13px] text-[#777067] tabular-nums">
          ${product.price}
        </p>

        {/* Subtle Colorway Swatches */}
        {product.colorways.length > 1 && (
          <div className="mt-2.5 flex items-center justify-center gap-2">
            {product.colorways.map((cw, idx) => (
              <button
                key={cw.id}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={cw.name}
                aria-label={`Select ${cw.name} colorway for ${product.name}`}
                className={`w-3 h-3 rounded-full border transition-transform ${
                  idx === selectedColorIdx
                    ? 'border-[#111111] scale-110 ring-1 ring-[#B69A68] ring-offset-1 ring-offset-[#F7F1E9]'
                    : 'border-[#D6C2A0] hover:scale-105'
                }`}
                style={{ backgroundColor: cw.frameColor }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
