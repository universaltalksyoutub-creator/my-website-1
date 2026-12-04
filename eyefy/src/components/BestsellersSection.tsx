import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface BestsellersSectionProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onExploreBestsellers: () => void;
}

export const BestsellersSection: React.FC<BestsellersSectionProps> = ({
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onExploreBestsellers,
}) => {
  const bestsellers = PRODUCTS.filter((p) => typeof p.bestsellerRank === 'number')
    .sort((a, b) => (a.bestsellerRank ?? 99) - (b.bestsellerRank ?? 99))
    .slice(0, 5);

  return (
    <section className="py-12 sm:py-16 lg:py-[72px] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11 pb-6 border-b border-[#E5DBCF]">
          <div />

          <button
            type="button"
            onClick={onExploreBestsellers}
            className="group self-start sm:self-auto inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#111111] border-b border-[#111111] pb-1 hover:text-[#B69A68] hover:border-[#B69A68] transition-colors whitespace-nowrap shrink-0"
          >
            <span>EXPLORE BESTSELLERS</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </div>

        {/* 5 Ranked Bestselling Frames */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {bestsellers.map((product, idx) => (
            <div
              key={product.id}
              className={idx === 4 ? 'col-span-2 md:col-span-1' : ''}
            >
              <ProductCard
                product={product}
                rank={product.bestsellerRank}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onSelectProduct={onSelectProduct}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
