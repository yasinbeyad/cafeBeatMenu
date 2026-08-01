import React from 'react';
import {
  Sparkles,
  Coffee,
  IceCream2,
  CupSoda,
  Milk,
  Cake,
  UtensilsCrossed,
  LucideIcon
} from 'lucide-react';
import { Category } from '../types';
import { toPersianDigits } from '../utils/persianUtils';

interface CategoryListProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  getCategoryCount: (id: string) => number;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Sparkles,
  Coffee,
  IceCream2,
  CupSoda,
  Milk,
  Cake,
  UtensilsCrossed
};

export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  getCategoryCount
}) => {
  return (
    <section className="py-3 px-4 bg-transparent">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-bold text-[#e5d5c0] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#d4a373] inline-block animate-ping"></span>
          دسته‌بندی‌های منو
        </h2>
        <span className="text-[11px] text-[#e5d5c0]/60 font-normal">
          {toPersianDigits(categories.length - 1)} دسته اصلی
        </span>
      </div>

      {/* Horizontal Category Chips */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 px-0.5 scroll-smooth snap-x">
        {categories.map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Sparkles;
          const isSelected = selectedCategoryId === cat.id;
          const itemCount = getCategoryCount(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`snap-start relative flex-shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl transition-all duration-300 transform active:scale-95 border ${
                isSelected
                  ? 'bg-[#d4a373] text-[#1a1715] border-[#d4a373] shadow-lg shadow-[#d4a373]/10 font-bold'
                  : 'bg-[#2a2622] text-[#e5d5c0] hover:bg-[#322d28] border-[#3d3832]'
              }`}
            >
              {/* Category Icon with glow */}
              <div
                className={`p-1.5 rounded-xl transition-colors ${
                  isSelected
                    ? 'bg-[#1a1715] text-[#d4a373]'
                    : 'bg-[#1a1715] text-[#d4a373]'
                }`}
              >
                <IconComponent className="w-4 h-4" />
              </div>

              {/* Title & Badge */}
              <div className="text-right flex flex-col">
                <span className="text-xs font-bold whitespace-nowrap leading-tight">
                  {cat.name}
                </span>
                <span
                  className={`text-[10px] ${
                    isSelected ? 'text-[#1a1715]/80 font-medium' : 'text-[#e5d5c0]/60'
                  }`}
                >
                  {toPersianDigits(itemCount)} آیتم
                </span>
              </div>

              {/* Special Badge if exists */}
              {cat.badge && (
                <span
                  className={`absolute -top-1.5 -right-1 text-[9px] px-1.5 py-0.2 rounded-full font-bold shadow-xs ${
                    isSelected
                      ? 'bg-[#1a1715] text-[#d4a373] border border-[#d4a373]'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {cat.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
