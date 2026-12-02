import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  FileText,
  Settings,
  Sun,
  Moon,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Search,
  Trash2,
  Edit3,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Target,
  Menu,
  X,
  Tag,
  Calendar,
  Sparkles,
  Award,
  Bell
} from 'lucide-react';

// ==========================================
// 1. 初始預設資料 (Mock Data)
// ==========================================
const INITIAL_SUBJECTS = [
  { id: 'web', name: '網頁設計', color: 'blue', badgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20', dot: 'bg-blue-500', targetHours: 10 },
  { id: 'research', name: '設計研究', color: 'purple', badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20', dot: 'bg-purple-500', targetHours: 8 },
  { id: 'english', name: '英文', color: 'emerald', badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-500', targetHours: 6 },
  { id: 'coding', name: '程式實作', color: 'amber', badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20', dot: 'bg-amber-500', targetHours: 12 },
];

const INITIAL_TASKS = [
  { id: 't1', title: '完成個人學習 Dashboard UI 切版', subjectId: 'web', dueDate: '2026-12-03', priority: 'high', completed: true },
  { id: 't2', title: '整理使用者訪談逐字稿與親和圖', subjectId: 'research', dueDate: '2026-12-04', priority: 'high', completed: false },
  { id: 't3', title: '背誦多益核心商業單字 50 個', subjectId: 'english', dueDate: '2026-12-02', priority: 'medium', completed: true },
  { id: 't4', title: '實作 React useEffect 與 localStorage 同步', subjectId: 'coding', dueDate: '2026-12-05', priority: 'high', completed: false },
  { id: 't5', title: '練習 Tailwind CSS Grid 響應式排版', subjectId: 'web', dueDate: '2026-12-06', priority: 'low', completed: false },
  { id: 't6', title: '撰寫設計研究期末報告大綱', subjectId: 'research', dueDate: '2026-12-07', priority: 'medium', completed: false },
];

const INITIAL_NOTES = [
  {
    id: 'n1',
    title: 'React 狀態管理與元件拆解原則',
    content: '在開發大型 Dashboard 時，應避免將所有邏輯塞進單一元件。建議將資料狀態提升至頂層或使用 Context，並依照職責拆分為 Layout、TaskList、PomodoroTimer 等獨立元件，搭配 Tailwind CSS 維持一致的視覺設計規範。',
    subjectId: 'coding',
    tags: ['React', '架構設計', '期中重點'],
    updatedAt: '2026-12-01'
  },
  {
    id: 'n2',
    title: 'shadcn/ui 設計系統與色彩變數',
    content: 'shadcn/ui 採用 CSS Variables（如 --background, --foreground, --card）來控制深淺色主題。只需在根元素切換 dark class，所有卡片、邊框與文字對比度就能自動適應，非常適合現代 Web App。',
    subjectId: 'web',
    tags: ['UI/UX', 'Tailwind', '設計系統'],
    updatedAt: '2026-11-30'
  },
  {
    id: 'n3',
    title: '易混淆商業英文單字整理 (Week 11)',
    content: '1. Implement (v.) 實作、執行\n2. Collaborate (v.) 協作、合作\n3. Architecture (n.) 架構、體系\n4. Responsive (adj.) 響應式的、反應靈敏的\n5. Prototype (n.) 原型',
    subjectId: 'english',
    tags: ['單字', '商業英文'],
    updatedAt: '2026-12-02'
  },
  {
    id: 'n4',
    title: '半結構式訪談 (Semi-structured Interview) 技巧',
    content: '訪談前需準備核心問題大綱，但保留追問的彈性。避免引導式提問（Leading Questions），多使用「請分享一次你最近...的經驗」來挖掘真實痛點與行為脈絡。',
    subjectId: 'research',
    tags: ['質性研究', '訪談技巧', '重要'],
    updatedAt: '2026-11-28'
  }
];

const INITIAL_WEEKLY_HOURS = [
  { day: '一', hours: 2.5, target: 3 },
  { day: '二', hours: 3.2, target: 3 },
  { day: '三', hours: 4.0, target: 3 },
  { day: '四', hours: 1.8, target: 3 },
  { day: '五', hours: 2.8, target: 3 },
  { day: '六', hours: 3.5, target: 3 },
  { day: '日', hours: 1.5, target: 3 },
];

const INITIAL_ACTIVITIES = [
  { id: 'a1', title: '完成番茄鐘專注：React 元件設計', subjectId: 'coding', time: '15:50', duration: 25 },
  { id: 'a2', title: '完成任務：背誦多益核心商業單字', subjectId: 'english', time: '14:20', duration: 30 },
  { id: 'a3', title: '新增筆記：shadcn/ui 設計系統', subjectId: 'web', time: '11:05', duration: 45 },
  { id: 'a4', title: '完成任務：Dashboard UI 切版', subjectId: 'web', time: '昨天', duration: 60 },
];

// ==========================================
// 2. 輔助元件與樣式設定 (shadcn/ui 風格封裝)
// ==========================================
const PRIORITY_MAP = {
  high: { label: '高優先', className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' },
  medium: { label: '中優先', className: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  low: { label: '低優先', className: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20' },
};

// ==========================================
// 3. 主應用程式元件 (App)
// ==========================================
export default function App() {
  // 深淺模式狀態 (預設支援 localStorage 記憶)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pld_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  // 導覽與篩選狀態
  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'tasks' | 'notes' | 'settings'
  const [selectedSubjectId, setSelectedSubjectId] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 核心業務資料 (連動 localStorage)
  const [subjects] = useState(INITIAL_SUBJECTS);
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('pld_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('pld_notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('pld_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });
  const [weeklyHours, setWeeklyHours] = useState(INITIAL_WEEKLY_HOURS);

  // Toast 訊息回饋狀態 (取代 alert)
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // 同步資料至 localStorage
  useEffect(() => {
    localStorage.setItem('pld_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('pld_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('pld_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('pld_activities', JSON.stringify(activities));
  }, [activities]);

  // 取得科目資訊輔助函式
  const getSubject = (id) => subjects.find((s) => s.id === id) || subjects[0];

  // 依據目前選擇的科目過濾任務與筆記
  const filteredTasks = useMemo(() => {
    if (selectedSubjectId === 'all') return tasks;
    return tasks.filter((t) => t.subjectId === selectedSubjectId);
  }, [tasks, selectedSubjectId]);

  const filteredNotes = useMemo(() => {
    if (selectedSubjectId === 'all') return notes;
    return notes.filter((n) => n.subjectId === selectedSubjectId);
  }, [notes, selectedSubjectId]);

  // 統計數據計算
  const stats = useMemo(() => {
    const total = filteredTasks.length;
    const completed = filteredTasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
    const totalWeekHours = weeklyHours.reduce((acc, cur) => acc + cur.hours, 0).toFixed(1);
    return { total, completed, pending, completionRate, totalWeekHours };
  }, [filteredTasks, weeklyHours]);

  // 任務操作 Handlers
  const handleToggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextState = !t.completed;
          if (nextState) {
            showToast(`🎉 已完成任務：「${t.title}」`);
            setActivities((acts) => [
              {
                id: 'a_' + Date.now(),
                title: `完成任務：${t.title}`,
                subjectId: t.subjectId,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                duration: 20,
              },
              ...acts.slice(0, 5),
            ]);
          }
          return { ...t, completed: nextState };
        }
        return t;
      })
    );
  };

  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      setTasks((prev) => prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t)));
      showToast('✏️ 任務已更新');
    } else {
      const newTask = {
        ...taskData,
        id: 't_' + Date.now(),
        completed: false,
      };
      setTasks((prev) => [newTask, ...prev]);
      showToast('✅ 已新增學習任務');
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('🗑️ 任務已刪除');
  };

  // 筆記操作 Handlers
  const handleAddNote = (noteData) => {
    const newNote = {
      ...noteData,
      id: 'n_' + Date.now(),
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setNotes((prev) => [newNote, ...prev]);
    showToast('📝 已新增學習筆記');
  };

  // 番茄鐘完成一輪回呼
  const handlePomodoroComplete = (minutes, subjectId) => {
    const targetSub = subjectId === 'all' ? 'coding' : subjectId;
    const subObj = getSubject(targetSub);
    showToast(`🍅 專注完成！已為「${subObj.name}」累計 ${minutes} 分鐘學習紀錄`);

    // 更新今日學習時數 (假設今天是週三 index 2)
    setWeeklyHours((prev) =>
      prev.map((item, idx) =>
        idx === 2 ? { ...item, hours: Number((item.hours + minutes / 60).toFixed(2)) } : item
      )
    );

    // 新增最近活動紀錄
    setActivities((prev) => [
      {
        id: 'a_' + Date.now(),
        title: `完成番茄鐘專注 (${minutes}分鐘)`,
        subjectId: targetSub,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        duration: minutes,
      },
      ...prev.slice(0, 5),
    ]);
  };

  // 重設所有資料為預設值
  const handleResetDemoData = () => {
    setTasks(INITIAL_TASKS);
    setNotes(INITIAL_NOTES);
    setActivities(INITIAL_ACTIVITIES);
    setWeeklyHours(INITIAL_WEEKLY_HOURS);
    setSelectedSubjectId('all');
    showToast('🔄 已還原為初始範例資料');
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 flex">
        {/* Toast 通知訊息 */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-medium shadow-lg animate-bounce">
            <span>{toastMessage}</span>
          </div>
        )}

        {/* ==========================================
            左側導覽欄 (Desktop Sidebar)
           ========================================== */}
        <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-sm">
          <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 px-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">StudyFlow OS</h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">個人學習管理系統</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
            {/* 主選單 */}
            <div>
              <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                功能導覽
              </p>
              <nav className="space-y-1">
                {[
                  { id: 'dashboard', label: '學習儀表板首頁', icon: LayoutDashboard },
                  { id: 'tasks', label: '目標任務清單', icon: CheckSquare, badge: stats.pending },
                  { id: 'notes', label: '學習筆記庫', icon: FileText, badge: filteredNotes.length },
                  { id: 'settings', label: '系統與資料設定', icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveNav(item.id)}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      {item.badge !== undefined && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${
                            active
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* 科目快速篩選 */}
            <div>
              <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                學習科目篩選
              </p>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedSubjectId('all')}
                  className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    selectedSubjectId === 'all'
                      ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100/60 dark:text-slate-400 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-slate-500" />
                    全部科目總覽
                  </span>
                </button>
                {subjects.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      selectedSubjectId === sub.id
                        ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:bg-slate-100/60 dark:text-slate-400 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${sub.dot}`} />
                      {sub.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      {tasks.filter((t) => t.subjectId === sub.id && !t.completed).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 底部使用者卡片 */}
          <div className="border-t border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center gap-3 rounded-lg bg-slate-100/80 dark:bg-slate-800/60 p-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-xs font-bold text-white">
                王小明
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium">資管系 大三</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">連續學習 6 天 🔥</p>
              </div>
            </div>
          </div>
        </aside>

        {/* ==========================================
            手機版側邊抽屜選單 (Mobile Sheet)
           ========================================== */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[80vw] bg-white dark:bg-slate-900 h-full flex flex-col border-r border-slate-200 dark:border-slate-800 p-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  <span className="font-bold">StudyFlow OS</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {[
                  { id: 'dashboard', label: '學習儀表板首頁', icon: LayoutDashboard },
                  { id: 'tasks', label: '目標任務清單', icon: CheckSquare },
                  { id: 'notes', label: '學習筆記庫', icon: FileText },
                  { id: 'settings', label: '系統與資料設定', icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                        activeNav === item.id
                          ? 'bg-slate-900 text-white dark:bg-slate-800'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* ==========================================
            右側主內容區塊 (Header + Main)
           ========================================== */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* 頂部 Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="開啟選單"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight">
                  {activeNav === 'dashboard' && '學習儀表板總覽'}
                  {activeNav === 'tasks' && '目標任務管理'}
                  {activeNav === 'notes' && '學習筆記搜尋庫'}
                  {activeNav === 'settings' && '系統與偏好設定'}
                </h2>
              </div>
            </div>

            {/* 右側工具列：深淺模式切換 */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-blue-500" />
                <span>2026年12月2日 週三</span>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="切換深色 / 淺色模式"
              >
                {darkMode ? (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" />
                    <span className="hidden sm:inline">淺色模式</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-slate-700" />
                    <span className="hidden sm:inline">深色模式</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* 主畫面內容區 */}
          <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            {/* ==========================================
                功能二：科目切換 Tabs (全站共用控制列)
               ========================================== */}
            {activeNav !== 'settings' && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xs">
                <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
                  <button
                    onClick={() => setSelectedSubjectId('all')}
                    className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                      selectedSubjectId === 'all'
                        ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-900'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    全部科目
                  </button>
                  {subjects.map((sub) => {
                    const isSelected = selectedSubjectId === sub.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => setSelectedSubjectId(sub.id)}
                        className={`shrink-0 flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-900'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className={`h-2 w-2 rounded-full ${sub.dot}`} />
                        {sub.name}
                      </button>
                    );
                  })}
                </div>
                <div className="px-2 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  目前檢視：
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedSubjectId === 'all' ? '所有課程' : getSubject(selectedSubjectId).name}
                  </span>
                </div>
              </div>
            )}

            {/* ==========================================
                分頁視圖切換
               ========================================== */}
            {activeNav === 'dashboard' && (
              <>
                {/* 功能一：學習儀表板首頁 - 頂部 4 張概況統計卡 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard
                    title="今日完成 / 總任務"
                    value={`${stats.completed} / ${stats.total}`}
                    subtitle={`尚有 ${stats.pending} 項待完成任務`}
                    icon={CheckCircle2}
                    iconColor="text-emerald-500"
                  />
                  <StatCard
                    title="本週累計學習時數"
                    value={`${stats.totalWeekHours} hr`}
                    subtitle="目標達成率 88% (+1.5hr)"
                    icon={Clock}
                    iconColor="text-blue-500"
                  />
                  <StatCard
                    title="目標任務完成率"
                    value={`${stats.completionRate}%`}
                    subtitle="持續保持專注節奏"
                    icon={Target}
                    iconColor="text-purple-500"
                    progress={stats.completionRate}
                  />
                  <StatCard
                    title="連續專注天數"
                    value="6 天"
                    subtitle="最高紀錄：12 天"
                    icon={Flame}
                    iconColor="text-amber-500"
                  />
                </div>

                {/* 儀表板主要雙欄網格 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* 左側主欄 (8 欄)：目標任務清單 + 本週學習統計 */}
                  <div className="lg:col-span-8 space-y-6">
                    <TaskSection
                      tasks={filteredTasks}
                      subjects={subjects}
                      selectedSubjectId={selectedSubjectId}
                      onToggleTask={handleToggleTask}
                      onSaveTask={handleSaveTask}
                      onDeleteTask={handleDeleteTask}
                      getSubject={getSubject}
                      compact={true}
                      onViewAll={() => setActiveNav('tasks')}
                    />

                    {/* 本週學習時數圖表與最近活動 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 本週學習時數長條圖 */}
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-base">本週學習時數統計</h3>
                            <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
                              每日目標 3h
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                            完成番茄鐘將自動累計當日學習時數
                          </p>
                        </div>

                        <div className="flex items-end justify-between gap-2 h-40 pt-4 px-1">
                          {weeklyHours.map((d) => {
                            const heightPercent = Math.min(100, Math.round((d.hours / 4.5) * 100));
                            const isToday = d.day === '三';
                            return (
                              <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group">
                                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 opacity-80 group-hover:opacity-100">
                                  {d.hours}h
                                </span>
                                <div className="w-full max-w-[32px] h-28 bg-slate-100 dark:bg-slate-800 rounded-t-md flex items-end overflow-hidden">
                                  <div
                                    style={{ height: `${heightPercent}%` }}
                                    className={`w-full rounded-t-md transition-all duration-500 ${
                                      isToday
                                        ? 'bg-blue-600 dark:bg-blue-500'
                                        : 'bg-slate-800/80 dark:bg-slate-400/80 group-hover:bg-blue-500'
                                    }`}
                                  />
                                </div>
                                <span
                                  className={`text-xs font-medium ${
                                    isToday ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500'
                                  }`}
                                >
                                  週{d.day}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* 最近活動紀錄 */}
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-base">最近學習活動</h3>
                          <Award className="h-4 w-4 text-slate-400" />
                        </div>
                        <div className="space-y-3.5">
                          {activities.slice(0, 4).map((act) => {
                            const sub = getSubject(act.subjectId);
                            return (
                              <div
                                key={act.id}
                                className="flex items-start justify-between gap-3 text-sm border-b border-slate-100 dark:border-slate-800/80 pb-3 last:border-0 last:pb-0"
                              >
                                <div className="space-y-1 min-w-0">
                                  <p className="font-medium truncate text-slate-800 dark:text-slate-200">
                                    {act.title}
                                  </p>
                                  <span
                                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${sub.badgeBg}`}
                                  >
                                    {sub.name}
                                  </span>
                                </div>
                                <span className="text-xs text-slate-400 shrink-0">{act.time}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 右側側欄 (4 欄)：番茄鐘計時器 + 筆記快速搜尋 */}
                  <div className="lg:col-span-4 space-y-6">
                    <PomodoroWidget
                      selectedSubjectId={selectedSubjectId}
                      subjects={subjects}
                      onComplete={handlePomodoroComplete}
                    />

                    <NoteSection
                      notes={filteredNotes}
                      subjects={subjects}
                      getSubject={getSubject}
                      onAddNote={handleAddNote}
                      compact={true}
                      onViewAll={() => setActiveNav('notes')}
                    />
                  </div>
                </div>
              </>
            )}

            {/* 獨立任務管理頁面 */}
            {activeNav === 'tasks' && (
              <TaskSection
                tasks={filteredTasks}
                subjects={subjects}
                selectedSubjectId={selectedSubjectId}
                onToggleTask={handleToggleTask}
                onSaveTask={handleSaveTask}
                onDeleteTask={handleDeleteTask}
                getSubject={getSubject}
                compact={false}
              />
            )}

            {/* 獨立筆記搜尋頁面 */}
            {activeNav === 'notes' && (
              <NoteSection
                notes={filteredNotes}
                subjects={subjects}
                getSubject={getSubject}
                onAddNote={handleAddNote}
                compact={false}
              />
            )}

            {/* 系統設定頁面 */}
            {activeNav === 'settings' && (
              <div className="max-w-2xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold">系統與資料管理</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    您的任務、筆記與主題偏好皆會自動儲存於瀏覽器的 localStorage 中。
                  </p>
                </div>

                <div className="flex items-center justify-between py-4 border-y border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="font-medium text-sm">介面外觀主題 (Theme)</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      切換深色模式以降低夜間學習時的眼睛疲勞
                    </p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    目前：{darkMode ? '深色模式 (Dark)' : '淺色模式 (Light)'}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm text-rose-600 dark:text-rose-400">重置範例資料</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      清除目前修改，還原為系統預設的任務與筆記資料
                    </p>
                  </div>
                  <button
                    onClick={handleResetDemoData}
                    className="rounded-lg bg-rose-600 text-white px-4 py-2 text-sm font-medium hover:bg-rose-700 transition-colors"
                  >
                    還原預設值
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. 子元件：儀表板數據卡片 (StatCard)
// ==========================================
function StatCard({ title, value, subtitle, icon: Icon, iconColor, progress }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-all hover:border-slate-300 dark:hover:border-slate-700">
      <div className="flex items-center justify-between pb-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{title}</span>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      {progress !== undefined ? (
        <div className="mt-2.5 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      ) : (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

// ==========================================
// 5. 子元件：功能三 - 目標任務清單 (TaskSection)
// ==========================================
function TaskSection({
  tasks,
  subjects,
  selectedSubjectId,
  onToggleTask,
  onSaveTask,
  onDeleteTask,
  getSubject,
  compact,
  onViewAll,
}) {
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'completed'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // 表單欄位狀態
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState(subjects[0].id);
  const [dueDate, setDueDate] = useState('2026-12-05');
  const [priority, setPriority] = useState('medium');

  const openAddModal = () => {
    setEditingTask(null);
    setTitle('');
    setSubjectId(selectedSubjectId === 'all' ? subjects[0].id : selectedSubjectId);
    setDueDate(new Date().toISOString().split('T')[0]);
    setPriority('medium');
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setSubjectId(task.subjectId);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSaveTask({
      id: editingTask?.id,
      title: title.trim(),
      subjectId,
      dueDate,
      priority,
    });
    setIsModalOpen(false);
  };

  const displayedTasks = useMemo(() => {
    let list = tasks;
    if (statusFilter === 'pending') list = list.filter((t) => !t.completed);
    if (statusFilter === 'completed') list = list.filter((t) => t.completed);
    return compact ? list.slice(0, 5) : list;
  }, [tasks, statusFilter, compact]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      {/* 標題與新增按鈕 */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base">目標任務清單</h3>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {completedCount}/{tasks.length} 已完成 ({progressPercent}%)
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            管理各科作業、複習進度與截止日期
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* 狀態篩選膠囊 */}
          <div className="flex rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 text-xs">
            {[
              { id: 'all', label: '全部' },
              { id: 'pending', label: '待完成' },
              { id: 'completed', label: '已完成' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-slate-900 text-white dark:bg-slate-800 dark:text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-3 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>新增任務</span>
          </button>
        </div>
      </div>

      {/* 完成度進度條 */}
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 mb-4 overflow-hidden">
        <div
          className="h-full bg-emerald-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 任務列表或空狀態 */}
      {displayedTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg">
          <CheckSquare className="h-8 w-8 text-slate-300 dark:text-slate-700 mb-2" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">目前沒有符合條件的任務</p>
          <p className="text-xs text-slate-400 mt-1">點擊右上方「新增任務」開始規劃學習目標</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {displayedTasks.map((task) => {
            const sub = getSubject(task.subjectId);
            const prio = PRIORITY_MAP[task.priority] || PRIORITY_MAP.medium;
            return (
              <div
                key={task.id}
                className={`group flex items-center justify-between gap-3 rounded-lg border p-3 transition-all ${
                  task.completed
                    ? 'border-slate-100 bg-slate-50/60 dark:border-slate-800/50 dark:bg-slate-900/40 opacity-70'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className="mt-0.5 text-slate-400 hover:text-emerald-500 transition-colors shrink-0"
                    aria-label="切換完成狀態"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium truncate ${
                        task.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${sub.badgeBg}`}
                      >
                        {sub.name}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${prio.className}`}
                      >
                        {prio.label}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="h-3 w-3" />
                        {task.dueDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 編輯 / 刪除操作鈕 */}
                <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEditModal(task)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="編輯任務"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="刪除任務"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {compact && tasks.length > 5 && (
        <button
          onClick={onViewAll}
          className="mt-4 w-full rounded-lg border border-slate-200 dark:border-slate-800 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
        >
          查看全部 {tasks.length} 項任務 →
        </button>
      )}

      {/* 新增 / 編輯任務 Modal (Dialog) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-base">{editingTask ? '編輯學習任務' : '新增學習任務'}</h4>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">任務名稱 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如：完成 React 元件重構"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1.5">所屬科目</label>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">優先級</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="high">高優先 (High)</option>
                    <option value="medium">中優先 (Medium)</option>
                    <option value="low">低優先 (Low)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">截止日期</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-4 py-2 text-xs font-medium hover:opacity-90"
                >
                  儲存任務
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 6. 子元件：功能四 - 番茄鐘計時器 (PomodoroWidget)
// ==========================================
function PomodoroWidget({ selectedSubjectId, subjects, onComplete }) {
  const FOCUS_SECONDS = 25 * 60;
  const BREAK_SECONDS = 5 * 60;

  const [mode, setMode] = useState('focus'); // 'focus' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionCompletedBanner, setSessionCompletedBanner] = useState(false);

  // 切換模式
  const switchMode = (nextMode) => {
    setIsRunning(false);
    setSessionCompletedBanner(false);
    setMode(nextMode);
    setSecondsLeft(nextMode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  // 倒數計時核心邏輯
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          setSessionCompletedBanner(true);
          if (mode === 'focus') {
            onComplete(25, selectedSubjectId);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode, onComplete, selectedSubjectId]);

  const handleReset = () => {
    setIsRunning(false);
    setSessionCompletedBanner(false);
    setSecondsLeft(mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');
  const totalSeconds = mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS;
  const progressPercent = Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">🍅</span>
          <h3 className="font-semibold text-base">番茄鐘專注計時</h3>
        </div>
        {/* 模式切換 Tabs */}
        <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs">
          <button
            onClick={() => switchMode('focus')}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              mode === 'focus'
                ? 'bg-white text-rose-600 shadow-xs dark:bg-slate-900 dark:text-rose-400'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            專注 25m
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              mode === 'break'
                ? 'bg-white text-emerald-600 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            休息 5m
          </button>
        </div>
      </div>

      {/* 完成一輪後的提示橫幅 */}
      {sessionCompletedBanner && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
          <span className="flex items-center gap-1.5 font-medium">
            <Bell className="h-3.5 w-3.5" />
            {mode === 'focus' ? '太棒了！專注完成，建議休息 5 分鐘' : '休息結束，準備開始下一輪專注！'}
          </span>
          <button
            onClick={() => switchMode(mode === 'focus' ? 'break' : 'focus')}
            className="underline font-semibold ml-2 shrink-0"
          >
            切換
          </button>
        </div>
      )}

      {/* 計時器視覺顯示區 */}
      <div
        className={`relative flex flex-col items-center justify-center rounded-xl py-7 px-4 border transition-colors ${
          mode === 'focus'
            ? 'bg-rose-500/5 border-rose-500/20'
            : 'bg-emerald-500/5 border-emerald-500/20'
        }`}
      >
        <span
          className={`text-[11px] font-semibold uppercase tracking-widest mb-1 ${
            mode === 'focus' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
          }`}
        >
          {mode === 'focus' ? 'FOCUS SESSION' : 'SHORT BREAK'}
        </span>
        <div className="text-5xl font-mono font-bold tracking-tight tabular-nums my-1">
          {minutes}:{seconds}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          計時科目：
          {selectedSubjectId === 'all'
            ? subjects[3].name
            : subjects.find((s) => s.id === selectedSubjectId)?.name}
        </p>

        {/* 底部細進度條 */}
        <div className="w-full max-w-[200px] h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mt-4 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              mode === 'focus' ? 'bg-rose-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 操作控制按鈕 */}
      <div className="flex items-center justify-center gap-2.5 mt-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-white shadow-xs transition-all ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-600'
              : mode === 'focus'
              ? 'bg-rose-600 hover:bg-rose-700'
              : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" />
              <span>暫停計時</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              <span>開始專注</span>
            </>
          )}
        </button>

        <button
          onClick={handleReset}
          className="flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="重設計時器"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 7. 子元件：功能五 - 筆記搜尋與檢視 (NoteSection)
// ==========================================
function NoteSection({ notes, subjects, getSubject, onAddNote, compact, onViewAll }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [viewingNote, setViewingNote] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // 新增筆記表單狀態
  const [newTitle, setNewTitle] = useState('');
  const [newSubjectId, setNewSubjectId] = useState(subjects[0].id);
  const [newTags, setNewTags] = useState('');
  const [newContent, setNewContent] = useState('');

  // 收集所有不重複標籤
  const allTags = useMemo(() => {
    const set = new Set();
    notes.forEach((n) => n.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [notes]);

  // 關鍵字與標籤雙重過濾
  const searchedNotes = useMemo(() => {
    return notes.filter((note) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesKeyword =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTag = selectedTag === 'all' || note.tags.includes(selectedTag);
      return matchesKeyword && matchesTag;
    });
  }, [notes, searchQuery, selectedTag]);

  const displayedNotes = compact ? searchedNotes.slice(0, 3) : searchedNotes;

  const handleCreateNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    const tagList = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onAddNote({
      title: newTitle.trim(),
      subjectId: newSubjectId,
      tags: tagList.length > 0 ? tagList : ['隨手筆記'],
      content: newContent.trim(),
    });
    setNewTitle('');
    setNewTags('');
    setNewContent('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="font-semibold text-base">學習筆記搜尋</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">支援關鍵字與標籤快速檢索</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>寫筆記</span>
        </button>
      </div>

      {/* 搜尋輸入框 */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜尋筆記標題、內容或關鍵字..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/60 pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* 標籤篩選列 */}
      {allTags.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
          <button
            onClick={() => setSelectedTag('all')}
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium border transition-colors ${
              selectedTag === 'all'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            全部標籤
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? 'all' : tag)}
              className={`shrink-0 flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium border transition-colors ${
                selectedTag === tag
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Tag className="h-2.5 w-2.5" />
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* 搜尋結果列表 */}
      {displayedNotes.length === 0 ? (
        <div className="py-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg">
          <p className="text-xs font-medium text-slate-500">找不到符合「{searchQuery}」的筆記</p>
        </div>
      ) : (
        <div className={compact ? 'space-y-2.5' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
          {displayedNotes.map((note) => {
            const sub = getSubject(note.subjectId);
            return (
              <div
                key={note.id}
                onClick={() => setViewingNote(note)}
                className="cursor-pointer rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 hover:border-blue-400 dark:hover:border-blue-500/60 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium ${sub.badgeBg}`}
                  >
                    {sub.name}
                  </span>
                  <span className="text-[11px] text-slate-400">{note.updatedAt}</span>
                </div>
                <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-100 line-clamp-1">
                  {note.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                  {note.content}
                </p>
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {note.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-600 dark:text-slate-300"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {compact && searchedNotes.length > 3 && (
        <button
          onClick={onViewAll}
          className="mt-3 w-full rounded-lg border border-slate-200 dark:border-slate-800 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
        >
          查看全部 {searchedNotes.length} 則筆記 →
        </button>
      )}

      {/* 檢視完整筆記彈窗 (Dialog) */}
      {viewingNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
                    getSubject(viewingNote.subjectId).badgeBg
                  }`}
                >
                  {getSubject(viewingNote.subjectId).name}
                </span>
                <span className="text-xs text-slate-400">{viewingNote.updatedAt}</span>
              </div>
              <button
                onClick={() => setViewingNote(null)}
                className="p-1 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <h4 className="text-lg font-bold">{viewingNote.title}</h4>
              <div className="flex flex-wrap gap-1.5">
                {viewingNote.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs text-slate-600 dark:text-slate-300"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950/60 p-4 text-sm leading-relaxed whitespace-pre-line border border-slate-100 dark:border-slate-800">
                {viewingNote.content}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setViewingNote(null)}
                className="rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-4 py-2 text-xs font-medium"
              >
                關閉預覽
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 新增筆記彈窗 (Dialog) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-base">新增學習筆記</h4>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNote} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">筆記標題 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如：CSS Grid 排版重點整理"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1.5">所屬科目</label>
                  <select
                    value={newSubjectId}
                    onChange={(e) => setNewSubjectId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">標籤 (逗號分隔)</label>
                  <input
                    type="text"
                    placeholder="重點, 期中考"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">筆記內容 *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="輸入課堂重點或學習心得..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-4 py-2 text-xs font-medium hover:opacity-90"
                >
                  儲存筆記
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}