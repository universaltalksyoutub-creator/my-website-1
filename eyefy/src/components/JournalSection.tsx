import React from 'react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/editorial';

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
  onViewAllStories?: () => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ onSelectArticle }) => {
  return (
    <section className="py-12 sm:py-16 lg:py-[72px] bg-[#F7F1E9] border-b border-[#E5DBCF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* 3 Editorial Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-[#F5EEE5] border border-[#E5DBCF] hover:border-[#B69A68] transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                aria-label={article.title}
                className="text-left flex flex-col h-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE0D2]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: article.imagePosition || 'center' }}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
