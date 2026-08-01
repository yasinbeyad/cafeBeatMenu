import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft, LayoutGrid, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Category, Product } from '../types';
import { ProductCard } from './ProductCard';
import { toPersianDigits } from '../utils/persianUtils';

interface ProductSliderProps {
  category: Category | undefined;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, e: React.MouseEvent) => void;
  viewMode: 'slider' | 'grid';
  setViewMode: (mode: 'slider' | 'grid') => void;
}

export const ProductSlider: React.FC<ProductSliderProps> = ({
  category,
  products,
  onSelectProduct,
  onQuickAdd,
  viewMode,
  setViewMode
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-4 px-4 bg-[#1a1715] my-2 rounded-3xl border border-[#2a2622]">
      {/* Category Header & Controls */}
      <div className="flex items-center justify-between mb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold text-white tracking-tight">
              {category ? category.name : 'همه محصولات'}
            </h2>
            <span className="bg-[#2a2622] text-[#d4a373] border border-[#3d3832] font-bold text-[11px] px-2 py-0.5 rounded-full">
              {toPersianDigits(products.length)} آیتم
            </span>
          </div>
          {category?.description && (
            <p className="text-xs text-[#e5d5c0]/70 mt-0.5 font-light">
              {category.description}
            </p>
          )}
        </div>

        {/* View Mode Switcher & Slider Navigation */}
        <div className="flex items-center gap-1.5">
          {/* Slider Left/Right Scroll Arrows */}
          {viewMode === 'slider' && products.length > 1 && (
            <div className="hidden sm:flex items-center gap-1 ml-2">
              <button
                onClick={() => scroll('right')}
                className="p-1.5 bg-[#2a2622] border border-[#3d3832] rounded-xl text-[#d4a373] hover:bg-[#322d28] shadow-xs transition-colors"
                title="قبلی"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('left')}
                className="p-1.5 bg-[#2a2622] border border-[#3d3832] rounded-xl text-[#d4a373] hover:bg-[#322d28] shadow-xs transition-colors"
                title="بعدی"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Toggle View Button */}
          <div className="bg-[#2a2622] p-1 rounded-xl border border-[#3d3832] flex items-center text-xs">
            <button
              onClick={() => setViewMode('slider')}
              className={`p-1.5 rounded-lg flex items-center gap-1 transition-all ${
                viewMode === 'slider'
                  ? 'bg-[#d4a373] text-[#1a1715] font-bold shadow-xs'
                  : 'text-[#e5d5c0]/70 hover:text-white'
              }`}
              title="نمایش اسلایدر"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="text-[10px] hidden xs:inline">اسلایدر</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg flex items-center gap-1 transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#d4a373] text-[#1a1715] font-bold shadow-xs'
                  : 'text-[#e5d5c0]/70 hover:text-white'
              }`}
              title="نمایش شبکه‌ای"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="text-[10px] hidden xs:inline">شبکه‌ای</span>
            </button>
          </div>
        </div>
      </div>

      {/* Products Display Container */}
      {products.length === 0 ? (
        <div className="py-12 px-4 text-center bg-[#2a2622] rounded-2xl border border-dashed border-[#3d3832] my-2">
          <Sparkles className="w-8 h-8 text-[#d4a373] mx-auto mb-2 opacity-60 animate-bounce" />
          <p className="text-sm font-bold text-[#e5d5c0]">
            محصولی در این دسته‌بندی یافت نشد!
          </p>
          <p className="text-xs text-[#e5d5c0]/50 mt-1">
            لطفاً دسته‌بندی دیگری را انتخاب کنید یا عبارت جستجو را تغییر دهید.
          </p>
        </div>
      ) : viewMode === 'slider' ? (
        /* --- SLIDER VIEW --- */
        <div
          ref={sliderRef}
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar py-2 px-1 snap-x scroll-smooth"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
              layout="slider"
            />
          ))}
        </div>
      ) : (
        /* --- GRID VIEW --- */
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 py-2">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
              layout="grid"
            />
          ))}
        </div>
      )}
    </section>
  );
};
