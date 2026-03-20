import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, BarChart, Bar,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import KpiCard from '../components/KpiCard.jsx';
import {
  dailyQuestions, categoryDistribution, hourlyDistribution, trendingKeywords, kpiSummary,
} from '../data/insightData.js';

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function Insight() {
  const { totalQuestions, questionsMoM, questionsMoMPositive, resolvedRate, avgResponseHours, activeUsers, totalEmployees } = kpiSummary;

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      {/* Period label */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-xs text-gray-400">対象期間: 2026年3月</p>
      </div>

      {/* ① 質問の量 */}
      <section className="px-4 mb-4">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">① 質問の量</h2>

        {/* KPI cards */}
        <div className="flex gap-2 mb-3">
          <KpiCard
            title="今月の質問数"
            value={totalQuestions}
            unit="件"
            change={questionsMoM}
            positive={questionsMoMPositive}
          />
          <KpiCard
            title="解決率"
            value={resolvedRate}
            unit="%"
            sub={`平均回答 ${avgResponseHours}時間`}
          />
        </div>

        {/* Line chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3">
          <p className="text-xs text-gray-500 mb-2 font-medium">日別質問数（過去30日）</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={dailyQuestions} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 9, fill: '#9CA3AF' }}
                interval={4}
                tickLine={false}
                axisLine={false}
              />
              <YAxis tick={{ fontSize: 9, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                formatter={(v) => [`${v}件`, '質問数']}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#0078D4"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#0078D4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ② 何について困っているか */}
      <section className="px-4 mb-4">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">② 何について困っているか</h2>

        {/* Pie chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 mb-3">
          <p className="text-xs text-gray-500 mb-1 font-medium">カテゴリ別質問割合</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                outerRadius={70}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {categoryDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => <span style={{ fontSize: 11, color: '#6B7280' }}>{value}</span>}
              />
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                formatter={(v) => [`${v}%`, '割合']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Trending keywords */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3">
          <p className="text-xs text-gray-500 mb-2 font-medium">急増キーワード</p>
          <div className="flex flex-col gap-2">
            {trendingKeywords.map((kw, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#0078D4' }}>
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-700">{kw.keyword}</span>
                </div>
                <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
                  <TrendingUp size={11} />
                  {kw.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ③ 解決状況 */}
      <section className="px-4 mb-4">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">③ 解決状況</h2>
        <div className="flex gap-2">
          <KpiCard
            title="解決率"
            value={`${resolvedRate}%`}
            sub="解決済み / 全質問"
          />
          <KpiCard
            title="平均回答時間"
            value={avgResponseHours}
            unit="時間"
            sub="投稿〜最初の回答"
          />
        </div>
      </section>

      {/* ④ 利用状況 */}
      <section className="px-4 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">④ 利用状況</h2>

        {/* Active users */}
        <div className="flex gap-2 mb-3">
          <KpiCard
            title="アクティブユーザー数"
            value={activeUsers.toLocaleString()}
            unit="人"
            sub={`全社員の約${((activeUsers / totalEmployees) * 100).toFixed(1)}%`}
          />
        </div>

        {/* Bar chart - hourly */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3">
          <p className="text-xs text-gray-500 mb-2 font-medium">投稿が多い時間帯</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={hourlyDistribution} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 9, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
                interval={2}
                tickFormatter={(v) => `${v}時`}
              />
              <YAxis tick={{ fontSize: 9, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                formatter={(v) => [`${v}件`, '投稿数']}
                labelFormatter={(l) => `${l}時台`}
              />
              <Bar dataKey="count" fill="#0078D4" radius={[3, 3, 0, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-400 mt-1 text-center">ピーク: 10〜11時 / 14〜15時</p>
        </div>
      </section>
    </div>
  );
}
