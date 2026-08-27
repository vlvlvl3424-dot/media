import React, { useState } from 'react';
import { X, Search, Sparkles, Image as ImageIcon, Check } from 'lucide-react';

interface ThumbnailPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  mediaTitle: string;
  onSelectThumbnail: (url: string) => void;
}

export const ThumbnailPickerModal: React.FC<ThumbnailPickerModalProps> = ({
  isOpen,
  onClose,
  mediaTitle,
  onSelectThumbnail,
}) => {
  const [searchQuery, setSearchQuery] = useState(mediaTitle || '');
  const [posters, setPosters] = useState<{ title: string; imageUrl: string; source: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [selectedUrl, setSelectedUrl] = useState('');

  // Auto fetch when opened if title is present
  React.useEffect(() => {
    if (isOpen) {
      setSearchQuery(mediaTitle || '');
      if (mediaTitle) {
        fetchPosters(mediaTitle);
      } else {
        setPosters([]);
      }
      setSelectedUrl('');
      setCustomUrl('');
    }
  }, [isOpen, mediaTitle]);

  const fetchPosters = async (queryToSearch: string) => {
    if (!queryToSearch.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/search-posters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: queryToSearch.trim() }),
      });
      const data = await res.json();
      if (data && data.posters) {
        setPosters(data.posters);
      } else {
        setPosters([]);
      }
    } catch (err) {
      console.error('Failed to fetch posters:', err);
      setPosters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPosters(searchQuery);
  };

  const handleConfirm = () => {
    if (selectedUrl) {
      onSelectThumbnail(selectedUrl);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1309]/60 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-[#FFF9FA] border-2 border-pink-300 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#2B1309] to-[#421D12] px-6 py-4 text-[#FFD1DC] flex items-center justify-between relative">
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300"></div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-pink-400/20 flex items-center justify-center text-pink-300">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <h2 className="text-lg font-black tracking-tight text-white">
              웹 썸네일 자동 검색 & 선택기
            </h2>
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
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="검색할 미디어 제목 (예: 주술회전, 인셉션...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-pink-200 bg-white text-[#2B1309] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-xs"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-[#421D12] hover:bg-[#2B1309] text-pink-200 font-bold rounded-xl text-sm transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-pink-300 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Search className="w-4 h-4" />
              )}
              검색하기
            </button>
          </form>

          {/* Results Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold uppercase tracking-wider text-[#421D12]">
                추천 포스터 & 썸네일 목록 ({posters.length})
              </label>
              <span className="text-[11px] text-stone-500">원하는 이미지를 클릭하세요</span>
            </div>

            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-semibold text-stone-600">웹에서 포스터 이미지를 탐색 중입니다...</p>
              </div>
            ) : posters.length === 0 ? (
              <div className="py-12 text-center bg-pink-50/50 rounded-2xl border border-pink-200">
                <ImageIcon className="w-10 h-10 text-pink-300 mx-auto mb-2" />
                <p className="text-xs font-bold text-[#421D12]">검색된 썸네일이 없습니다.</p>
                <p className="text-[11px] text-stone-500 mt-1">직접 이미지 URL을 아래에 입력하실 수 있습니다.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {posters.map((poster, idx) => {
                  const isSelected = selectedUrl === poster.imageUrl;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedUrl(poster.imageUrl)}
                      className={`group relative rounded-2xl overflow-hidden border-2 cursor-pointer transition-all bg-white shadow-sm flex flex-col ${
                        isSelected
                          ? 'border-rose-500 ring-4 ring-rose-400/30 scale-102'
                          : 'border-pink-200/80 hover:border-pink-400 hover:shadow-md'
                      }`}
                    >
                      <div className="aspect-[3/4] w-full bg-stone-100 overflow-hidden relative">
                        <img
                          src={poster.imageUrl}
                          alt={poster.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80';
                          }}
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-rose-500/20 backdrop-blur-[2px] flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg">
                              <Check className="w-5 h-5 stroke-[3]" />
                            </div>
                          </div>
                        )}
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-[10px] text-white font-medium backdrop-blur-xs">
                          {poster.source || 'Web'}
                        </span>
                      </div>
                      <div className="p-2.5 bg-white flex-1 flex flex-col justify-between">
                        <p className="text-[11px] font-bold text-[#2B1309] line-clamp-2">
                          {poster.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Custom URL Input */}
          <div className="pt-2 border-t border-pink-200">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#421D12] mb-1.5">
              직접 이미지 URL 입력하기
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={customUrl}
                onChange={(e) => {
                  setCustomUrl(e.target.value);
                  setSelectedUrl(e.target.value);
                }}
                placeholder="https://example.com/poster.jpg"
                className="w-full px-3.5 py-2 rounded-xl border border-pink-200 bg-white text-[#2B1309] text-xs focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-pink-200 flex items-center justify-between">
          <p className="text-xs text-stone-500">
            {selectedUrl ? '선택된 이미지가 있습니다 ✨' : '포스터를 선택하거나 URL을 입력하세요.'}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100 transition-colors"
            >
              취소
            </button>
            <button
              type="button"
              disabled={!selectedUrl}
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#421D12] text-pink-200 hover:bg-[#2B1309] disabled:opacity-50 transition-all shadow-md"
            >
              이 썸네일 사용하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
