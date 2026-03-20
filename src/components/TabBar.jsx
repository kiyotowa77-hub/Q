import { MessageCircle, BookOpen, BarChart2 } from 'lucide-react';

const TABS = [
  { id: 'chat',      label: 'チャット',  Icon: MessageCircle },
  { id: 'knowledge', label: 'ナレッジ',  Icon: BookOpen },
  { id: 'insight',   label: 'インサイト', Icon: BarChart2 },
];

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <nav className="flex-shrink-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
      <div className="flex">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.8}
                color={isActive ? '#0078D4' : '#9CA3AF'}
              />
              <span
                className="text-xs font-medium"
                style={{ color: isActive ? '#0078D4' : '#9CA3AF' }}
              >
                {label}
              </span>
              {isActive && (
                <span
                  className="absolute bottom-0 w-12 h-0.5 rounded-t-full"
                  style={{ backgroundColor: '#0078D4' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
