import React, { useMemo } from 'react';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import {
  COLLECTIONS,
  CollectionId,
  FaceShapeId,
  PRODUCTS,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

export type CatalogFilterMode = 'all' | 'new' | 'sunglasses' | 'optical' | 'bestsellers';
export type SortOption = 'featured' | 'popular' | 'price-asc' | 'price-desc';

interface CatalogViewProps {
  filterMode: CatalogFilterMode;
  selectedCollection: CollectionId | 'all';
  selectedFaceShape: FaceShapeId | 'all';
  sortBy: SortOption;
  wishlistIds: string[];
  onFilterModeChange: (mode: CatalogFilterMode) => void;
  onCollectionChange: (col: CollectionId | 'all') => void;
  onFaceShapeChange: (shape: FaceShapeId | 'all') => void;
  onSortChange: (sort: SortOption) => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onBackHome: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  filterMode,
  selectedCollection,
  selectedFaceShape,
  sortBy,
  wishlistIds,
  onFilterModeChange,
  onCollectionChange,
  onFaceShapeChange,
  onSortChange,
  onToggleWishlist,
  onQuickView,
  onSelectProduct,
  onBackHome,
}) => {
  const activeCollectionMeta =
    selectedCollection !== 'all'
      ? COLLECTIONS.find((c) => c.id === selectedCollection)
      : undefined;

  const headingTitle = useMemo(() => {
    if (activeCollectionMeta) return `${activeCollectionMeta.title} COLLECTION`;
    if (filterMode === 'new') return 'NEW ARRIVALS';
    if (filterMode === 'sunglasses') return 'LUXURY SUNGLASSES';
    if (filterMode === 'optical') return 'OPTICAL EYEWEAR';
    if (filterMode === 'bestsellers') return 'SIGNATURE BESTSELLERS';
    return 'THE COMPLETE COLLECTION';
  }, [activeCollectionMeta, filterMode]);

  const headingDescription = useMemo(() => {
    if (activeCollectionMeta) return activeCollectionMeta.description;
    if (filterMode === 'new') return 'Latest silhouettes crafted in Italian cellulose acetate and Japanese titanium.';
    if (filterMode === 'sunglasses') return '100% UVA/UVB mineral and CR-39 optics sculpted for poised daylight clarity.';
    if (filterMode === 'optical') return 'Prescription-ready panto, square, and geometric optical frames engineered for balance.';
    if (filterMode === 'bestsellers') return 'Our most enduring archival frames, selected by collectors worldwide.';
    return 'Explore every handcrafted sunglasses and optical silhouette from Maison Élora.';
  }, [activeCollectionMeta, filterMode]);

  const filteredProducts = useMemo(() => {
    const items = PRODUCTS.filter((product) => {
      if (selectedCollection !== 'all' && product.collection !== selectedCollection) {
        return false;
      }
      if (filterMode === 'new' && !product.isNew) return false;
      if (filterMode === 'sunglasses' && product.category !== 'sunglasses') return false;
      if (filterMode === 'optical' && product.category !== 'optical') return false;
      if (filterMode === 'bestsellers' && typeof product.bestsellerRank !== 'number') return false;
      if (selectedFaceShape !== 'all' && !product.faceShapes.includes(selectedFaceShape)) {
        return false;
      }
      return true;
    });

    const sorted = [...items];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
    }
    return sorted;
  }, [filterMode, selectedCollection, selectedFaceShape, sortBy]);

  const resetAllFilters = () => {
    onFilterModeChange('all');
    onCollectionChange('all');
    onFaceShapeChange('all');
    onSortChange('featured');
  };

  return (
    <section className="py-10 sm:py-14 bg-[#F7F1E9] min-h-[65vh]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#777067] hover:text-[#111111] transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Flagship</span>
        </button>

        {/* Header */}
        <div className="pb-8 border-b border-[#E5DBCF]">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2">
            MAISON ÉLORA CATALOGUE
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-[30px] sm:text-[38px] tracking-[0.06em] uppercase text-[#111111] font-normal">
                {headingTitle}
              </h1>
              <p className="mt-2 text-[14px] text-[#777067] max-w-xl leading-relaxed">
                {headingDescription}
              </p>
            </div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#777067] tabular-nums whitespace-nowrap">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Frame' : 'Frames'}
            </p>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="py-5 border-b border-[#E5DBCF] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Collection Pills -> Clean Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onCollectionChange('all')}
              className={`px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                selectedCollection === 'all'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#F5EEE5] text-[#111111] border-[#E5DBCF] hover:border-[#B69A68]'
              }`}
            >
              All Collections
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => onCollectionChange(col.id)}
                className={`px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                  selectedCollection === col.id
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-[#F5EEE5] text-[#111111] border-[#E5DBCF] hover:border-[#B69A68]'
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>

          {/* Secondary Selectors: Category, Face Shape, Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#777067]">
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="sr-only">Filter options</span>
            </div>

            <select
              aria-label="Filter by category"
              value={filterMode}
              onChange={(e) => onFilterModeChange(e.target.value as CatalogFilterMode)}
              className="min-h-[38px] px-3 bg-[#F5EEE5] border border-[#E5DBCF] text-[11px] tracking-[0.12em] uppercase text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="all">Category: All</option>
              <option value="sunglasses">Sunglasses</option>
              <option value="optical">Optical</option>
              <option value="new">New Arrivals</option>
              <option value="bestsellers">Bestsellers</option>
            </select>

            <select
              aria-label="Filter by face shape"
              value={selectedFaceShape}
              onChange={(e) => onFaceShapeChange(e.target.value as FaceShapeId | 'all')}
              className="min-h-[38px] px-3 bg-[#F5EEE5] border border-[#E5DBCF] text-[11px] tracking-[0.12em] uppercase text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="all">Face Shape: All</option>
              <option value="oval">Oval Face</option>
              <option value="square">Square Face</option>
              <option value="round">Round Face</option>
              <option value="heart">Heart Face</option>
              <option value="diamond">Diamond Face</option>
            </select>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[38px] px-3 bg-[#F5EEE5] border border-[#E5DBCF] text-[11px] tracking-[0.12em] uppercase text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="popular">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <p className="font-serif text-2xl text-[#111111]">No frames match this selection</p>
            <p className="mt-2 text-[13px] text-[#777067]">
              Adjust your collection or face-shape filter to view our available silhouettes.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 min-h-[44px] px-7 bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2A2A] transition-colors"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="pt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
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
        )}
      </div>
    </section>
  );
};
