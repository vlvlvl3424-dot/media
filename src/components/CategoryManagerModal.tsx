import React, { useState } from 'react';
import { Category } from '../types';
import { X, Plus, Edit2, Trash2, Tag, Check } from 'lucide-react';

interface CategoryManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onAddCategory: (name: string, color: string) => void;
  onUpdateCategory: (id: string, name: string, color: string) => void;
  onDeleteCategory: (id: string) => void;
}

const PRESET_COLORS = [
  { name: '파스텔 핑크', value: 'bg-pink-300 text-pink-900 border-pink-400' },
  { name: '로즈 핑크', value: 'bg-rose-200 text-rose-900 border-rose-300' },
  { name: '초코 브라운', value: 'bg-amber-800 text-amber-100 border-amber-900' },
  { name: '카라멜 앰버', value: 'bg-amber-200 text-amber-900 border-amber-300' },
  { name: '바닐라 크림', value: 'bg-orange-100 text-amber-900 border-orange-200' },
  { name: '라벤더 퍼플', value: 'bg-purple-200 text-purple-900 border-purple-300' },
  { name: '민트 그린', value: 'bg-emerald-200 text-emerald-900 border-emerald-300' },
  { name: '스카이 블루', value: 'bg-sky-200 text-sky-900 border-sky-300' },
];

export const CategoryManagerModal: React.FC<CategoryManagerModalProps> = ({
  isOpen,
  onClose,
  categories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
}) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0].value);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('');

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    onAddCategory(newCategoryName.trim(), selectedColor);
    setNewCategoryName('');
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditColor(cat.color);
  };

  const saveEdit = (id: string) => {
    if (!editName.trim()) return;
    onUpdateCategory(id, editName.trim(), editColor);
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-950/40 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-[#fffcfd] border-2 border-pink-200 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#4e2f1d] to-[#3d2314] px-6 py-4 text-white flex items-center justify-between relative">
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200"></div>
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-pink-300" />
            <h2 className="text-lg font-bold text-amber-100">카테고리 관리</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-pink-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Add Category Form */}
          <form onSubmit={handleAdd} className="bg-pink-50/70 p-4 rounded-2xl border border-pink-200/60 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">새 카테고리 추가</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="카테고리 이름 (예: 애니, 영화...)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-pink-200 bg-white text-amber-950 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-pink-400 to-rose-400 text-amber-950 font-bold rounded-xl text-sm shadow hover:from-pink-500 hover:to-rose-500 transition-all flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> 추가
              </button>
            </div>

            {/* Color Palette Selector */}
            <div>
              <span className="text-[11px] font-semibold text-amber-800 block mb-1.5">색상 테마 선택</span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setSelectedColor(c.value)}
                    className={`w-7 h-7 rounded-lg border transition-transform ${c.value} ${
                      selectedColor === c.value ? 'ring-2 ring-amber-900 scale-110 shadow-sm' : 'opacity-80 hover:opacity-100'
                    }`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </form>

          {/* Category List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">등록된 카테고리 목록</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 rounded-2xl border border-pink-100 bg-white shadow-xs hover:shadow-md transition-shadow"
                >
                  {editingId === cat.id ? (
                    <div className="flex-1 flex items-center gap-2 mr-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="flex-1 px-3 py-1 text-sm rounded-lg border border-pink-300 focus:outline-none focus:ring-1 focus:ring-pink-400"
                      />
                      <button
                        onClick={() => saveEdit(cat.id)}
                        className="p-1.5 bg-rose-400 text-amber-950 rounded-lg hover:bg-rose-500 transition-colors"
                        title="저장"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${cat.color}`}>
                        {cat.name}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-1">
                    {editingId !== cat.id && (
                      <button
                        onClick={() => startEdit(cat)}
                        className="p-1.5 text-stone-500 hover:text-amber-900 hover:bg-pink-50 rounded-lg transition-colors"
                        title="수정"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (categories.length <= 1) {
                          alert('최소 1개의 카테고리는 유지해야 합니다.');
                          return;
                        }
                        if (confirm(`'${cat.name}' 카테고리를 삭제하시겠습니까?`)) {
                          onDeleteCategory(cat.id);
                        }
                      }}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-pink-50/50 border-t border-pink-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-700 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
