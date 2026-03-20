import { useState, useEffect } from 'react';
import TabBar from './components/TabBar.jsx';
import Chat from './pages/Chat.jsx';
import Knowledge from './pages/Knowledge.jsx';
import Insight from './pages/Insight.jsx';
import { initialMessages } from './data/chatMessages.js';
import { initialKnowledge } from './data/knowledgeItems.js';

// ============================================================
// アバター（メッセージごとにランダム割り当て・ユーザー識別なし）
// ============================================================
const AVATARS = [
  { animal: '🐱', color: '#7C3AED', bg: '#EDE9FE' },
  { animal: '🐶', color: '#059669', bg: '#D1FAE5' },
  { animal: '🐸', color: '#2563EB', bg: '#DBEAFE' },
  { animal: '🐻', color: '#D97706', bg: '#FEF3C7' },
  { animal: '🦊', color: '#DC2626', bg: '#FEE2E2' },
  { animal: '🐼', color: '#EA580C', bg: '#FFEDD5' },
  { animal: '🐨', color: '#0891B2', bg: '#CFFAFE' },
  { animal: '🦁', color: '#7C2D12', bg: '#FDE8D8' },
];
function randomAvatar() {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)];
}

// ============================================================
// localStorage ヘルパー
// ============================================================
const MSGS_KEY = 'qdx_messages';
const KNOWLEDGE_KEY = 'qdx_knowledge';
const NEXT_ID_KEY = 'qdx_next_id';

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage が使えない環境でも無視して続行
  }
}

// nextId はモジュール初期化時に localStorage から復元
let nextId = (() => {
  try {
    const stored = localStorage.getItem(NEXT_ID_KEY);
    return stored ? parseInt(stored, 10) : 100;
  } catch {
    return 100;
  }
})();

function getNextId() {
  const id = nextId++;
  try { localStorage.setItem(NEXT_ID_KEY, String(nextId)); } catch {}
  return id;
}

function getTimestamp() {
  const now = new Date();
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// ============================================================
// App
// ============================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('chat');

  // localStorage から初期値を復元。なければモックデータで初期化
  const [messages, setMessages] = useState(() =>
    loadFromStorage(MSGS_KEY, initialMessages)
  );
  const [knowledgeItems, setKnowledgeItems] = useState(() =>
    loadFromStorage(KNOWLEDGE_KEY, initialKnowledge)
  );

  // スレッド展開状態（タブ切り替えを跨いで保持）
  const [expandedThreads, setExpandedThreads] = useState(new Set());

  // messages が変わるたびに localStorage を更新
  useEffect(() => {
    saveToStorage(MSGS_KEY, messages);
  }, [messages]);

  // knowledgeItems が変わるたびに localStorage を更新
  useEffect(() => {
    saveToStorage(KNOWLEDGE_KEY, knowledgeItems);
  }, [knowledgeItems]);

  // ============================================================
  // ハンドラー
  // ============================================================
  const handleSend = (text, category, replyTo) => {
    const newMsg = {
      id: getNextId(),
      // メッセージごとにランダムアバター（ユーザー識別なし）
      ...randomAvatar(),
      isQuestion: Boolean(category) && replyTo == null,
      category: replyTo != null ? null : (category || null),
      content: text,
      timestamp: getTimestamp(),
      reactions: 0,
      resolved: false,
      replyTo: replyTo ?? null,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  // リアクション: ユーザー識別なし・制限なし・押すたびに+1
  const handleReact = (messageId) => {
    setMessages((prev) =>
      prev.map((m) => m.id === messageId ? { ...m, reactions: m.reactions + 1 } : m)
    );
  };

  const handleResolve = (messageId) => {
    const msg = messages.find((m) => m.id === messageId);
    if (!msg) return;
    const replies = messages.filter((m) => m.replyTo === messageId);
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, resolved: true } : m))
    );
    const newKnowledge = {
      id: `k${getNextId()}`,
      category: msg.category || 'その他',
      question: msg.content.length > 50 ? msg.content.slice(0, 50) + '...' : msg.content,
      questionFull: msg.content,
      answers: replies.map((r, i) => ({
        id: `a${msg.id}_${i}`,
        content: r.content,
        reactions: r.reactions,
      })),
      reactions: msg.reactions,
      resolvedAt: 'たった今',
      messageId: msg.id,
    };
    setKnowledgeItems((prev) => [newKnowledge, ...prev]);
  };

  const handleUnresolve = (messageId) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, resolved: false } : m))
    );
    setKnowledgeItems((prev) => prev.filter((k) => k.messageId !== messageId));
  };

  const handleDelete = (messageId) => {
    setMessages((prev) => {
      const msg = prev.find((m) => m.id === messageId);
      if (msg?.resolved) {
        setKnowledgeItems((k) => k.filter((ki) => ki.messageId !== messageId));
      }
      return prev.filter((m) => m.id !== messageId && m.replyTo !== messageId);
    });
  };

  const handleToggleThread = (questionId) => {
    setExpandedThreads((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleExpandThread = (questionId) => {
    setExpandedThreads((prev) => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  };

  // ============================================================
  // Render
  // ============================================================
  const PAGE_TITLE = {
    chat: { title: 'Q-DX Connect', sub: '匿名でDXの小さな悩みを気軽に相談' },
    knowledge: { title: 'ナレッジ', sub: '解決済みQ&Aの一覧' },
    insight: { title: 'DX推進インサイト', sub: null },
  };
  const { title, sub } = PAGE_TITLE[activeTab];

  return (
    <>
      <header
        className="flex-shrink-0 px-4 py-3 flex flex-col"
        style={{ backgroundColor: '#003B7E' }}
      >
        <span className="text-white font-bold text-base leading-tight">{title}</span>
        {sub && <span className="text-blue-200 text-xs mt-0.5">{sub}</span>}
      </header>

      {activeTab === 'chat' && (
        <Chat
          messages={messages}
          onSend={handleSend}
          onReact={handleReact}
          onResolve={handleResolve}
          onUnresolve={handleUnresolve}
          onDelete={handleDelete}
          expandedThreads={expandedThreads}
          onToggleThread={handleToggleThread}
          onExpandThread={handleExpandThread}
        />
      )}
      {activeTab === 'knowledge' && (
        <Knowledge knowledgeItems={knowledgeItems} />
      )}
      {activeTab === 'insight' && <Insight />}

      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </>
  );
}
