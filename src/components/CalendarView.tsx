import React, { useState } from 'react';
import { Category, MediaItem } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { ChevronLeft, ChevronRight, Plus, Star } from 'lucide-react';

interface CalendarViewProps {
  mediaItems: MediaItem[];
  categories: Category[];
  onSelectItem: (item: MediaItem) => void;
  onAddForDate: (dateStr: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  mediaItems,
  categories,
  onSelectItem,
  onAddForDate,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11

  // First day of month
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDayOfWeek = firstDayOfMonth.getDay(); // 0 (Sun) to 6 (Sat)

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Build calendar grid days
  const calendarDays = [];
  // Padding for previous month
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push({ day: null, dateStr: '' });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const monthStr = String(month + 1).padStart(2, '0');
    const dayStr = String(d).padStart(2, '0');
    const dateStr = `${year}-${monthStr}-${dayStr}`;
    calendarDays.push({ day: d, dateStr });
  }

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-pink-200/80 shadow-xl overflow-hidden p-6 mb-12">
      {/* Calendar Header Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-pink-100">
        <div className="flex items-center gap-3">
          <h2 className="text-xl md:text-2xl font-black text-amber-950">
            {year}년 {month + 1}월
          </h2>
          <button
            onClick={goToToday}
            className="px-3 py-1 bg-pink-100 hover:bg-pink-200 text-amber-900 rounded-xl text-xs font-bold transition-colors"
          >
            오늘
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-amber-900 border border-pink-200 transition-colors"
            title="이전 달"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-amber-900 border border-pink-200 transition-colors"
            title="다음 달"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Weekdays header */}
      <div className="grid grid-cols-7 gap-2 mb-2 text-center">
        {weekdays.map((w, idx) => (
          <div
            key={w}
            className={`text-xs font-black py-1.5 uppercase ${
              idx === 0 ? 'text-rose-500' : idx === 6 ? 'text-sky-600' : 'text-amber-900'
            }`}
          >
            {w}
          </div>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((item, index) => {
          if (!item.day) {
            return <div key={`empty-${index}`} className="min-h-[100px] bg-pink-50/20 rounded-2xl border border-transparent"></div>;
          }

          const dayItems = mediaItems.filter((m) => m.watchDate === item.dateStr);
          const isToday =
            item.dateStr === new Date().toISOString().split('T')[0];

          return (
            <div
              key={item.dateStr}
              className={`min-h-[110px] p-2 rounded-2xl border flex flex-col justify-between transition-all group relative ${
                isToday
                  ? 'bg-gradient-to-br from-pink-50 to-rose-50 border-pink-400 shadow-sm ring-2 ring-pink-300/50'
                  : 'bg-white/80 hover:bg-pink-50/40 border-pink-100 hover:border-pink-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                    isToday ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-amber-950 font-black' : 'text-amber-900'
                  }`}
                >
                  {item.day}
                </span>

                <button
                  onClick={() => onAddForDate(item.dateStr)}
                  className="w-6 h-6 rounded-lg bg-pink-100/60 hover:bg-pink-200 text-amber-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  title="이 날짜에 기록 추가"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Items for this day */}
              <div className="space-y-1 overflow-y-auto max-h-[80px] flex-1 pr-0.5">
                {dayItems.map((media) => (
                  <div
                    key={media.id}
                    onClick={() => onSelectItem(media)}
                    className="p-1.5 rounded-xl bg-gradient-to-r from-pink-100/70 to-rose-100/50 hover:from-pink-200 hover:to-rose-200 border border-pink-200/60 text-amber-950 text-xs cursor-pointer shadow-2xs transition-all transform hover:scale-[1.02]"
                    title={`${media.title} (평점: ${media.rating}점)`}
                  >
                    <div className="font-bold truncate text-[11px] flex items-center justify-between">
                      <span className="truncate">{media.title}</span>
                      <span className="flex items-center text-amber-600 text-[10px] ml-1">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400 inline" /> {media.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
