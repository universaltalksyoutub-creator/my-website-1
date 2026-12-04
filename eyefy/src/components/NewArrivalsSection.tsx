import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface NewArrivalsSectionProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onExploreAll: () => void;
}

export const NewArrivalsSection: React.FC<NewArrivalsSectionProps> = ({
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onExploreAll,
}) => {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <section className="py-12 sm:py-16 lg:py-[72px] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
          {/* Narrow Left Editorial Column */}
          <div className="lg:col-span-3 lg:pr-8 lg:border-r lg:border-[#E5DBCF] flex flex-col justify-between">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2">
                SEASONAL EDIT
              </p>
              <h2 className="font-serif text-[26px] sm:text-[30px] tracking-[0.06em] uppercase text-[#111111] leading-tight font-normal">
                NEW ARRIVALS
              </h2>
              <p className="mt-3 text-[13px] sm:text-[14px] leading-relaxed text-[#777067] max-w-xs">
                Discover the latest expressions of modern eyewear.
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onExploreAll}
                className="group inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#111111] border-b border-[#111111] pb-1 hover:text-[#B69A68] hover:border-[#B69A68] transition-colors whitespace-nowrap shrink-0"
              >
                <span>EXPLORE ALL</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Four Product Cards */}
          <div className="lg:col-span-9 lg:pl-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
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
