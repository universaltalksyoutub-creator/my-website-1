import React from 'react';
import { COLLECTIONS, CollectionId } from '../data/catalog';
import { ProductVisual } from './EyewearStudioRender';

interface CollectionSectionProps {
  onSelectCollection: (id: CollectionId) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({ onSelectCollection }) => {
  return (
    <section className="py-12 sm:py-16 lg:py-[72px] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Heading with thin horizontal decorative lines */}
        <div className="flex items-center justify-center gap-5 sm:gap-8 mb-9 sm:mb-11">
          <span className="h-[1px] flex-1 max-w-[140px] bg-[#E5DBCF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] sm:text-[26px] lg:text-[28px] tracking-[0.14em] uppercase text-[#111111] text-center font-normal">
            DISCOVER OUR COLLECTIONS
          </h2>
          <span className="h-[1px] flex-1 max-w-[140px] bg-[#E5DBCF]" aria-hidden="true" />
        </div>

        {/* 5 Columns Desktop, 3 Tablet, 2 Mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {COLLECTIONS.map((col, idx) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCollection(col.id)}
              className={`group text-left bg-[#F5EEE5] border border-[#E5DBCF] hover:border-[#B69A68] transition-colors duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111] ${
                idx === 4 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EEE5]">
                <ProductVisual
                  name={col.title}
                  silhouette={col.silhouette}
                  colorway={col.defaultColorway}
                  primaryPhoto={col.photo}
                  usePhoto={Boolean(col.photo)}
                />
              </div>

              <div className="px-4 py-4 border-t border-[#E5DBCF]/70 text-center bg-[#F7F1E9]/60 group-hover:bg-[#F0E8DE] transition-colors">
                <h3 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#111111] font-medium">
                  {col.title}
                </h3>
                <p className="text-[11px] text-[#777067] mt-1 tracking-[0.02em]">
                  {col.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
