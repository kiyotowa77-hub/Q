import { useEffect, useRef, useState } from 'react';
import ChatMessage from '../components/ChatMessage.jsx';
import ChatInput from '../components/ChatInput.jsx';

export default function Chat({
  messages,
  onSend,
  onReact,
  onResolve,
  onUnresolve,
  onDelete,
  expandedThreads,
  onToggleThread,
  onExpandThread,
}) {
  const [replyingTo, setReplyingTo] = useState(null);
  const bottomRef = useRef(null);
  const messageRefs = useRef({});
  const lastSentRef = useRef(null);

  // スクロール制御: 新規投稿→最下部、返信→親質問の位置
  useEffect(() => {
    const info = lastSentRef.current;
    if (!info) return;
    lastSentRef.current = null;
    if (info.type === 'new') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (info.type === 'reply') {
      const el = messageRefs.current[info.parentId];
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages]);

  // メインフロー（replyToなし）と返信を分離
  const mainMessages = messages.filter((m) => !m.replyTo);
  const repliesByQuestion = {};
  messages.forEach((m) => {
    if (m.replyTo != null) {
      if (!repliesByQuestion[m.replyTo]) repliesByQuestion[m.replyTo] = [];
      repliesByQuestion[m.replyTo].push(m);
    }
  });

  const handleReply = (msg) => setReplyingTo(msg);
  const handleCancelReply = () => setReplyingTo(null);

  const handleSend = (text, category, replyTo) => {
    if (replyTo != null) {
      onExpandThread(replyTo);
      lastSentRef.current = { type: 'reply', parentId: replyTo };
    } else {
      lastSentRef.current = { type: 'new' };
    }
    onSend(text, category, replyTo);
    setReplyingTo(null);
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex-1 overflow-y-auto py-2">
        {mainMessages.map((msg) => {
          const replies = repliesByQuestion[msg.id] || [];
          const isExpanded = expandedThreads.has(msg.id);

          return (
            <div
              key={msg.id}
              ref={(el) => {
                if (el) messageRefs.current[msg.id] = el;
                else delete messageRefs.current[msg.id];
              }}
            >
              <ChatMessage
                message={msg}
                onReact={onReact}
                onResolve={onResolve}
                onUnresolve={onUnresolve}
                onDelete={onDelete}
                onReply={() => handleReply(msg)}
              />

              {replies.length > 0 && (
                <div className="ml-11 mr-3 mb-1">
                  {replies.length === 1 ? (
                    <ChatMessage
                      message={replies[0]}
                      onReact={onReact}
                      onDelete={onDelete}
                      isReply
                    />
                  ) : (
                    <>
                      <button
                        onClick={() => onToggleThread(msg.id)}
                        className="text-xs font-medium py-1 px-2 flex items-center gap-1 rounded transition-colors hover:bg-gray-100"
                        style={{ color: '#0078D4' }}
                      >
                        返信 {replies.length} 件 {isExpanded ? '▲' : '▼'}
                      </button>
                      {isExpanded && replies.map((reply) => (
                        <ChatMessage
                          key={reply.id}
                          message={reply}
                          onReact={onReact}
                          onDelete={onDelete}
                          isReply
                        />
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <ChatInput
        onSend={handleSend}
        replyingTo={replyingTo}
        onCancelReply={handleCancelReply}
      />
    </div>
  );
}
