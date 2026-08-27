import React, { useState, useMemo } from 'react';
import { Category, MediaItem } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { Search, Filter, Star, Calendar, MessageSquare, Edit3, Trash2, Film, CheckCircle, Clock } from 'lucide-react';

interface ListViewProps {
  mediaItems: MediaItem[];
  categories: Category[];
  onSelectItem: (item: MediaItem) => void;
  onEdit: (item: MediaItem) => void;
  onDelete: (id: string) => void;
}

export const ListView: React.FC<ListViewProps> = ({
  mediaItems,
  categories,
  onSelectItem,
  onEdit,
  onDelete,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'rating-desc'>('date-desc');

  const filteredItems = useMemo(() => {
    return mediaItems
      .filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.review.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || item.categoryIds.includes(selectedCategory);
        const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') {
          return new Date(b.watchDate).getTime() - new Date(b.watchDate).getTime() || b.createdAt - a.createdAt;
        } else if (sortBy === 'date-asc') {
          return new Date(a.watchDate).getTime() - new Date(b.watchDate).getTime() || a.createdAt - b.createdAt;
        } else if (sortBy === 'rating-desc') {
          return b.rating - a.rating;
        }
        return 0;
      });
  }, [mediaItems, searchQuery, selectedCategory, selectedStatus, sortBy]);

  return (
    <div className="space-y-6 mb-12 animate-fadeIn">
      {/* Search & Filter Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-pink-200/80 p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="미디어 제목 또는 후기 검색..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-pink-200 bg-pink-50/50 text-amber-950 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs font-bold text-amber-900">정렬:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3.5 py-2 rounded-2xl border border-pink-200 bg-pink-50/50 text-amber-950 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400"
            >
              <option value="date-desc">최근 시청일순</option>
              <option value="date-asc">오래된 시청일순</option>
              <option value="rating-desc">평점 높은순</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-pink-100">
          <span className="text-xs font-bold text-amber-900 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-pink-500" /> 카테고리:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-amber-950 shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-pink-50'
            }`}
          >
            전체 ({mediaItems.length})
          </button>
          {categories.map((cat) => {
            const count = mediaItems.filter((m) => m.categoryIds.includes(cat.id)).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-amber-950 shadow-xs ring-2 ring-pink-300'
                    : 'bg-stone-100 text-stone-700 hover:bg-pink-50'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-amber-900 mr-1">상태:</span>
          {[
            { id: 'all', label: '모든 상태' },
            { id: 'completed', label: '시청 완료' },
            { id: 'watching', label: '시청 중' },
            { id: 'planned', label: '볼 예정' },
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStatus(st.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedStatus === st.id
                  ? 'bg-amber-900 text-amber-100'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Media Items List Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white/80 rounded-3xl border border-pink-200 p-12 text-center shadow-lg">
          <Film className="w-12 h-12 text-pink-300 mx-auto mb-3 animate-bounce" />
          <h3 className="text-lg font-bold text-amber-950 mb-1">검색된 시청 기록이 없어요</h3>
          <p className="text-sm text-stone-500">다른 검색어명이나 카테고리를 선택해보세요.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 rounded-3xl border-2 border-pink-200/80 p-5 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-300"></div>

              <div>
                {/* Categories & Status */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.categoryIds.map((cId) => (
                      <CategoryBadge key={cId} categoryId={cId} categories={categories} size="sm" />
                    ))}
                  </div>

                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      item.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.status === 'watching'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {item.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                    {item.status === 'watching' && <Clock className="w-3 h-3" />}
                    {item.status === 'planned' && <Film className="w-3 h-3" />}
                    {item.status === 'completed' ? '완결' : item.status === 'watching' ? '시청중' : '예정'}
                    {item.episode && ` • ${item.episode}`}
                  </span>
                </div>

                {/* Title */}
                <h3
                  onClick={() => onSelectItem(item)}
                  className="text-lg font-black text-amber-950 mb-2 cursor-pointer hover:text-rose-600 transition-colors"
                >
                  {item.title}
                </h3>

                {/* Date & Rating */}
                <div className="flex items-center justify-between mb-3 text-xs text-stone-600">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-pink-500" /> {item.watchDate}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    <span className="font-bold text-amber-900">{item.rating}.0</span>
                  </div>
                </div>

                {/* Review snippet */}
                {item.review && (
                  <div className="bg-pink-50/60 p-3 rounded-2xl border border-pink-100 mb-4">
                    <p className="text-amber-950 text-xs italic line-clamp-3 leading-relaxed">
                      "{item.review}"
                    </p>
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-pink-100">
                <button
                  onClick={() => onSelectItem(item)}
                  className="text-xs font-bold text-pink-600 hover:text-pink-700 transition-colors flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> 상세보기 및 후기
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEdit(item)}
                    className="p-1.5 text-stone-500 hover:text-amber-900 hover:bg-pink-50 rounded-xl transition-colors"
                    title="수정"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`'${item.title}' 기록을 삭제하시겠습니까?`)) {
                        onDelete(item.id);
                      }
                    }}
                    className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
