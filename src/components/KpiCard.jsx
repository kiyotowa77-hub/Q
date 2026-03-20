import { TrendingUp, TrendingDown } from 'lucide-react';

export default function KpiCard({ title, value, unit, change, positive, sub }) {
  const isPositive = positive !== undefined ? positive : (change && !change.startsWith('-'));

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex-1">
      <p className="text-xs text-gray-500 mb-1 font-medium">{title}</p>
      <div className="flex items-end gap-1 mb-1">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        {unit && <span className="text-sm text-gray-500 mb-1">{unit}</span>}
      </div>
      {change && (
        <div className={`flex items-center gap-0.5 text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>前月比 {change}</span>
        </div>
      )}
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}
