import React from 'react';
import { Utensils, Flame, ShoppingBag, Grid, Coffee, SlidersHorizontal } from 'lucide-react';
import { toPersianDigits } from '../utils/persianUtils';

export type TabType = 'menu' | 'offers' | 'cart' | 'more';

interface BottomNavBarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  cartCount: number;
  offersCount: number;
  onOpenCart: () => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  offersCount,
  onOpenCart
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#1a1715]/95 backdrop-blur-md text-[#e5d5c0] border-t border-[#2a2622] shadow-2xl">
      <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-around">
        {/* Menu Tab */}
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-2xl transition-all relative ${
            activeTab === 'menu'
              ? 'text-[#d4a373] font-extrabold scale-105'
              : 'text-[#e5d5c0]/60 hover:text-[#e5d5c0]'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${activeTab === 'menu' ? 'bg-[#2a2622] text-[#d4a373]' : ''}`}>
            <Coffee className="w-5 h-5" />
          </div>
          <span className="text-[11px] leading-none">منو</span>
          {activeTab === 'menu' && (
            <span className="w-1.5 h-1.5 bg-[#d4a373] rounded-full absolute -bottom-1"></span>
          )}
        </button>

        {/* Offers Tab */}
        <button
          onClick={() => setActiveTab('offers')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-2xl transition-all relative ${
            activeTab === 'offers'
              ? 'text-rose-400 font-extrabold scale-105'
              : 'text-[#e5d5c0]/60 hover:text-[#e5d5c0]'
          }`}
        >
          <div className={`p-1.5 rounded-xl relative ${activeTab === 'offers' ? 'bg-[#2a2622] text-rose-400' : ''}`}>
            <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
            {offersCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {toPersianDigits(offersCount)}
              </span>
            )}
          </div>
          <span className="text-[11px] leading-none">آفرها</span>
          {activeTab === 'offers' && (
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full absolute -bottom-1"></span>
          )}
        </button>

        {/* Cart Tab / Drawer Launcher */}
        <button
          onClick={onOpenCart}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-2xl transition-all relative ${
            activeTab === 'cart'
              ? 'text-[#d4a373] font-extrabold scale-105'
              : 'text-[#e5d5c0]/60 hover:text-[#e5d5c0]'
          }`}
        >
          <div className="p-1.5 rounded-xl bg-[#d4a373] text-[#1a1715] shadow-md relative font-bold">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white font-black text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-[#1a1715] shadow-md animate-bounce">
                {toPersianDigits(cartCount)}
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-[#d4a373] leading-none">سفارش</span>
        </button>

        {/* More Tab */}
        <button
          onClick={() => setActiveTab('more')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-2xl transition-all relative ${
            activeTab === 'more'
              ? 'text-[#d4a373] font-extrabold scale-105'
              : 'text-[#e5d5c0]/60 hover:text-[#e5d5c0]'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${activeTab === 'more' ? 'bg-[#2a2622] text-[#d4a373]' : ''}`}>
            <Grid className="w-5 h-5" />
          </div>
          <span className="text-[11px] leading-none">بیشتر</span>
          {activeTab === 'more' && (
            <span className="w-1.5 h-1.5 bg-[#d4a373] rounded-full absolute -bottom-1"></span>
          )}
        </button>
      </div>
    </nav>
  );
};
