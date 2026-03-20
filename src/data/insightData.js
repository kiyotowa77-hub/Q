// 過去30日の日別質問数（2026/2/19〜3/20）
export const dailyQuestions = [
  { date: '2/19', count: 8 },
  { date: '2/20', count: 12 },
  { date: '2/21', count: 7 },
  { date: '2/22', count: 5 },
  { date: '2/23', count: 3 },
  { date: '2/24', count: 15 },
  { date: '2/25', count: 18 },
  { date: '2/26', count: 11 },
  { date: '2/27', count: 9 },
  { date: '2/28', count: 14 },
  { date: '3/1',  count: 4 },
  { date: '3/2',  count: 6 },
  { date: '3/3',  count: 20 },
  { date: '3/4',  count: 22 },
  { date: '3/5',  count: 17 },
  { date: '3/6',  count: 13 },
  { date: '3/7',  count: 16 },
  { date: '3/8',  count: 5 },
  { date: '3/9',  count: 4 },
  { date: '3/10', count: 19 },
  { date: '3/11', count: 24 },
  { date: '3/12', count: 21 },
  { date: '3/13', count: 18 },
  { date: '3/14', count: 15 },
  { date: '3/15', count: 7 },
  { date: '3/16', count: 6 },
  { date: '3/17', count: 26 },
  { date: '3/18', count: 29 },
  { date: '3/19', count: 31 },
  { date: '3/20', count: 18 },
];

// カテゴリ別質問割合（PieChart用）
export const categoryDistribution = [
  { name: 'Copilot',    value: 42, color: '#0078D4' },
  { name: 'Teams',      value: 28, color: '#5B5EA6' },
  { name: 'Excel',      value: 18, color: '#217346' },
  { name: '社内システム', value: 8,  color: '#D83B01' },
  { name: 'その他',     value: 4,  color: '#7A7A7A' },
];

// 時間帯別投稿数（BarChart、0〜23時）
export const hourlyDistribution = [
  { hour: '0',  count: 1 },
  { hour: '1',  count: 0 },
  { hour: '2',  count: 0 },
  { hour: '3',  count: 0 },
  { hour: '4',  count: 0 },
  { hour: '5',  count: 1 },
  { hour: '6',  count: 3 },
  { hour: '7',  count: 8 },
  { hour: '8',  count: 19 },
  { hour: '9',  count: 32 },
  { hour: '10', count: 47 },
  { hour: '11', count: 41 },
  { hour: '12', count: 22 },
  { hour: '13', count: 28 },
  { hour: '14', count: 45 },
  { hour: '15', count: 38 },
  { hour: '16', count: 25 },
  { hour: '17', count: 14 },
  { hour: '18', count: 6 },
  { hour: '19', count: 4 },
  { hour: '20', count: 2 },
  { hour: '21', count: 1 },
  { hour: '22', count: 1 },
  { hour: '23', count: 0 },
];

// 急増キーワード
export const trendingKeywords = [
  { keyword: 'Copilot × Excel連携', change: '+340%' },
  { keyword: 'Teams録画の文字起こし', change: '+180%' },
  { keyword: 'SharePointの検索', change: '+120%' },
  { keyword: 'OneDrive同期エラー', change: '+95%' },
  { keyword: 'Copilotのプロンプト作成', change: '+78%' },
];

// KPIサマリー
export const kpiSummary = {
  totalQuestions: 312,
  questionsMoM: '+23%',
  questionsMoMPositive: true,
  resolvedRate: 72,
  avgResponseHours: 2.3,
  activeUsers: 847,
  totalEmployees: 9980,
};
