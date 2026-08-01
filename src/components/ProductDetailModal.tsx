import React, { useState } from 'react';
import { X, Plus, Minus, Flame, Clock, ShoppingBag } from 'lucide-react';
import { Product, CartItem } from '../types';
import { formatPrice, calculateDiscountPercent, toPersianDigits } from '../utils/persianUtils';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [itemNote, setItemNote] = useState('');

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const baseUnitPrice = hasDiscount ? product.discountPrice! : product.price;
  const totalPrice = baseUnitPrice * quantity;

  const handleAdd = () => {
    onAddToCart({
      product,
      quantity,
      itemNote,
      totalPrice
    });
    onClose();
  };

  const discountPercent = hasDiscount
    ? calculateDiscountPercent(product.price, product.discountPrice!)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0c0a09]/80 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="bg-[#1a1715] text-[#e5d5c0] w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl flex flex-col justify-between border border-[#2a2622] animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Hero Banner */}
        <div className="relative h-60 w-full bg-[#0c0a09] flex-shrink-0">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1715] via-transparent to-[#0c0a09]/50"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 bg-[#0c0a09]/80 hover:bg-[#0c0a09] text-white p-2 rounded-full border border-[#2a2622] transition-all shadow-md active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Badges */}
          {hasDiscount && (
            <div className="absolute top-4 right-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-xl shadow-lg flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              <span>%{toPersianDigits(discountPercent)} تخفیف ویژه</span>
            </div>
          )}

          {/* Title & Category over image */}
          <div className="absolute bottom-4 right-4 left-4 text-white">
            <span className="text-[11px] bg-[#d4a373] text-[#1a1715] font-extrabold px-2.5 py-0.5 rounded-lg mb-1 inline-block">
              {product.categoryName}
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-white mt-0.5">
              {product.name}
            </h2>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 space-y-4 text-[#e5d5c0]">
          {/* Prices & Meta Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-[#2a2622]">
            <div className="flex items-baseline gap-2">
              {hasDiscount ? (
                <>
                  <span className="text-xl font-black text-rose-400">
                    {formatPrice(product.discountPrice!)}
                  </span>
                  <span className="text-xs text-[#e5d5c0]/40 line-through">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                <span className="text-xl font-black text-[#d4a373]">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            {/* Preparation time & calories */}
            <div className="flex items-center gap-2 text-xs text-[#e5d5c0]/70">
              {product.prepTime && (
                <span className="bg-[#2a2622] px-2 py-1 rounded-lg flex items-center gap-1 border border-[#3d3832]">
                  <Clock className="w-3.5 h-3.5 text-[#d4a373]" />
                  {toPersianDigits(product.prepTime)}
                </span>
              )}
              {product.calories && (
                <span className="bg-[#2a2622] text-[#d4a373] px-2 py-1 rounded-lg font-medium border border-[#3d3832]">
                  {toPersianDigits(product.calories)} کالری
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-white mb-1">درباره این محصول</h4>
            <p className="text-xs text-[#e5d5c0]/70 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          {/* Item Note Input */}
          <div>
            <label className="text-[11px] font-semibold text-[#e5d5c0]/80 block mb-1">
              یادداشت برای بارستا (اختیاری):
            </label>
            <input
              type="text"
              value={itemNote}
              onChange={(e) => setItemNote(e.target.value)}
              placeholder="مثلاً: داغ داغ سرو شود، شکر جدا..."
              className="w-full bg-[#0c0a09] text-white placeholder-[#e5d5c0]/40 text-xs rounded-xl p-2.5 border border-[#2a2622] focus:outline-none focus:border-[#d4a373]"
            />
          </div>
        </div>

        {/* Footer Add to Cart Bar */}
        <div className="p-4 bg-[#0c0a09] border-t border-[#2a2622] rounded-b-3xl flex items-center justify-between gap-3 sticky bottom-0">
          {/* Quantity Selector */}
          <div className="flex items-center bg-[#1a1715] border border-[#2a2622] rounded-2xl p-1 shadow-xs">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-xl bg-[#2a2622] hover:bg-[#322d28] flex items-center justify-center text-[#d4a373] font-bold active:scale-95 transition-all"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-9 text-center font-bold text-sm text-white dir-ltr">
              {toPersianDigits(quantity)}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-xl bg-[#d4a373] text-[#1a1715] flex items-center justify-center font-bold active:scale-95 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add Button & Total Price */}
          <button
            onClick={handleAdd}
            className="flex-1 bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] p-3 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-between font-extrabold text-sm"
          >
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-[#1a1715]" />
              افزودن به سفارش
            </span>
            <span className="text-[#1a1715] font-black">
              {formatPrice(totalPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
