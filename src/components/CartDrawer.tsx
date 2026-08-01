import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, ArrowRight, Utensils } from 'lucide-react';
import { CartItem, CafeInfo } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persianUtils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  tableNumber: number;
  setTableNumber: (num: number) => void;
  cafeInfo: CafeInfo;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  tableNumber,
  setTableNumber,
  cafeInfo
}) => {
  if (!isOpen) return null;

  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [orderNote, setOrderNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const serviceFee = orderType === 'dine-in' ? 0 : 0; // Free service fee
  const grandTotal = subtotal + serviceFee;

  const handleConfirmOrder = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderCode(String(randomCode));
    setIsSubmitted(true);
  };

  const handleReset = () => {
    onClearCart();
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0c0a09]/80 backdrop-blur-sm p-0 sm:p-4">
      <div
        className="bg-[#1a1715] text-[#e5d5c0] w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl flex flex-col justify-between border border-[#2a2622]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-[#1a1715] text-[#e5d5c0] rounded-t-3xl flex items-center justify-between sticky top-0 z-10 border-b border-[#2a2622]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#d4a373]" />
            <h2 className="font-extrabold text-base text-white">
              سفارش من ({toPersianDigits(cartItems.length)} آیتم)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-[#2a2622] hover:bg-[#322d28] rounded-full text-[#d4a373] transition-colors border border-[#3d3832]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {isSubmitted ? (
          /* Success Screen */
          <div className="p-6 text-center space-y-4 my-auto">
            <div className="w-16 h-16 bg-[#2a2622] text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                سفارش شما با موفقیت ثبت شد!
              </h3>
              <p className="text-xs text-[#e5d5c0]/70 mt-1">
                کد پیگیری سفارش شما: <span className="font-bold text-[#d4a373] text-sm">{toPersianDigits(orderCode)}#</span>
              </p>
            </div>

            <div className="bg-[#2a2622] p-4 rounded-2xl border border-[#3d3832] text-right space-y-2 text-xs">
              <div className="flex justify-between border-b border-[#3d3832] pb-1.5">
                <span className="text-[#e5d5c0]/60">شماره میز / نوع:</span>
                <span className="font-bold text-[#d4a373]">
                  {orderType === 'dine-in' ? `میز ${toPersianDigits(tableNumber)} (حضوری)` : 'بیرون‌بر'}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#3d3832] pb-1.5">
                <span className="text-[#e5d5c0]/60">مبلغ کل قابل پرداخت:</span>
                <span className="font-bold text-emerald-400">{formatPrice(grandTotal)}</span>
              </div>
              <p className="text-[11px] text-[#d4a373] font-medium text-center pt-1">
                سفارش شما تحویل بارستا شد و تا چند دقیقه دیگر آماده سرو خواهد شد ☕️
              </p>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-[#d4a373] text-[#1a1715] font-extrabold py-3 rounded-2xl shadow-md hover:bg-[#c29263] transition-all text-xs"
            >
              متوجه شدم و بازگشت به منو
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="p-12 text-center my-auto space-y-3">
            <div className="w-16 h-16 bg-[#2a2622] text-[#d4a373] border border-[#3d3832] rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8 opacity-60" />
            </div>
            <h3 className="font-bold text-white text-sm">
              سبد سفارش شما هنوز خالی است!
            </h3>
            <p className="text-xs text-[#e5d5c0]/60 max-w-xs mx-auto">
              از میان نوشیدنی‌ها، کیک‌ها و خوراکی‌های خوش‌طعم منو، آیتم‌های موردعلاقتان را اضافه کنید.
            </p>
            <button
              onClick={onClose}
              className="mt-2 bg-[#d4a373] text-[#1a1715] px-5 py-2.5 rounded-xl font-bold text-xs shadow-md"
            >
              مشاهده محصولات منو
            </button>
          </div>
        ) : (
          /* Active Cart Items List */
          <div className="p-4 space-y-4 flex-1">
            {/* Table & Order Type Selector */}
            <div className="bg-[#2a2622] p-3 rounded-2xl border border-[#3d3832] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">نوع سفارش:</span>
                <div className="flex bg-[#0c0a09] p-0.5 rounded-xl text-[11px] border border-[#2a2622]">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      orderType === 'dine-in'
                        ? 'bg-[#d4a373] text-[#1a1715] shadow-xs'
                        : 'text-[#e5d5c0]/60'
                    }`}
                  >
                    سرو روی میز ☕️
                  </button>
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-[#d4a373] text-[#1a1715] shadow-xs'
                        : 'text-[#e5d5c0]/60'
                    }`}
                  >
                    بیرون‌بر 🛍️
                  </button>
                </div>
              </div>

              {orderType === 'dine-in' && (
                <div className="flex items-center justify-between text-xs pt-2 border-t border-[#3d3832]">
                  <span className="text-[#e5d5c0]/70">انتخاب شماره میز شما:</span>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(Number(e.target.value))}
                    className="bg-[#0c0a09] border border-[#3d3832] font-bold text-[#d4a373] rounded-xl px-3 py-1 text-xs focus:outline-none"
                  >
                    {Array.from({ length: cafeInfo.tableCount }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num} className="bg-[#1a1715] text-[#e5d5c0]">
                        میز شماره {toPersianDigits(num)}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Cart Items List */}
            <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar pr-1">
              {cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#2a2622] p-3 rounded-2xl border border-[#3d3832] shadow-xs flex items-center gap-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover bg-[#0c0a09] flex-shrink-0 opacity-90"
                  />
                  <div className="flex-1 text-right">
                    <h4 className="font-bold text-xs text-white line-clamp-1">
                      {item.product.name}
                    </h4>
                    {item.itemNote && (
                      <p className="text-[10px] text-[#e5d5c0]/60 font-light mt-0.5 line-clamp-1">
                        {item.itemNote}
                      </p>
                    )}
                    <span className="text-xs font-black text-[#d4a373] mt-1 block">
                      {formatPrice(item.totalPrice)}
                    </span>
                  </div>

                  {/* Quantity Control */}
                  <div className="flex items-center bg-[#0c0a09] rounded-xl p-1 border border-[#3d3832]">
                    <button
                      onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                      className="w-6 h-6 rounded-lg bg-[#2a2622] flex items-center justify-center text-[#d4a373] shadow-xs"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-white dir-ltr">
                      {toPersianDigits(item.quantity)}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                      className="w-6 h-6 rounded-lg bg-[#d4a373] text-[#1a1715] flex items-center justify-center shadow-xs font-bold"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="text-[#e5d5c0]/50 hover:text-rose-400 p-1"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Note Input */}
            <div>
              <input
                type="text"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="توضیحات کلی برای سفارش (مثلاً: نی اضافه بگذارید)..."
                className="w-full bg-[#0c0a09] text-white placeholder-[#e5d5c0]/40 text-xs rounded-xl p-2.5 border border-[#2a2622] focus:outline-none focus:border-[#d4a373]"
              />
            </div>

            {/* Price Summary */}
            <div className="bg-[#2a2622] p-3 rounded-2xl border border-[#3d3832] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#e5d5c0]/70">
                <span>جمع کل سفارش:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between font-extrabold text-white pt-1.5 border-t border-[#3d3832] text-sm">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-[#d4a373]">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer Submit */}
        {!isSubmitted && cartItems.length > 0 && (
          <div className="p-4 bg-[#0c0a09] border-t border-[#2a2622] rounded-b-3xl sticky bottom-0">
            <button
              onClick={handleConfirmOrder}
              className="w-full bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] py-3 rounded-2xl font-extrabold shadow-lg active:scale-95 transition-all text-xs flex items-center justify-center gap-2"
            >
              <span>ثبت و ارسال سفارش به بارستا</span>
              <ArrowRight className="w-4 h-4 text-[#1a1715] rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
