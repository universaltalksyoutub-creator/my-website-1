import React from 'react';
import { COMMUNITY_GALLERY } from '../data/editorial';

interface TestimonialsCommunitySectionProps {
  onSelectProduct: (id: string) => void;
  onExploreCommunity?: () => void;
}

export const TestimonialsCommunitySection: React.FC<TestimonialsCommunitySectionProps> = ({
  onSelectProduct,
}) => {
  return (
    <section className="py-12 sm:py-16 lg:py-[72px] bg-[#F7F1E9] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex lg:grid lg:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0">
          {COMMUNITY_GALLERY.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onSelectProduct(tile.productId)}
              aria-label={tile.caption}
              className="group relative flex-none w-[160px] sm:w-[190px] lg:w-auto aspect-[3/4] overflow-hidden bg-[#F5EEE5] border border-[#E5DBCF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111]"
            >
              <img
                src={tile.image}
                alt={tile.caption}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ objectPosition: tile.objectPos }}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
