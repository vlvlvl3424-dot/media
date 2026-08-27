import React from 'react';
import { ViewMode } from '../types';
import { Calendar, Layers, List, Plus, Tag as TagIcon, Sparkles, Heart } from 'lucide-react';

interface HeaderProps {
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  onOpenAddModal: () => void;
  onOpenCategoryModal: () => void;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  onOpenAddModal,
  onOpenCategoryModal,
  totalCount,
}) => {
  return (
    <header className="choco-drip-header px-8 py-5 mb-10 text-[#FFD1DC] shadow-xl relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 relative z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFD1DC] text-[#3D1F16] flex items-center justify-center shadow-lg font-black text-xl border-2 border-[#3D1F16]">
            🍫
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-black tracking-tighter text-[#FFD1DC] flex items-center gap-2">
                CHOCO MEDIA LOG
                <Sparkles className="w-4 h-4 text-pink-300 animate-pulse" />
              </h1>
            </div>
            <p className="text-pink-200/80 text-xs mt-0.5">
              파스텔 핑크와 초콜릿 감성의 미디어 시청 기록표 (총 <span className="font-bold text-white">{totalCount}</span>개 기록)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View switchers */}
          <div className="bg-[#3D1F16]/40 p-1 rounded-xl flex items-center gap-1 border border-[#FFD1DC]/20 shadow-inner">
            <button
              onClick={() => setCurrentView('calendar')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'calendar'
                  ? 'bg-[#FFD1DC] text-[#3D1F16] shadow-sm'
                  : 'text-[#FFD1DC] hover:text-white hover:bg-[#3D1F16]/60'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              캘린더 뷰
            </button>
            <button
              onClick={() => setCurrentView('weekly')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'weekly'
                  ? 'bg-[#FFD1DC] text-[#3D1F16] shadow-sm'
                  : 'text-[#FFD1DC] hover:text-white hover:bg-[#3D1F16]/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              주간 뷰
            </button>
            <button
              onClick={() => setCurrentView('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'list'
                  ? 'bg-[#FFD1DC] text-[#3D1F16] shadow-sm'
                  : 'text-[#FFD1DC] hover:text-white hover:bg-[#3D1F16]/60'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              전체 목록
            </button>
          </div>

          <button
            onClick={onOpenCategoryModal}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#3D1F16] hover:bg-[#52291d] text-[#FFD1DC] rounded-xl text-xs font-bold border border-[#FFD1DC]/30 shadow-md transition-all"
            title="카테고리 관리"
          >
            <TagIcon className="w-3.5 h-3.5 text-[#FFD1DC]" />
            카테고리 관리
          </button>

          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FFD1DC] hover:bg-[#ffb6c7] text-[#3D1F16] font-extrabold rounded-xl text-xs shadow-lg transform hover:-translate-y-0.5 transition-all border border-[#3D1F16]"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            기록 추가
          </button>
        </div>
      </div>
    </header>
  );
};
