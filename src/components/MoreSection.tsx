import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Instagram,
  Bell,
  MessageSquare,
  Coffee,
  Heart,
  Share2,
  Sparkles
} from 'lucide-react';
import { CafeInfo } from '../types';
import { toPersianDigits } from '../utils/persianUtils';

interface MoreSectionProps {
  cafeInfo: CafeInfo;
  onOpenWaiterModal: () => void;
}

export const MoreSection: React.FC<MoreSectionProps> = ({
  cafeInfo,
  onOpenWaiterModal
}) => {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [feedback, setFeedback] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedback('');
      setSenderName('');
      setSenderPhone('');
      setFeedbackSent(false);
    }, 3000);
  };

  return (
    <div className="p-4 space-y-4 max-w-md mx-auto pb-24 text-[#e5d5c0]">
      {/* Cafe Header Card */}
      <div className="bg-[#1a1715] text-[#e5d5c0] p-5 rounded-3xl shadow-xl border border-[#2a2622] space-y-3 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#d4a373]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#d4a373] text-[#1a1715] flex items-center justify-center text-3xl font-bold shadow-lg">
            ☕️
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">
              {cafeInfo.name}
            </h2>
            <p className="text-xs text-[#d4a373] font-light mt-0.5">
              {cafeInfo.tagline}
            </p>
          </div>
        </div>

        {/* Call Waiter Quick Action */}
        <button
          onClick={onOpenWaiterModal}
          className="w-full mt-2 bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] font-extrabold py-2.5 rounded-2xl shadow-md active:scale-95 transition-all text-xs flex items-center justify-center gap-2"
        >
          <Bell className="w-4 h-4 animate-bounce" />
          <span>فراخوانی گارسون و سرویس‌دهی میز</span>
        </button>
      </div>

      {/* Info Details Grid */}
      <div className="bg-[#1a1715] p-4 rounded-3xl border border-[#2a2622] shadow-xs space-y-3.5 text-xs">
        <h3 className="font-extrabold text-white border-b border-[#2a2622] pb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#d4a373]" />
          اطلاعات و ساعت کاری
        </h3>

        {/* Working Hours */}
        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-[#d4a373] flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white block">ساعت پذیرایی:</span>
            <span className="text-[#e5d5c0]/70 font-light">{cafeInfo.workingHours}</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white block">نشانی کافه:</span>
            <span className="text-[#e5d5c0]/70 font-light leading-relaxed">{cafeInfo.address}</span>
          </div>
        </div>

        {/* Telephone */}
        <div className="flex items-center gap-3">
          <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <div>
            <span className="font-bold text-white ml-2">تلفن رزرو:</span>
            <a href={`tel:${cafeInfo.phone}`} className="text-[#d4a373] font-mono font-bold hover:underline">
              {cafeInfo.phone}
            </a>
          </div>
        </div>

        {/* Social Link */}
        <div className="flex items-center gap-3 pt-1 border-t border-[#2a2622]">
          <Instagram className="w-4 h-4 text-pink-400 flex-shrink-0" />
          <div>
            <span className="font-bold text-white ml-2">اینستاگرام:</span>
            <span className="text-[#e5d5c0]/70 font-mono">{cafeInfo.instagram}</span>
          </div>
        </div>
      </div>

      {/* Customer Feedback Section */}
      <div className="bg-[#1a1715] p-4 rounded-3xl border border-[#2a2622] shadow-xs space-y-3 text-xs">
        <h3 className="font-extrabold text-white flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-[#d4a373]" />
          نظرات و پیشنهادات شما
        </h3>

        {feedbackSent ? (
          <div className="p-3 bg-[#2a2622] text-emerald-400 rounded-2xl border border-emerald-500/30 text-center font-bold">
            با تشکر! نظر شما با موفقیت برای مدیریت کافه ارسال شد. 🙏
          </div>
        ) : (
          <form onSubmit={handleSendFeedback} className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="نام شما (اختیاری)"
                className="w-full bg-[#0c0a09] text-white placeholder-[#e5d5c0]/40 p-2.5 rounded-xl border border-[#2a2622] focus:outline-none focus:border-[#d4a373] text-xs"
              />
              <input
                type="tel"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="شماره تماس (اختیاری)"
                className="w-full bg-[#0c0a09] text-white placeholder-[#e5d5c0]/40 p-2.5 rounded-xl border border-[#2a2622] focus:outline-none focus:border-[#d4a373] text-xs"
              />
            </div>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="پیشنهاد، انتقاد یا تجربه شما از حضور در کافه..."
              className="w-full bg-[#0c0a09] text-white placeholder-[#e5d5c0]/40 p-3 rounded-2xl border border-[#2a2622] focus:outline-none focus:border-[#d4a373] min-h-[80px]"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-[#d4a373] hover:bg-[#c29263] text-[#1a1715] font-extrabold py-2.5 rounded-xl shadow-xs active:scale-95 transition-all text-xs"
            >
              ارسال نظر به مدیریت
            </button>
          </form>
        )}
      </div>

      {/* Footer Branding */}
      <div className="text-center py-2 text-[11px] text-[#e5d5c0]/40 font-light">
        منوی دیجیتال کافه • طراحی شده برای موبایل
      </div>
    </div>
  );
};
