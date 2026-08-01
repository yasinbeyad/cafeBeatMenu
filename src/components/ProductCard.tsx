import React from 'react';
import { Plus, Flame, Clock, Star, Tag } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, calculateDiscountPercent, toPersianDigits } from '../utils/persianUtils';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, e: React.MouseEvent) => void;
  layout?: 'slider' | 'grid';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickAdd,
  layout = 'slider'
}) => {
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? calculateDiscountPercent(product.price, product.discountPrice!)
    : 0;

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className={`group bg-[#1a1715] rounded-2xl border border-[#2a2622] shadow-lg hover:border-[#d4a373]/50 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between ${
        layout === 'slider'
          ? 'w-[230px] sm:w-[250px] flex-shrink-0 snap-start'
          : 'w-full'
      }`}
    >
      {/* Top Image Container */}
      <div className="relative h-36 w-full overflow-hidden bg-[#0c0a09]">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1715] via-transparent to-transparent opacity-80"></div>

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-2.5 right-2.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white font-black text-[11px] px-2 py-0.5 rounded-lg shadow-md flex items-center gap-1 animate-pulse">
            <Flame className="w-3 h-3 text-amber-200" />
            <span>%{toPersianDigits(discountPercent)} تخفیف</span>
          </div>
        )}

        {/* Popular Tag or Prep Time */}
        {product.popular && !hasDiscount && (
          <div className="absolute top-2.5 right-2.5 bg-[#d4a373] text-[#1a1715] font-extrabold text-[10px] px-2 py-0.5 rounded-lg shadow-xs flex items-center gap-1">
            <Star className="w-3 h-3 fill-[#1a1715] text-[#1a1715]" />
            <span>پرفروش</span>
          </div>
        )}

        {/* Category Label & Prep Time */}
        <div className="absolute bottom-2 right-2 left-2 flex items-center justify-between text-[10px] text-[#e5d5c0] font-medium">
          <span className="bg-[#0c0a09]/80 backdrop-blur-xs px-2 py-0.5 rounded-md border border-[#2a2622]">
            {product.categoryName}
          </span>
          {product.prepTime && (
            <span className="bg-[#0c0a09]/80 backdrop-blur-xs px-2 py-0.5 rounded-md flex items-center gap-1 text-[#d4a373] border border-[#2a2622]">
              <Clock className="w-2.5 h-2.5" />
              {toPersianDigits(product.prepTime)}
            </span>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          {/* Product Name */}
          <h3 className="font-bold text-sm text-white group-hover:text-[#d4a373] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-[11px] text-[#e5d5c0]/70 mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {product.tags.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="text-[9px] bg-[#2a2622] text-[#d4a373] px-1.5 py-0.5 rounded-md font-medium border border-[#3d3832]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price & Add Button Bar */}
        <div className="pt-2 border-t border-[#2a2622] flex items-center justify-between mt-1">
          {/* Price Container */}
          <div className="flex flex-col text-right">
            {hasDiscount ? (
              <>
                {/* Discounted / Off Price */}
                <span className="text-sm font-extrabold text-rose-400 tracking-tight">
                  {formatPrice(product.discountPrice!)}
                </span>
                {/* Original Price */}
                <span className="text-[10px] text-[#e5d5c0]/40 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              /* Regular Price */
              <span className="text-sm font-extrabold text-[#d4a373] tracking-tight">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={(e) => onQuickAdd(product, e)}
            className="bg-[#2a2622] hover:bg-[#d4a373] hover:text-[#1a1715] text-[#d4a373] border border-[#3d3832] p-2 rounded-xl shadow-xs active:scale-90 transition-all flex items-center justify-center gap-1 font-bold"
            title="افزودن به سفارش"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
