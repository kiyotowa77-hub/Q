import { CATEGORY_COLORS } from '../data/chatMessages.js';

const ALL_CATS = ['すべて', 'Copilot', 'Teams', 'Excel', '社内システム', 'その他'];

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
      {ALL_CATS.map((cat) => {
        const isActive = selected === cat;
        const color = cat === 'すべて' ? '#003B7E' : CATEGORY_COLORS[cat];
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all border"
            style={
              isActive
                ? { backgroundColor: color, color: '#fff', borderColor: color }
                : { backgroundColor: '#fff', color: '#6B7280', borderColor: '#E5E7EB' }
            }
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
