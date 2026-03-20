import { useState } from 'react';
import { Send, Tag, X, CornerDownRight } from 'lucide-react';
import { CATEGORIES, CATEGORY_COLORS } from '../data/chatMessages.js';

export default function ChatInput({ onSend, replyingTo, onCancelReply }) {
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCategories, setShowCategories] = useState(false);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    // 返信モードのときは replyTo を渡す
    onSend(trimmed, replyingTo ? null : selectedCategory, replyingTo ? replyingTo.id : null);
    setText('');
    setSelectedCategory(null);
    setShowCategories(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleCategory = (cat) => {
    setSelectedCategory(selectedCategory === cat ? null : cat);
    setShowCategories(false);
  };

  const isQuestion = selectedCategory !== null && !replyingTo;

  return (
    <div className="flex-shrink-0 bg-white border-t border-gray-200">
      {/* 返信中インジケーター */}
      {replyingTo && (
        <div
          className="flex items-center gap-2 px-3 pt-2 pb-1"
          style={{ borderLeft: '3px solid #0078D4', marginLeft: '12px' }}
        >
          <CornerDownRight size={13} style={{ color: '#0078D4', flexShrink: 0 }} />
          <span className="text-xs text-gray-500 truncate flex-1">
            <span className="font-medium" style={{ color: '#0078D4' }}>返信：</span>
            {replyingTo.content.length > 40
              ? replyingTo.content.slice(0, 40) + '...'
              : replyingTo.content}
          </span>
          <button
            onClick={onCancelReply}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* カテゴリ選択ポップアップ（返信中は非表示） */}
      {showCategories && !replyingTo && (
        <div className="px-3 pt-2 pb-1 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className="px-3 py-1 rounded-full text-xs font-medium text-white transition-opacity"
              style={{
                backgroundColor: CATEGORY_COLORS[cat],
                opacity: selectedCategory === cat ? 1 : 0.7,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* 選択中カテゴリバッジ */}
      {isQuestion && (
        <div className="px-3 pt-2 flex items-center gap-1.5">
          <span className="text-xs text-gray-500">質問カテゴリ:</span>
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: CATEGORY_COLORS[selectedCategory] }}
          >
            {selectedCategory}
            <button onClick={() => setSelectedCategory(null)}>
              <X size={10} />
            </button>
          </span>
        </div>
      )}

      {/* 入力行 */}
      <div className="flex items-end gap-2 px-3 py-2">
        {/* カテゴリボタン（返信中は非表示） */}
        {!replyingTo && (
          <button
            onClick={() => setShowCategories((v) => !v)}
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isQuestion ? 'text-white' : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
            }`}
            style={isQuestion ? { backgroundColor: CATEGORY_COLORS[selectedCategory] } : {}}
            title="カテゴリを選択（質問として投稿）"
          >
            <Tag size={15} />
          </button>
        )}

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={
            replyingTo
              ? '返信を入力...'
              : isQuestion
              ? `[${selectedCategory}] 質問を入力...`
              : 'メッセージを入力...'
          }
          className="flex-1 resize-none rounded-2xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-accent transition-colors max-h-24"
          style={{ lineHeight: '1.4' }}
          onInput={(e) => {
            e.target.style.height = 'auto';
            e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
          }}
        />

        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
          style={{ backgroundColor: text.trim() ? '#0078D4' : '#9CA3AF' }}
        >
          <Send size={15} color="white" />
        </button>
      </div>
    </div>
  );
}
