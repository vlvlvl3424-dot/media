import React, { useState, useEffect } from 'react';
import { Category, MediaItem, ViewMode } from './types';
import { INITIAL_CATEGORIES, INITIAL_MEDIA_ITEMS } from './data/initialData';
import { Header } from './components/Header';
import { CalendarView } from './components/CalendarView';
import { WeeklyView } from './components/WeeklyView';
import { ListView } from './components/ListView';
import { MediaModal } from './components/MediaModal';
import { CategoryManagerModal } from './components/CategoryManagerModal';
import { MediaDetailModal } from './components/MediaDetailModal';
import { CategoryBadge } from './components/CategoryBadge';
import { Star, Plus, Film, Sparkles, CheckCircle } from 'lucide-react';

export default function App() {
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('choco_pink_categories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_CATEGORIES;
  });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('choco_pink_media_items');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_MEDIA_ITEMS;
  });

  const [currentView, setCurrentView] = useState<ViewMode>('calendar');

  // Modals state
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [editingMedia, setEditingMedia] = useState<MediaItem | null>(null);
  const [defaultDateForModal, setDefaultDateForModal] = useState<string | undefined>(undefined);

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedMediaDetail, setSelectedMediaDetail] = useState<MediaItem | null>(null);

  // Quick form state in sidebar
  const [quickTitle, setQuickTitle] = useState('');
  const [quickReview, setQuickReview] = useState('');

  useEffect(() => {
    localStorage.setItem('choco_pink_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('choco_pink_media_items', JSON.stringify(mediaItems));
  }, [mediaItems]);

  // Media CRUD handlers
  const handleSaveMedia = (itemData: Omit<MediaItem, 'id' | 'createdAt'>, editId?: string) => {
    if (editId) {
      setMediaItems((prev) =>
        prev.map((item) => (item.id === editId ? { ...item, ...itemData } : item))
      );
    } else {
      const newItem: MediaItem = {
        ...itemData,
        id: `media-${Date.now()}`,
        createdAt: Date.now(),
      };
      setMediaItems((prev) => [newItem, ...prev]);
    }
  };

  const handleDeleteMedia = (id: string) => {
    setMediaItems((prev) => prev.filter((item) => item.id !== id));
    if (selectedMediaDetail?.id === id) {
      setSelectedMediaDetail(null);
    }
  };

  const handleOpenAdd = (dateStr?: string) => {
    setEditingMedia(null);
    setDefaultDateForModal(dateStr);
    setIsMediaModalOpen(true);
  };

  const handleOpenEdit = (item: MediaItem) => {
    setEditingMedia(item);
    setDefaultDateForModal(undefined);
    setIsMediaModalOpen(true);
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) {
      alert('미디어 제목을 입력해주세요!');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const newItem: MediaItem = {
      id: `media-${Date.now()}`,
      title: quickTitle.trim(),
      categoryIds: categories.length > 0 ? [categories[0].id] : [],
      watchDate: today,
      rating: 5,
      status: 'completed',
      review: quickReview.trim() || '빠르게 남긴 감상 기록입니다 🍫',
      createdAt: Date.now(),
    };
    setMediaItems((prev) => [newItem, ...prev]);
    setQuickTitle('');
    setQuickReview('');
  };

  // Category CRUD handlers
  const handleAddCategory = (name: string, color: string) => {
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name,
      color,
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const handleUpdateCategory = (id: string, name: string, color: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name, color } : c))
    );
  };

  const handleDeleteCategory = (id: string) => {
    const usedCount = mediaItems.filter((m) => m.categoryIds.includes(id)).length;
    if (usedCount > 0) {
      const confirmDelete = window.confirm(
        `이 카테고리를 사용하는 미디어가 ${usedCount}개 있습니다. 카테고리를 삭제하면 해당 미디어의 카테고리 정보가 해제됩니다. 정말 삭제하시겠습니까?`
      );
      if (!confirmDelete) return;

      setMediaItems((prev) =>
        prev.map((m) => ({
          ...m,
          categoryIds: m.categoryIds.filter((cId) => cId !== id),
        }))
      );
    }

    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FFF0F5] text-[#3D1F16] flex flex-col font-sans relative overflow-hidden">
      {/* Background ambient chocolate / pink decorative shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#3D1F16] rounded-tl-full opacity-5 pointer-events-none"></div>

      {/* Header with Melting Chocolate Theme */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenAddModal={() => handleOpenAdd()}
        onOpenCategoryModal={() => setIsCategoryModalOpen(true)}
        totalCount={mediaItems.length}
      />

      {/* High Density 3-Column Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex-1 w-full flex flex-col xl:flex-row gap-6 relative z-10 pb-12">
        {/* Left Sidebar: Categories & Quick Add */}
        <aside className="w-full xl:w-64 flex flex-col gap-6 shrink-0">
          <div className="glass-card rounded-2xl p-4 shadow-sm">
            <h2 className="text-xs uppercase tracking-widest font-black mb-4 border-b border-[#3D1F16]/20 pb-2">
              Categories
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <div key={cat.id} className="category-pill active-category">
                  {cat.name}
                </div>
              ))}
            </div>
            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="w-full py-2 bg-[#FFD1DC] rounded-lg text-xs font-bold border-2 border-[#3D1F16] hover:bg-[#ffb6c7] transition-colors text-[#3D1F16] shadow-xs"
            >
              + 카테고리 관리
            </button>
          </div>

          <div className="glass-card rounded-2xl p-4 shadow-sm">
            <h2 className="text-xs uppercase tracking-widest font-black mb-4 border-b border-[#3D1F16]/20 pb-2">
              Quick Record
            </h2>
            <form onSubmit={handleQuickAdd} className="space-y-3">
              <div>
                <label className="text-[10px] block opacity-70 font-bold mb-1">미디어 제목</label>
                <input
                  type="text"
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="예: 주술회전 2기"
                  className="w-full bg-white/50 border-b border-[#3D1F16] text-xs p-1 focus:outline-none focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] block opacity-70 font-bold mb-1">간단 감상평</label>
                <textarea
                  value={quickReview}
                  onChange={(e) => setQuickReview(e.target.value)}
                  placeholder="소감을 간단히 남겨보세요..."
                  className="w-full bg-white/50 border-b border-[#3D1F16] text-xs p-1 h-20 resize-none focus:outline-none focus:bg-white transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#3D1F16] text-[#FFD1DC] rounded-xl text-xs font-bold shadow-md hover:bg-[#52291d] transition-colors"
              >
                빠른 시청 기록 추가
              </button>
            </form>
          </div>
        </aside>

        {/* Center Main Content: Calendar / Weekly / List */}
        <main className="flex-1 flex flex-col gap-6 min-w-0">
          <div className="glass-card rounded-3xl p-6 shadow-md flex-1">
            {currentView === 'calendar' && (
              <CalendarView
                mediaItems={mediaItems}
                categories={categories}
                onSelectItem={(item) => setSelectedMediaDetail(item)}
                onAddForDate={(dateStr) => handleOpenAdd(dateStr)}
              />
            )}

            {currentView === 'weekly' && (
              <WeeklyView
                mediaItems={mediaItems}
                categories={categories}
                onSelectItem={(item) => setSelectedMediaDetail(item)}
                onAddForDate={(dateStr) => handleOpenAdd(dateStr)}
              />
            )}

            {currentView === 'list' && (
              <ListView
                mediaItems={mediaItems}
                categories={categories}
                onSelectItem={(item) => setSelectedMediaDetail(item)}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteMedia}
              />
            )}
          </div>
        </main>

        {/* Right Sidebar: Weekly Stats & Recent Logs */}
        <section className="w-full xl:w-72 glass-card rounded-3xl p-5 shadow-sm overflow-hidden flex flex-col shrink-0">
          <h2 className="text-xs uppercase tracking-widest font-black mb-4 border-b border-[#3D1F16]/20 pb-2">
            Weekly Stats & Logs
          </h2>
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[500px] pr-1">
            {mediaItems.slice(0, 5).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMediaDetail(item)}
                className="p-3 rounded-2xl bg-white/90 shadow-xs border border-[#3D1F16]/10 hover:border-[#3D1F16]/40 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex gap-1">
                    {item.categoryIds.slice(0, 1).map((cId) => (
                      <CategoryBadge key={cId} categoryId={cId} categories={categories} size="sm" />
                    ))}
                  </div>
                  <span className="text-[10px] opacity-60 font-mono">{item.watchDate}</span>
                </div>
                <h3 className="text-xs font-bold truncate group-hover:text-rose-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] mt-1 line-clamp-2 opacity-75">
                  {item.review || '감상평이 없습니다.'}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6 flex flex-col items-center">
            <div className="w-full h-2 bg-[#3D1F16]/10 rounded-full overflow-hidden mb-2">
              <div className="w-4/5 h-full bg-[#3D1F16]"></div>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-wider">
              Goal: {mediaItems.length} Records Logged 🍫
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#3D1F16] text-[#FFD1DC]/80 text-xs py-5 text-center border-t border-[#5c3a21] relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-bold">
            CHOCO MEDIA LOG 🍫💕 <span className="text-pink-300">•</span> 파스텔 핑크 & 초콜릿 테마
          </p>
          <p className="text-pink-200/70 text-[11px]">
            캘린더 및 주간 뷰를 통해 미디어 시청 기록을 스마트하게 관리하세요.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <MediaModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSave={handleSaveMedia}
        editItem={editingMedia}
        categories={categories}
        defaultDate={defaultDateForModal}
      />

      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories}
        onAddCategory={handleAddCategory}
        onUpdateCategory={handleUpdateCategory}
        onDeleteCategory={handleDeleteCategory}
      />

      <MediaDetailModal
        item={selectedMediaDetail}
        isOpen={!!selectedMediaDetail}
        onClose={() => setSelectedMediaDetail(null)}
        categories={categories}
        onEdit={handleOpenEdit}
        onDelete={handleDeleteMedia}
      />
    </div>
  );
}

