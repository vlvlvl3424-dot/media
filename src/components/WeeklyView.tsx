import React, { useState } from 'react';
import { Category, MediaItem } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { ChevronLeft, ChevronRight, Plus, Star, Calendar, MessageSquare } from 'lucide-react';

interface WeeklyViewProps {
  mediaItems: MediaItem[];
  categories: Category[];
  onSelectItem: (item: MediaItem) => void;
  onAddForDate: (dateStr: string) => void;
}

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  mediaItems,
  categories,
  onSelectItem,
  onAddForDate,
}) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday
    const diff = now.getDate() - day; // Sunday of this week
    return new Date(now.setDate(diff));
  });

  const getWeekDays = (startDate: Date) => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        date: d,
        dateStr,
        dayName: ['일', '월', '화', '수', '목', '금', '토'][i],
        dayNumber: d.getDate(),
        month: d.getMonth() + 1,
      });
    }
    return days;
  };

  const weekDays = getWeekDays(currentWeekStart);

  const prevWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() - 7);
    setCurrentWeekStart(d);
  };

  const nextWeek = () => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + 7);
    setCurrentWeekStart(d);
  };

  const goToThisWeek = () => {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day;
    setCurrentWeekStart(new Date(now.setDate(diff)));
  };

  const startFormatted = `${weekDays[0].month}월 ${weekDays[0].dayNumber}일`;
  const endFormatted = `${weekDays[6].month}월 ${weekDays[6].dayNumber}일`;

  return (
    <div className="space-y-6 mb-12 animate-fadeIn">
      {/* Weekly Controls Header */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-pink-200/85 p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-100 rounded-2xl text-amber-900 border border-pink-200">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-amber-950">
              주간 시청 기록
            </h2>
            <p className="text-sm font-medium text-amber-800">
              {startFormatted} ~ {endFormatted}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToThisWeek}
            className="px-3.5 py-2 bg-pink-100 hover:bg-pink-200 text-amber-900 rounded-xl text-xs font-bold transition-colors"
          >
            이번 주
          </button>
          <button
            onClick={prevWeek}
            className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-amber-900 border border-pink-200 transition-colors"
            title="지난주"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextWeek}
            className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-amber-900 border border-pink-200 transition-colors"
            title="다음주"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 7 Days Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((wd, idx) => {
          const dayItems = mediaItems.filter((m) => m.watchDate === wd.dateStr);
          const isToday = wd.dateStr === new Date().toISOString().split('T')[0];

          return (
            <div
              key={wd.dateStr}
              className={`rounded-3xl border flex flex-col overflow-hidden transition-all ${
                isToday
                  ? 'bg-gradient-to-b from-pink-50/90 to-rose-50/80 border-pink-400 shadow-lg ring-2 ring-pink-300'
                  : 'bg-white/90 border-pink-100 hover:border-pink-300 shadow-md'
              }`}
            >
              {/* Day Header */}
              <div
                className={`p-3.5 text-center border-b ${
                  isToday
                    ? 'bg-gradient-to-r from-pink-300 to-rose-300 text-amber-950 font-black'
                    : idx === 0
                    ? 'bg-rose-50 text-rose-800 font-bold'
                    : idx === 6
                    ? 'bg-sky-50 text-sky-800 font-bold'
                    : 'bg-pink-50/50 text-amber-900 font-bold'
                }`}
              >
                <div className="text-xs uppercase">{wd.dayName요일 || `${wd.dayName}요일`}</div>
                <div className="text-lg font-black">{wd.dayNumber}</div>
              </div>

              {/* Day Body / Media Cards */}
              <div className="p-3 space-y-3 flex-1 overflow-y-auto max-h-[450px]">
                {dayItems.length === 0 ? (
                  <div className="h-32 flex flex-col items-center justify-center text-stone-400 text-xs italic text-center p-2">
                    <span>시청 기록이 없어요</span>
                    <button
                      onClick={() => onAddForDate(wd.dateStr)}
                      className="mt-2 px-3 py-1 bg-pink-100 hover:bg-pink-200 text-amber-900 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> 기록하기
                    </button>
                  </div>
                ) : (
                  dayItems.map((media) => (
                    <div
                      key={media.id}
                      onClick={() => onSelectItem(media)}
                      className="bg-white p-3 rounded-2xl border border-pink-200/70 hover:border-pink-400 shadow-xs hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex flex-wrap gap-1 mb-1.5">
                        {media.categoryIds.map((cId) => (
                          <CategoryBadge key={cId} categoryId={cId} categories={categories} size="sm" />
                        ))}
                      </div>

                      <h4 className="font-bold text-amber-950 text-xs mb-1 group-hover:text-rose-600 transition-colors line-clamp-2">
                        {media.title}
                      </h4>

                      <div className="flex items-center justify-between text-[11px] text-stone-600 mt-2 pt-2 border-t border-pink-50">
                        <span className="flex items-center text-amber-600 font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400 mr-0.5" /> {media.rating}
                        </span>
                        {media.review && <MessageSquare className="w-3 h-3 text-pink-400" />}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Add button at bottom of day column */}
              <div className="p-2.5 bg-pink-50/40 border-t border-pink-100 text-center">
                <button
                  onClick={() => onAddForDate(wd.dateStr)}
                  className="w-full py-1.5 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-amber-950 text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" /> 기록 추가
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
