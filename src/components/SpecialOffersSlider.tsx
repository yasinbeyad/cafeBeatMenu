import React, { useRef, useState, useEffect } from 'react';
import { Flame, Clock, Tag, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { toPersianDigits } from '../utils/persianUtils';

interface SpecialOffersSliderProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, e: React.MouseEvent) => void;
}

export const SpecialOffersSlider: React.FC<SpecialOffersSliderProps> = ({
  products,
  onSelectProduct,
  onQuickAdd
}) => {
  const offerProducts = products.filter((p) => p.isOffer || (p.discountPrice && p.discountPrice < p.price));
  const sliderRef = useRef<HTMLDivElement>(null);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (offerProducts.length === 0) return null;

  return (
    <section className="my-6 mx-3 p-4 rounded-3xl bg-[#1a1715] text-[#e5d5c0] shadow-2xl border border-[#2a2622] relative overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute -top-12 -left-12 w-40 h-40 bg-[#d4a373]/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-rose-500/10 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header with Title & Live Countdown Timer */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 mb-3 border-b border-[#2a2622]">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-[#2a2622] border border-[#3d3832] flex items-center justify-center text-[#d4a373] shadow-md animate-bounce">
            <Flame className="w-5 h-5 text-rose-500 fill-rose-500" />
          </div>
          <div>
            <h2 className="font-extrabold text-base text-white flex items-center gap-2">
              آفرهای ویژه و پیشنهادهای شگفت‌انگیز
              <span className="text-[10px] bg-rose-600 text-white font-bold px-2 py-0.5 rounded-full shadow-xs">
                ویژه امروز
              </span>
            </h2>
            <p className="text-[11px] text-[#d4a373] font-medium mt-0.5">
              محصولات منتخب با تخفیف ویژه برای مشتریان کافه
            </p>
          </div>
        </div>

        {/* Countdown Box */}
        <div className="flex items-center gap-2">
          <div className="bg-[#0c0a09] border border-[#2a2622] px-3 py-1.5 rounded-2xl flex items-center gap-2 text-xs shadow-inner">
            <Clock className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="text-[11px] text-[#e5d5c0]/70 font-medium">زمان باقی‌مانده:</span>
            <div className="flex items-center gap-1 font-mono font-bold text-[#d4a373] dir-ltr text-xs">
              <span className="bg-[#1a1715] px-1.5 py-0.5 rounded border border-[#2a2622]">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              :
              <span className="bg-[#1a1715] px-1.5 py-0.5 rounded border border-[#2a2622]">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              :
              <span className="bg-[#1a1715] px-1.5 py-0.5 rounded border border-[#2a2622] text-rose-400">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Controls for Desktop */}
          <div className="hidden sm:flex items-center gap-1 mr-1">
            <button
              onClick={() => scroll('right')}
              className="p-1.5 bg-[#2a2622] hover:bg-[#322d28] text-[#d4a373] rounded-xl border border-[#3d3832] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('left')}
              className="p-1.5 bg-[#2a2622] hover:bg-[#322d28] text-[#d4a373] rounded-xl border border-[#3d3832] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Offers Horizontal Slider */}
      <div
        ref={sliderRef}
        className="relative z-10 flex items-stretch gap-3.5 overflow-x-auto no-scrollbar py-2 px-1 snap-x scroll-smooth"
      >
        {offerProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onSelectProduct}
            onQuickAdd={onQuickAdd}
            layout="slider"
          />
        ))}
      </div>
    </section>
  );
};
