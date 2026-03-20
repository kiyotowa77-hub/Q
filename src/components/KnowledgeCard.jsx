import { ThumbsUp, ChevronRight, ExternalLink, X, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_COLORS } from '../data/chatMessages.js';

function WikiModal({ item, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-[430px] bg-white rounded-t-2xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <span className="font-semibold text-sm text-primary">社内Wiki連携</span>
          <button onClick={onClose} className="text-gray-400">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center gap-4">
          <ExternalLink size={40} className="text-gray-300" />
          <p className="text-sm text-gray-600">
            このページは社内Wiki連携機能でご利用いただけます。
          </p>
          <p className="text-xs text-gray-400">
            社内WikiのURLを設定することで、関連ページへ直接リンクできます。
          </p>
          <button
            className="mt-2 px-5 py-2 rounded-lg text-sm font-medium text-white"
            style={{ backgroundColor: '#0078D4' }}
            onClick={onClose}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailModal({ item, onClose }) {
  const [showWiki, setShowWiki] = useState(false);
  const bestAnswer = item.answers.reduce((a, b) => (a.reactions >= b.reactions ? a : b), item.answers[0] || {});

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-end justify-center" onClick={onClose}>
        <div className="absolute inset-0 bg-black/40" />
        <div
          className="relative w-full max-w-[430px] bg-white rounded-t-2xl max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium text-white"
              style={{ backgroundColor: CATEGORY_COLORS[item.category] || '#7A7A7A' }}
            >
              {item.category}
            </span>
            <button onClick={onClose} className="text-gray-400">
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Question */}
            <div className="px-4 py-3 border-l-4 mx-4 mt-4 bg-blue-50 rounded-r-lg" style={{ borderLeftColor: '#0078D4' }}>
              <p className="text-xs text-gray-500 mb-1 font-medium">質問</p>
              <p className="text-sm text-gray-800 leading-relaxed">{item.questionFull}</p>
            </div>

            {/* Answers */}
            <div className="px-4 pt-3 pb-2">
              <p className="text-xs text-gray-500 font-medium mb-2">回答 ({item.answers.length}件)</p>
              <div className="flex flex-col gap-2">
                {item.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className={`bg-white rounded-lg px-3 py-2 shadow-sm border ${
                      ans === bestAnswer ? 'border-emerald-300' : 'border-gray-100'
                    }`}
                  >
                    {ans === bestAnswer && (
                      <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium mb-1">
                        <CheckCircle size={11} />
                        ベスト回答
                      </div>
                    )}
                    <p className="text-sm text-gray-800 leading-relaxed">{ans.content}</p>
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                      <ThumbsUp size={11} />
                      {ans.reactions}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Wiki link */}
            <div className="px-4 pb-4">
              <button
                onClick={() => setShowWiki(true)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors mt-2"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink size={14} className="text-accent" />
                  📖 社内Wikiで詳しく見る
                </span>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
            </div>
          </div>

          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <ThumbsUp size={12} />
              {item.reactions}件が参考になった
            </div>
            <span className="text-xs text-gray-400">解決: {item.resolvedAt}</span>
          </div>
        </div>
      </div>

      {showWiki && <WikiModal item={item} onClose={() => setShowWiki(false)} />}
    </>
  );
}

export default function KnowledgeCard({ item }) {
  const [showDetail, setShowDetail] = useState(false);
  const bestAnswer = item.answers.length > 0
    ? item.answers.reduce((a, b) => (a.reactions >= b.reactions ? a : b))
    : null;

  return (
    <>
      <button
        onClick={() => setShowDetail(true)}
        className="w-full bg-white rounded-lg shadow-sm p-3 text-left hover:shadow-md transition-shadow border border-gray-100"
      >
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium text-white flex-shrink-0"
            style={{ backgroundColor: CATEGORY_COLORS[item.category] || '#7A7A7A' }}
          >
            {item.category}
          </span>
          <span className="text-xs text-gray-400">{item.resolvedAt}</span>
        </div>

        <p className="text-sm font-medium text-gray-800 mb-1 line-clamp-2 leading-snug">{item.question}</p>

        {bestAnswer && (
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            👍 {bestAnswer.content}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2 pt-2 border-t border-gray-50">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <ThumbsUp size={11} />
            {item.reactions}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            💬 {item.answers.length}件の回答
          </span>
        </div>
      </button>

      {showDetail && <DetailModal item={item} onClose={() => setShowDetail(false)} />}
    </>
  );
}
