import React, { useState } from 'react';
import { X, Bell, CheckCircle, CupSoda, Receipt, Sparkles, HelpCircle } from 'lucide-react';
import { CafeInfo } from '../types';
import { toPersianDigits } from '../utils/persianUtils';

interface WaiterCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber: number;
  setTableNumber: (num: number) => void;
  cafeInfo: CafeInfo;
}

const REASONS = [
  { id: 'bill', title: 'درخواست صورت‌حساب 🧾', icon: Receipt },
  { id: 'water', title: 'آب آشامیدنی / لیوان 🥛', icon: CupSoda },
  { id: 'clean', title: 'پاک‌سازی و تنظیف میز 🧹', icon: Sparkles },
  { id: 'help', title: 'راهنمایی و سوال درباره منو 📜', icon: HelpCircle }
];

export const WaiterCallModal: React.FC<WaiterCallModalProps> = ({
  isOpen,
  onClose,
  tableNumber,
  setTableNumber,
  cafeInfo
}) => {
  if (!isOpen) return null;

  const [selectedReason, setSelectedReason] = useState('bill');
  const [isCalled, setIsCalled] = useState(false);

  const handleCall = () => {
    setIsCalled(true);
    setTimeout(() => {
      setIsCalled(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0a09]/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div
        className="bg-[#1a1715] text-[#e5d5c0] w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-[#2a2622] space-y-4 relative animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 bg-[#2a2622] hover:bg-[#322d28] text-[#d4a373] rounded-full border border-[#3d3832]"
        >
          <X className="w-4 h-4" />
        </button>

        {isCalled ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-[#2a2622] text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold text-white text-base">
              پیام شما به گارسون ارسال شد!
            </h3>
            <p className="text-xs text-[#e5d5c0]/70">
              گارسون کافه تا چند لحظه دیگر به <span className="font-bold text-[#d4a373]">میز شماره {toPersianDigits(tableNumber)}</span> مراجعه خواهد کرد.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center gap-2.5 pt-1">
              <div className="w-10 h-10 rounded-2xl bg-[#2a2622] text-[#d4a373] border border-[#3d3832] flex items-center justify-center shadow-md">
                <Bell className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-sm">
                  درخواست فراخوانی گارسون
                </h3>
                <p className="text-[11px] text-[#e5d5c0]/60">
                  لطفاً علت درخواست خود را مشخص کنید
                </p>
              </div>
            </div>

            {/* Table Selection */}
            <div className="bg-[#2a2622] p-3 rounded-2xl border border-[#3d3832] flex items-center justify-between text-xs">
              <span className="font-bold text-white">شماره میز شما:</span>
              <select
                value={tableNumber}
                onChange={(e) => setTableNumber(Number(e.target.value))}
                className="bg-[#0c0a09] font-extrabold text-[#d4a373] border border-[#3d3832] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
              >
                {Array.from({ length: cafeInfo.tableCount }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num} className="bg-[#1a1715] text-[#e5d5c0]">
                    میز شماره {toPersianDigits(num)}
                  </option>
                ))}
              </select>
            </div>

            {/* Reason Cards */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-[#e5d5c0]/80 block">
                موضوع درخواست:
              </label>
              {REASONS.map((reason) => {
                const isSelected = selectedReason === reason.id;
                return (
                  <button
                    key={reason.id}
                    type="button"
                    onClick={() => setSelectedReason(reason.id)}
                    className={`w-full p-2.5 rounded-xl border text-xs font-bold text-right transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#d4a373] text-[#1a1715] border-[#d4a373] shadow-sm'
                        : 'bg-[#2a2622] text-[#e5d5c0] border-[#3d3832] hover:bg-[#322d28]'
                    }`}
                  >
                    <span>{reason.title}</span>
                    {isSelected && <span className="text-[#1a1715] font-black">✓</span>}
                  </button>
                );
              })}
            </div>

            {/* Call Action Button */}
            <button
              onClick={handleCall}
              className="w-full bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] font-extrabold py-3 rounded-2xl shadow-md active:scale-95 transition-all text-xs flex items-center justify-center gap-2"
            >
              <Bell className="w-4 h-4" />
              <span>ارسال درخواست فراخوانی</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
