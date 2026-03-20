import { useState } from 'react';
import { ThumbsUp, CheckCircle2, CheckCircle, Trash2, CornerDownRight, XCircle } from 'lucide-react';
import { CATEGORY_COLORS } from '../data/chatMessages.js';

export default function ChatMessage({
  message,
  onReact,
  onResolve,
  onUnresolve,
  onDelete,
  onReply,
  isReply,
}) {
  const { id, animal, color, bg, isQuestion, category, content, timestamp, reactions, resolved } = message;
  const [isHovered, setIsHovered] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div
      className={`flex gap-2 px-3 py-1.5 ${isQuestion ? 'border-l-4' : ''} ${isReply ? 'py-1' : ''}`}
      style={isQuestion ? { borderLeftColor: '#0078D4' } : {}}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setConfirmDelete(false); }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 rounded-full flex items-center justify-center mt-0.5 ${isReply ? 'w-6 h-6 text-xs' : 'w-8 h-8 text-sm'}`}
        style={{ backgroundColor: bg }}
      >
        {animal}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Header row */}
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <span className="text-xs font-semibold" style={{ color }}>匿名さん</span>
          {isQuestion && category && (
            <span
              className="text-xs px-1.5 py-0.5 rounded-full font-medium text-white"
              style={{ backgroundColor: CATEGORY_COLORS[category] || '#7A7A7A' }}
            >
              {category}
            </span>
          )}
          {resolved && (
            <span className="flex items-center gap-0.5 text-xs text-emerald-600 font-medium">
              <CheckCircle size={12} />
              解決済み
            </span>
          )}
          <span className="text-xs text-gray-400 ml-auto">{timestamp}</span>
        </div>

        {/* Message bubble */}
        <div className="bg-white rounded-lg px-3 py-2 shadow-sm">
          <p className={`text-gray-800 leading-relaxed whitespace-pre-wrap break-words ${isReply ? 'text-xs' : 'text-sm'}`}>
            {content}
          </p>
        </div>

        {/* Action row */}
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {/* 👍 リアクション（制限なし・押すたびに +1） */}
          <button
            onClick={() => onReact(id)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors"
            title="いいね"
          >
            <ThumbsUp size={13} />
            <span>{reactions}</span>
          </button>

          {/* 返信ボタン */}
          {onReply && (
            <button
              onClick={onReply}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 transition-colors"
              title="返信する"
            >
              <CornerDownRight size={13} />
              返信
            </button>
          )}

          {/* 解決ボタン（質問=isQuestionまたはcategory付き・未解決時） */}
          {(isQuestion || Boolean(category)) && !resolved && onResolve && (
            <button
              onClick={() => onResolve(id)}
              className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
            >
              <CheckCircle2 size={13} />
              解決！
            </button>
          )}

          {/* 解決取り消しボタン（質問=isQuestionまたはcategory付き・解決済み時） */}
          {(isQuestion || Boolean(category)) && resolved && onUnresolve && (
            <button
              onClick={() => onUnresolve(id)}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-orange-500 transition-colors"
              title="解決を取り消す"
            >
              <XCircle size={13} />
              解決を取り消す
            </button>
          )}

          {/* 削除ボタン（ホバー時のみ） */}
          {onDelete && !confirmDelete && (
            <button
              onClick={() => setConfirmDelete(true)}
              className={`ml-auto transition-all ${isHovered ? 'text-gray-300 hover:text-red-400' : 'opacity-0 pointer-events-none'}`}
              title="削除"
            >
              <Trash2 size={13} />
            </button>
          )}

          {/* 削除確認（インライン） */}
          {confirmDelete && (
            <div className="ml-auto flex items-center gap-1">
              <span className="text-xs text-gray-500">削除しますか？</span>
              <button
                onClick={() => { onDelete(id); setConfirmDelete(false); }}
                className="text-xs text-white bg-red-500 hover:bg-red-600 rounded px-2 py-0.5 transition-colors"
              >
                削除
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                キャンセル
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
