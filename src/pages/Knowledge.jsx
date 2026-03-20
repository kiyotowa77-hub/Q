import { useState } from 'react';
import { Search } from 'lucide-react';
import KnowledgeCard from '../components/KnowledgeCard.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';

export default function Knowledge({ knowledgeItems }) {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('すべて');

  const filtered = knowledgeItems.filter((item) => {
    const matchCat = selectedCat === 'すべて' || item.category === selectedCat;
    const q = query.toLowerCase();
    const matchQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.questionFull.toLowerCase().includes(q) ||
      item.answers.some((a) => a.content.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Sticky header */}
      <div className="flex-shrink-0 bg-white border-b border-gray-100 px-4 pt-3 pb-2 flex flex-col gap-2">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={15} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワードで検索..."
            className="flex-1 bg-transparent text-sm outline-none placeholder-gray-400"
          />
        </div>
        {/* Category filter */}
        <CategoryFilter selected={selectedCat} onChange={setSelectedCat} />
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 gap-2 text-gray-400">
            <span className="text-3xl">📭</span>
            <p className="text-sm">該当するナレッジが見つかりません</p>
          </div>
        ) : (
          filtered.map((item) => <KnowledgeCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}
