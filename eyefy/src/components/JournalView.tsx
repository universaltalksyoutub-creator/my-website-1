import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/editorial';
import { ProductCard } from './ProductCard';

interface JournalViewProps {
  activeArticle: JournalArticle | null;
  wishlistIds: string[];
  onSelectArticle: (article: JournalArticle) => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onBack: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  activeArticle,
  wishlistIds,
  onSelectArticle,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onBack,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeArticle?.id]);

  if (!activeArticle) {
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

          <div className="pb-8 border-b border-[#E5DBCF]">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2">
              EDITORIAL ARCHIVE
            </p>
            <h1 className="font-serif text-[34px] sm:text-[44px] tracking-[0.06em] uppercase text-[#111111] font-normal">
              THE MAISON ÉLORA JOURNAL
            </h1>
            <p className="mt-2.5 text-[14px] text-[#777067] max-w-xl">
              Essays on European optical craft, frame proportion, and enduring design restraint.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group bg-[#F5EEE5] border border-[#E5DBCF] hover:border-[#B69A68] transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="text-left flex flex-col h-full"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: article.imagePosition || 'center' }}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] tracking-[0.2em] uppercase text-[#B69A68]">
                        {article.category} · {article.readTime}
                      </div>
                      <h2 className="mt-2 font-serif text-[24px] leading-snug text-[#111111] font-normal">
                        {article.title}
                      </h2>
                      <p className="mt-2.5 text-[13px] text-[#777067] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <p className="mt-5 text-[10px] tracking-[0.2em] uppercase text-[#111111] border-t border-[#E5DBCF] pt-4">
                      READ ESSAY →
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const featuredProducts = PRODUCTS.filter((p) =>
    activeArticle.featuredProductIds.includes(p.id)
  );
  const otherArticles = JOURNAL_ARTICLES.filter((a) => a.id !== activeArticle.id);

  return (
    <article className="py-10 sm:py-14 bg-[#F7F1E9]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#777067] hover:text-[#111111] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back</span>
        </button>

        <header className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#B69A68]">
            <span>{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#777067]">{activeArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#777067]">{activeArticle.readTime}</span>
          </div>

          <h1 className="mt-3 font-serif text-[32px] sm:text-[44px] leading-[1.14] text-[#111111] font-normal">
            {activeArticle.title}
          </h1>

          <p className="mt-3 text-[12px] tracking-[0.14em] uppercase text-[#777067]">
            By {activeArticle.author}
          </p>
        </header>

        {/* Feature Image */}
        <div className="mt-8 aspect-[16/10] w-full overflow-hidden border border-[#E5DBCF] bg-[#F5EEE5]">
          <img
            src={activeArticle.image}
            alt={activeArticle.title}
            referrerPolicy="no-referrer"
            style={{ objectPosition: activeArticle.imagePosition || 'center' }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Essay Prose */}
        <div className="mt-10 max-w-2xl mx-auto space-y-6 text-[15px] leading-[1.8] text-[#111111]">
          <p className="text-[17px] leading-[1.7] text-[#777067]">{activeArticle.excerpt}</p>

          <blockquote className="my-8 py-6 border-y border-[#E5DBCF] font-serif text-[24px] sm:text-[28px] leading-[1.3] text-[#111111] text-center italic">
            “{activeArticle.pullQuote}”
          </blockquote>

          {activeArticle.paragraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {/* Featured Frames in Story */}
        {featuredProducts.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E5DBCF]">
            <h2 className="font-serif text-[24px] tracking-[0.08em] uppercase text-[#111111] font-normal mb-6 text-center">
              FRAMES FEATURED IN THIS STORY
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {featuredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isWishlisted={wishlistIds.includes(prod.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* Further Reading */}
        <div className="mt-14 pt-10 border-t border-[#E5DBCF]">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-5">
            CONTINUE READING
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {otherArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onSelectArticle(art)}
                className="text-left p-5 bg-[#F5EEE5] border border-[#E5DBCF] hover:border-[#B69A68] transition-colors"
              >
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#B69A68]">
                  {art.category}
                </p>
                <p className="mt-1.5 font-serif text-[20px] text-[#111111]">{art.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
