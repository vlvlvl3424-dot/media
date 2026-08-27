import React, { useState, useEffect } from 'react';
import { Category, MediaItem } from '../types';
import { X, Star, Calendar, Film, Check, MessageSquare, Image as ImageIcon, Sparkles } from 'lucide-react';
import { ThumbnailPickerModal } from './ThumbnailPickerModal';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (itemData: Omit<MediaItem, 'id' | 'createdAt'>, editId?: string) => void;
  editItem?: MediaItem | null;
  categories: Category[];
  defaultDate?: string;
}

export const MediaModal: React.FC<MediaModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editItem,
  categories,
  defaultDate,
}) => {
  const [title, setTitle] = useState('');
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [watchDate, setWatchDate] = useState('');
  const [rating, setRating] = useState(5);
  const [episode, setEpisode] = useState('');
  const [status, setStatus] = useState<'completed' | 'watching' | 'planned'>('completed');
  const [review, setReview] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title);
      setCategoryIds(editItem.categoryIds);
      setWatchDate(editItem.watchDate);
      setRating(editItem.rating);
      setEpisode(editItem.episode || '');
      setStatus(editItem.status);
      setReview(editItem.review);
      setImageUrl(editItem.imageUrl || '');
    } else {
      setTitle('');
      setCategoryIds(categories.length > 0 ? [categories[0].id] : []);
      const today = defaultDate || new Date().toISOString().split('T')[0];
      setWatchDate(today);
      setRating(5);
      setEpisode('');
      setStatus('completed');
      setReview('');
      setImageUrl('');
    }
  }, [editItem, isOpen, defaultDate, categories]);

  if (!isOpen) return null;

  const handleCategoryToggle = (catId: string) => {
    if (categoryIds.includes(catId)) {
      if (categoryIds.length === 1) return;
      setCategoryIds(categoryIds.filter((id) => id !== catId));
    } else {
      setCategoryIds([...categoryIds, catId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('미디어 제목을 입력해주세요!');
      return;
    }
    if (categoryIds.length === 0) {
      alert('최소 1개의 카테고리를 선택해주세요!');
      return;
    }

    onSave(
      {
        title: title.trim(),
        categoryIds,
        watchDate,
        rating,
        episode: episode.trim(),
        status,
        review: review.trim(),
        imageUrl: imageUrl.trim(),
      },
      editItem?.id
    );
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1309]/50 backdrop-blur-sm p-4 animate-fadeIn">
        <div className="bg-[#FFF9FA] border-2 border-pink-300 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-[#2B1309] to-[#421D12] px-6 py-4 text-white flex items-center justify-between relative">
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300"></div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🍫</span>
              <h2 className="text-lg font-bold text-white">
                {editItem ? '미디어 시청 기록 수정' : '새로운 미디어 시청 기록 등록'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-pink-200 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
            {/* Title & Thumbnail Picker Button */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12]">
                  미디어 제목 <span className="text-rose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1 bg-pink-100 hover:bg-pink-200 text-[#421D12] text-xs font-bold rounded-lg border border-pink-300 shadow-2xs transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                  웹에서 썸네일 자동 검색 ✨
                </button>
              </div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 귀멸의 칼날, 세이렌, 인셉션..."
                className="w-full px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/50 text-[#2B1309] focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all font-medium text-sm"
                required
              />
            </div>

            {/* Thumbnail Preview / URL */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-pink-50/60 border border-pink-200">
              <div className="w-14 h-18 bg-stone-200 rounded-xl overflow-hidden shrink-0 border border-pink-300 flex items-center justify-center">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Thumbnail preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                ) : (
                  <ImageIcon className="w-6 h-6 text-stone-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-[11px] font-bold text-[#421D12] mb-1">포스터 썸네일 URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="썸네일 이미지 주소 (자동 검색 버튼을 사용해보세요)"
                    className="w-full px-3 py-1.5 rounded-lg border border-pink-200 bg-white text-xs text-[#2B1309] focus:outline-none focus:ring-1 focus:ring-pink-400 truncate"
                  />
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="px-2 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs rounded-lg font-bold shrink-0"
                    >
                      삭제
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Categories (Multiple Select) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1.5 flex items-center justify-between">
                <span>카테고리 (중복 선택 가능) <span className="text-rose-500">*</span></span>
                <span className="text-[11px] text-stone-500 font-normal">여러 개 체크할 수 있어요</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isSelected = categoryIds.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryToggle(cat.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-[#2B1309] border-pink-500 shadow-sm scale-105'
                          : 'bg-white text-[#421D12] border-pink-200 hover:bg-pink-50'
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full flex items-center justify-center text-[9px] ${
                          isSelected ? 'bg-[#2B1309] text-white' : 'bg-pink-200 text-transparent'
                        }`}
                      >
                        ✓
                      </span>
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date and Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" /> 시청 날짜
                </label>
                <input
                  type="date"
                  value={watchDate}
                  onChange={(e) => setWatchDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-pink-200 bg-pink-50/50 text-[#2B1309] focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all text-sm font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1 flex items-center gap-1">
                  <Film className="w-3.5 h-3.5 text-rose-500" /> 시청 상태
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-pink-200 bg-pink-50/50 text-[#2B1309] focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all text-sm font-medium"
                >
                  <option value="completed">시청 완료 (완결)</option>
                  <option value="watching">시청 중 (정주행)</option>
                  <option value="planned">볼 예정 (찜)</option>
                </select>
              </div>
            </div>

            {/* Episode and Rating Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1">
                  회차 / 시즌 정보
                </label>
                <input
                  type="text"
                  value={episode}
                  onChange={(e) => setEpisode(e.target.value)}
                  placeholder="예: 12화, 시즌 2 3화"
                  className="w-full px-3.5 py-2 rounded-xl border border-pink-200 bg-pink-50/50 text-[#2B1309] focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> 평점
                </label>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none transform hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-bold text-[#421D12]">{rating}점</span>
                </div>
              </div>
            </div>

            {/* Review / Thoughts */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1 flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-rose-500" /> 후기 및 감상평
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="이 미디어를 보고 느낀 감상이나 기억하고 싶은 명장면을 남겨보세요..."
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/50 text-[#2B1309] focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all text-sm font-medium resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-pink-100">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-[#2B1309] to-[#421D12] text-pink-200 hover:from-[#421D12] hover:to-[#2B1309] shadow-lg hover:shadow-xl transition-all border border-[#522A1E]"
              >
                {editItem ? '수정 완료' : '기록 저장'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Thumbnail Picker Popup Modal */}
      <ThumbnailPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        mediaTitle={title}
        onSelectThumbnail={(url) => setImageUrl(url)}
      />
    </>
  );
};

