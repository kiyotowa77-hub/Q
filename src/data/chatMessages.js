export const CATEGORIES = ['Copilot', 'Teams', 'Excel', '社内システム', 'その他'];

export const CATEGORY_COLORS = {
  Copilot: '#0078D4',
  Teams: '#5B5EA6',
  Excel: '#217346',
  '社内システム': '#D83B01',
  'その他': '#7A7A7A',
};

const USERS = {
  u1: { animal: '🐱', color: '#7C3AED', bg: '#EDE9FE' },
  u2: { animal: '🐶', color: '#059669', bg: '#D1FAE5' },
  u3: { animal: '🐸', color: '#2563EB', bg: '#DBEAFE' },
  u4: { animal: '🐻', color: '#D97706', bg: '#FEF3C7' },
  u5: { animal: '🦊', color: '#DC2626', bg: '#FEE2E2' },
  u6: { animal: '🐼', color: '#EA580C', bg: '#FFEDD5' },
};

function u(id) { return USERS[id]; }

export const initialMessages = [
  // ===== 3月14日 ===== Pattern C: 雑談・知識共有
  {
    id: 1, ...u('u1'), isQuestion: false, category: null, replyTo: null,
    content: 'DX推進ニュースレター今月号のCopilot活用事例、参考になりました📰 特に「プロンプトのコツ」のコーナーが実践的でよかったです',
    timestamp: '3月14日 10:30', reactions: 9, resolved: false,
  },

  // ===== 3月16日 ===== Pattern A set1: Teams 外部ゲスト
  {
    id: 2, ...u('u2'), isQuestion: true, category: 'Teams', replyTo: null,
    content: '外部のお客さまとTeams会議を開く設定方法を教えてください。相手はMicrosoft 365アカウントを持っていないようなのですが…',
    timestamp: '3月16日 09:30', reactions: 8, resolved: true,
  },
  {
    id: 3, ...u('u4'), isQuestion: false, category: null, replyTo: 2,
    content: '相手のメールアドレス宛に会議招待を送るだけで大丈夫です。TeamsのWeb版またはダウンロードアプリで参加できます。Microsoftアカウントは不要です',
    timestamp: '3月16日 09:44', reactions: 6, resolved: false,
  },
  {
    id: 4, ...u('u5'), isQuestion: false, category: null, replyTo: 2,
    content: '補足：組織の外部アクセス設定でゲストを許可しておく必要があります。念のためIT部門に確認しておくと安心です',
    timestamp: '3月16日 09:52', reactions: 4, resolved: false,
  },

  // ===== 3月17日 ===== Pattern A set2: Copilot 議事録要約
  {
    id: 5, ...u('u4'), isQuestion: true, category: 'Copilot', replyTo: null,
    content: 'Copilotで議事録を要約する方法がわかりません。Teamsで会議した後にどうすればいいですか？',
    timestamp: '3月17日 13:20', reactions: 7, resolved: true,
  },
  {
    id: 6, ...u('u2'), isQuestion: false, category: null, replyTo: 5,
    content: 'Teamsの会議後にチャット本文を開いて、Copilotアイコンを押してみてください。「会議を要約して」と入力すると出ます！',
    timestamp: '3月17日 13:35', reactions: 5, resolved: false,
  },
  {
    id: 7, ...u('u5'), isQuestion: false, category: null, replyTo: 5,
    content: '補足ですが、事前にアジェンダを共有しておくと要約の精度が上がりますよ。うちの部署ではそうしてます👍',
    timestamp: '3月17日 13:42', reactions: 3, resolved: false,
  },

  // Pattern A set3: Copilot セキュリティ
  {
    id: 8, ...u('u6'), isQuestion: true, category: 'Copilot', replyTo: null,
    content: 'Copilotに社外秘の資料を貼り付けて要約させても情報漏洩にはなりませんか？少し心配で…',
    timestamp: '3月17日 15:10', reactions: 15, resolved: true,
  },
  {
    id: 9, ...u('u3'), isQuestion: false, category: null, replyTo: 8,
    content: 'Microsoft 365 CopilotはMicrosoftの商用データ保護の対象なので、入力内容がAIのトレーニングに使われることはありません。社内クラウド内で閉じているので基本的には大丈夫です',
    timestamp: '3月17日 15:22', reactions: 9, resolved: false,
  },
  {
    id: 10, ...u('u2'), isQuestion: false, category: null, replyTo: 8,
    content: '社内のセキュリティポリシーでは社外秘レベルまでOKのはずです。機密（極秘）レベルは都度確認を推奨します',
    timestamp: '3月17日 15:30', reactions: 7, resolved: false,
  },

  // Pattern C: tips
  {
    id: 11, ...u('u1'), isQuestion: false, category: null, replyTo: null,
    content: 'Ctrl+Shift+Vで書式なしペーストができるの、もっと早く知りたかった笑　毎回「貼り付けのオプション」を探してた…',
    timestamp: '3月17日 17:05', reactions: 12, resolved: false,
  },

  // ===== 3月18日 ===== Pattern A set4: Copilot プロンプト
  {
    id: 12, ...u('u1'), isQuestion: true, category: 'Copilot', replyTo: null,
    content: 'Copilotのプロンプトのコツを教えてほしいです。うまく使えていなくて、ふわっとした回答ばかり返ってきます…',
    timestamp: '3月18日 10:05', reactions: 11, resolved: true,
  },
  {
    id: 13, ...u('u3'), isQuestion: false, category: null, replyTo: 12,
    content: '役割を先に指定すると精度が上がります。「あなたは人事担当者です」「あなたはプレゼンの専門家です」のように先頭に書くと的確な回答が来ます',
    timestamp: '3月18日 10:15', reactions: 7, resolved: false,
  },
  {
    id: 14, ...u('u4'), isQuestion: false, category: null, replyTo: 12,
    content: '出力形式を指定するのも効果的です。「箇条書きで5点にまとめて」「200字以内で」のように。あいまいな質問よりずっと良い回答が来ますよ',
    timestamp: '3月18日 10:23', reactions: 6, resolved: false,
  },

  // Pattern A set5: Excel XLOOKUP
  {
    id: 15, ...u('u3'), isQuestion: true, category: 'Excel', replyTo: null,
    content: 'VLOOKUPより使いやすい関数はありますか？範囲の左端しか検索できなくて困ってます',
    timestamp: '3月18日 14:10', reactions: 8, resolved: true,
  },
  {
    id: 16, ...u('u6'), isQuestion: false, category: null, replyTo: 15,
    content: 'XLOOKUPがおすすめです！左方向への検索もできて、エラー処理も簡単です。=XLOOKUP(検索値, 検索範囲, 戻り範囲) で使えます',
    timestamp: '3月18日 14:20', reactions: 8, resolved: false,
  },
  {
    id: 17, ...u('u1'), isQuestion: false, category: null, replyTo: 15,
    content: 'XLOOKUPはOffice 2021以降で使えます。古いExcelならINDEX+MATCHの組み合わせが代替になります',
    timestamp: '3月18日 14:28', reactions: 5, resolved: false,
  },

  // Pattern C: 雑談
  {
    id: 18, ...u('u4'), isQuestion: false, category: null, replyTo: null,
    content: 'Excel改元対応、昨日やっと終わりました！笑　みなさんのここでのアドバイスのおかげで乗り越えられました🙏',
    timestamp: '3月18日 17:15', reactions: 10, resolved: false,
  },

  // ===== 昨日 ===== Pattern B: 未解決質問
  {
    id: 19, ...u('u1'), isQuestion: true, category: 'その他', replyTo: null,
    content: 'SharePointのサイト内検索がうまくいきません。キーワードを入力しても関係ないファイルばかり出てくるのですが、コツはありますか？',
    timestamp: '昨日 09:00', reactions: 6, resolved: false,
  },

  // Pattern A set6: Teams 会議録画
  {
    id: 20, ...u('u5'), isQuestion: true, category: 'Teams', replyTo: null,
    content: 'Teamsの会議録画はどこに保存されますか？参加者に共有する方法も教えてほしいです',
    timestamp: '昨日 10:30', reactions: 10, resolved: true,
  },
  {
    id: 21, ...u('u6'), isQuestion: false, category: null, replyTo: 20,
    content: 'チームのチャンネル会議はSharePointの「Recordings」フォルダに自動保存されます。個人のMeetings（プライベート通話）はOneDriveに保存されます',
    timestamp: '昨日 10:42', reactions: 7, resolved: false,
  },
  {
    id: 22, ...u('u1'), isQuestion: false, category: null, replyTo: 20,
    content: '共有はSharePointリンクをコピーして送るのが便利です。「リンクのコピー」→「組織内の全員が閲覧可能」に設定すると社内ならすぐ見られます',
    timestamp: '昨日 10:50', reactions: 5, resolved: false,
  },

  // Pattern C: tips
  {
    id: 23, ...u('u2'), isQuestion: false, category: null, replyTo: null,
    content: '今日のCopilotアップデートで画像生成もできるようになりましたね！Designer機能が統合されたみたいです。ちょっと触ってみたらかなりすごかった',
    timestamp: '昨日 14:05', reactions: 13, resolved: false,
  },

  // Pattern A set7: Excel Power Query
  {
    id: 24, ...u('u4'), isQuestion: true, category: 'Excel', replyTo: null,
    content: '10万行のExcelファイルが重くて作業にならないです。Power Queryを使うべきですか？使ったことがなくて…',
    timestamp: '昨日 15:15', reactions: 9, resolved: true,
  },
  {
    id: 25, ...u('u2'), isQuestion: false, category: null, replyTo: 24,
    content: 'ぜひPower Queryを！大量データの処理なら格段に速くなります。「データ」タブ→「データの取得」→「Excelブックから」で取り込めます',
    timestamp: '昨日 15:28', reactions: 6, resolved: false,
  },
  {
    id: 26, ...u('u3'), isQuestion: false, category: null, replyTo: 24,
    content: 'テーブル化してからPower Queryに取り込むのがコツです。後でデータが増えても「更新」ボタン一つで自動反映されます👍',
    timestamp: '昨日 15:35', reactions: 4, resolved: false,
  },

  // ===== 今日 ===== Pattern A set8: 社内システム パスワード
  {
    id: 27, ...u('u6'), isQuestion: true, category: '社内システム', replyTo: null,
    content: '経費精算システムのパスワードを忘れてしまいました。ヘルプデスクに頼まずに自分でリセットする方法はありますか？',
    timestamp: '08:50', reactions: 5, resolved: true,
  },
  {
    id: 28, ...u('u5'), isQuestion: false, category: null, replyTo: 27,
    content: '社内ポータルの「セルフサービスパスワードリセット」から自分でリセットできます！ポータルトップの「よくある手続き」からどうぞ。5分くらいで完了します',
    timestamp: '09:05', reactions: 4, resolved: false,
  },

  // Pattern B: 未解決質問
  {
    id: 29, ...u('u3'), isQuestion: true, category: 'Copilot', replyTo: null,
    content: 'Copilot × Excel連携でVBAのコードを自動生成する方法はありますか？毎回ゼロから書いていて時間がかかっていて…',
    timestamp: '10:30', reactions: 7, resolved: false,
  },

  // Pattern B: 未解決質問
  {
    id: 30, ...u('u5'), isQuestion: true, category: 'Teams', replyTo: null,
    content: 'Teamsのチャンネルが増えすぎて整理したいのですが、まとめてアーカイブできますか？一つ一つやるのが大変で',
    timestamp: '15:30', reactions: 4, resolved: false,
  },
];
