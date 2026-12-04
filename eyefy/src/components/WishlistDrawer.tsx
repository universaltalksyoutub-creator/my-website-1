import React, { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { ProductVisual } from './EyewearStudioRender';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onMoveToBag: (product: Product) => void;
  onSelectProduct: (id: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onSelectProduct,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-md bg-[#F7F1E9] text-[#111111] h-full flex flex-col border-l border-[#E5DBCF] shadow-2xl">
        <div className="px-6 h-[64px] border-b border-[#E5DBCF] flex items-center justify-between bg-[#F5EEE5]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-[#B69A68]" strokeWidth={1.5} />
            <h2 className="font-serif text-[20px] tracking-[0.1em] uppercase font-normal">
              SAVED FRAMES ({savedProducts.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#111111] hover:text-[#B69A68]"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-8 h-8 text-[#B69A68] mb-3" strokeWidth={1.2} />
              <p className="font-serif text-[22px] text-[#111111]">No saved frames yet</p>
              <p className="mt-2 text-[13px] text-[#777067] max-w-xs">
                Select the heart icon on any Maison Élora silhouette to curate your personal edit.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DBCF]">
              {savedProducts.map((product) => (
                <div key={product.id} className="py-5 first:pt-0 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product.id);
                    }}
                    className="w-24 h-20 bg-[#F5EEE5] border border-[#E5DBCF] shrink-0 overflow-hidden"
                  >
                    <ProductVisual
                      name={product.name}
                      silhouette={product.silhouette}
                      colorway={product.colorways[0]}
                      primaryPhoto={product.primaryPhoto}
                      usePhoto={Boolean(product.primaryPhoto)}
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[9px] tracking-[0.18em] uppercase text-[#B69A68]">
                          {product.collectionLabel}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(product.id);
                          }}
                          className="text-[12px] tracking-[0.14em] uppercase text-[#111111] hover:text-[#B69A68] font-medium text-left"
                        >
                          {product.name}
                        </button>
                      </div>
                      <p className="text-[12px] text-[#111111] tabular-nums">${product.price}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => onMoveToBag(product)}
                        className="px-3.5 py-2 bg-[#111111] hover:bg-[#2A2A2A] text-white text-[10px] tracking-[0.16em] uppercase inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3 h-3" strokeWidth={1.5} />
                        <span>ADD TO BAG</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[10px] tracking-[0.14em] uppercase text-[#777067] hover:text-[#8C2D19] inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
