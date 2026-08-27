import React from 'react';
import { Category, MediaItem } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { X, Star, Calendar, Film, MessageSquare, Edit3, Trash2 } from 'lucide-react';

interface MediaDetailModalProps {
  item: MediaItem | null;
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onEdit: (item: MediaItem) => void;
  onDelete: (id: string) => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  item,
  isOpen,
  onClose,
  categories,
  onEdit,
  onDelete,
}) => {
  if (!isOpen || !item) return null;

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '시청 완료';
      case 'watching': return '시청 중';
      case 'planned': return '볼 예정';
      default: return status;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-950/40 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-[#fffcfd] border-2 border-pink-200 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#4e2f1d] to-[#3d2314] px-6 py-5 text-white flex items-center justify-between relative">
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200"></div>
          <div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {item.categoryIds.map((catId) => (
                <CategoryBadge key={catId} categoryId={catId} categories={categories} size="sm" />
              ))}
            </div>
            <h2 className="text-xl md:text-2xl font-black text-amber-100 tracking-tight">{item.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-pink-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 bg-pink-50/70 p-4 rounded-2xl border border-pink-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-pink-500" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-900/70">시청 날짜</span>
                <span className="text-sm font-semibold text-amber-950">{item.watchDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-pink-500" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-900/70">진행 상태</span>
                <span className="text-sm font-semibold text-amber-950">{getStatusText(item.status)} {item.episode && `(${item.episode})`}</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-pink-100 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900">시청 평점</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= item.rating ? 'text-amber-500 fill-amber-400' : 'text-stone-300'
                  }`}
                />
              ))}
              <span className="ml-2 font-black text-amber-900 text-base">{item.rating}.0</span>
            </div>
          </div>

          {/* Review / Thoughts */}
          <div className="bg-gradient-to-br from-pink-50/80 to-amber-50/50 p-5 rounded-2xl border border-pink-200/60 shadow-inner">
            <div className="flex items-center gap-2 mb-2 text-amber-900 font-bold text-sm">
              <MessageSquare className="w-4 h-4 text-pink-500" />
              <h4>후기 및 감상평</h4>
            </div>
            <p className="text-amber-950 text-sm whitespace-pre-wrap leading-relaxed">
              {item.review ? item.review : <span className="text-stone-400 italic">작성된 감상평이 없습니다.</span>}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-pink-50/50 border-t border-pink-100 flex items-center justify-between">
          <button
            onClick={() => {
              if (confirm(`'${item.title}' 기록을 삭제하시겠습니까?`)) {
                onDelete(item.id);
                onClose();
              }
            }}
            className="flex items-center gap-1 px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-900 rounded-xl text-sm font-semibold transition-colors"
          >
            <Trash2 className="w-4 h-4" /> 삭제
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="flex items-center gap-1 px-5 py-2 bg-gradient-to-r from-pink-400 to-rose-400 text-amber-950 font-bold rounded-xl text-sm shadow hover:from-pink-500 hover:to-rose-500 transition-all"
            >
              <Edit3 className="w-4 h-4" /> 수정
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-stone-700 hover:bg-stone-800 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
