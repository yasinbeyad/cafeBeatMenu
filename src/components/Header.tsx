import React from 'react';
import { Search, Bell, Flame } from 'lucide-react';
import { CafeInfo } from '../types';
import { toPersianDigits } from '../utils/persianUtils';

interface HeaderProps {
  cafeInfo: CafeInfo;
  tableNumber: number;
  setTableNumber: (num: number) => void;
  onOpenWaiterModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showOnlyOffers: boolean;
  setShowOnlyOffers: (val: boolean) => void;
  favoriteCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  cafeInfo,
  tableNumber,
  setTableNumber,
  onOpenWaiterModal,
  searchQuery,
  setSearchQuery,
  showOnlyOffers,
  setShowOnlyOffers,
  favoriteCount
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#1a1715]/95 backdrop-blur-md text-[#e5d5c0] shadow-lg border-b border-[#2a2622]">
      {/* Top Bar with Cafe Brand & Call Waiter */}
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#2a2622] text-[#d4a373] border border-[#3d3832] flex items-center justify-center text-xl shadow-inner transform -rotate-3 hover:rotate-0 transition-transform">
            ☕️
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
              {cafeInfo.name}
            </h1>
            <p className="text-[11px] text-[#d4a373]/90 font-medium truncate max-w-[170px]">
              {cafeInfo.tagline}
            </p>
          </div>
        </div>

        {/* Table Badge & Waiter Call Button */}
        <div className="flex items-center gap-2">
          {/* Table selector trigger */}
          <div className="bg-[#2a2622] border border-[#3d3832] rounded-xl px-2.5 py-1 text-xs text-[#e5d5c0] flex items-center gap-1">
            <span className="text-[10px] text-[#d4a373]">میز:</span>
            <select
              value={tableNumber}
              onChange={(e) => setTableNumber(Number(e.target.value))}
              className="bg-transparent font-bold text-white focus:outline-none cursor-pointer"
            >
              {Array.from({ length: cafeInfo.tableCount }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num} className="bg-[#1a1715] text-[#e5d5c0]">
                  {toPersianDigits(num)}
                </option>
              ))}
            </select>
          </div>

          {/* Call Waiter */}
          <button
            onClick={onOpenWaiterModal}
            className="bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] p-2.5 rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center relative group font-bold"
            title="فراخوانی گارسون"
          >
            <Bell className="w-4 h-4 animate-bounce" />
            <span className="absolute -bottom-7 right-1/2 translate-x-1/2 bg-[#0c0a09] text-[#d4a373] text-[10px] py-0.5 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md border border-[#2a2622]">
              گارسون
            </span>
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="max-w-md mx-auto px-4 pb-3">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 absolute right-3 text-[#d4a373] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی اسپرسو، آیس لاته، چیزکیک..."
            className="w-full bg-[#2a2622] text-white placeholder-stone-400 text-xs rounded-xl pr-9 pl-9 py-2.5 border border-[#3d3832] focus:outline-none focus:border-[#d4a373] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3 text-[#d4a373] hover:text-white text-xs bg-[#1a1715] rounded-full w-4 h-4 flex items-center justify-center"
            >
              ✕
            </button>
          )}
        </div>

        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 mt-2.5 overflow-x-auto no-scrollbar text-[11px]">
          <button
            onClick={() => setShowOnlyOffers(!showOnlyOffers)}
            className={`px-3 py-1 rounded-full flex items-center gap-1.5 whitespace-nowrap transition-all border ${
              showOnlyOffers
                ? 'bg-rose-600 text-white border-rose-500 shadow-sm'
                : 'bg-[#2a2622] text-[#e5d5c0] border border-[#3d3832] hover:bg-[#322d28]'
            }`}
          >
            <Flame className={`w-3.5 h-3.5 ${showOnlyOffers ? 'text-amber-200 animate-pulse' : 'text-rose-400'}`} />
            <span>فقط تخفیف‌دارها</span>
          </button>
        </div>
      </div>
    </header>
  );
};
