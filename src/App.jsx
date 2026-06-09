import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  CheckSquare, 
  Award, 
  Download, 
  Printer, 
  RefreshCw, 
  ChevronRight, 
  Zap, 
  Target, 
  BookOpen, 
  Layers, 
  Flame,
  Clock
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

// Hardcoded Datasets
const summaryStats = {
  totalGbp: 4280,
  tasksCompleted: 47,
  activeMembers: 8,
  topPerformer: {
    name: "Krisshna",
    gbp: 1115
  }
};

const participantData = [
  { rank: 1, name: "Krisshna", gbp: 1115, tasks: 11, depts: ["Tech", "Production", "Content"], topTask: "T11 AI Chatbot (200 GBP)" },
  { rank: 2, name: "Priya", gbp: 680, tasks: 9, depts: ["Sales", "Content"], topTask: "S13 Partnership (500 GBP attempted)" },
  { rank: 3, name: "Rahul", gbp: 590, tasks: 8, depts: ["Tech", "Operations"], topTask: "T09 Landing Page (110 GBP)" },
  { rank: 4, name: "Anita", gbp: 520, tasks: 7, depts: ["Content", "Operations"], topTask: "C11 Launch Pack (200 GBP)" },
  { rank: 5, name: "Dev", gbp: 480, tasks: 6, depts: ["Sales", "Product Research"], topTask: "S10 LOI Secured (200 GBP)" },
  { rank: 6, name: "Sneha", gbp: 390, tasks: 6, depts: ["Content", "Operations"], topTask: "C07 Content Audit (90 GBP)" },
  { rank: 7, name: "Arjun", gbp: 310, tasks: 5, depts: ["Production", "Operations"], topTask: "PP03 Supply Chain (100 GBP)" },
  { rank: 8, name: "Meera", gbp: 195, tasks: 4, depts: ["Operations"], topTask: "O04 Onboarding (55 GBP)" }
];

const weeklyActivityData = [
  { week: "Week 1 (May 26 - Jun 1)", tasks: 8, gbp: 580, performer: "Krisshna", dept: "Tech", notes: "Programme kickoff week" },
  { week: "Week 2 (Jun 2 - Jun 8)", tasks: 14, gbp: 980, performer: "Krisshna", dept: "Tech + Content", notes: "Strong momentum" },
  { week: "Week 3 (Jun 9 - Jun 15)", tasks: 18, gbp: 1240, performer: "Priya", dept: "Sales", notes: "Sales push begins" },
  { week: "Week 4 (Jun 16 - Jun 22)", tasks: 7, gbp: 1480, performer: "Krisshna", dept: "All depts", notes: "Cap lifted, full sprint" }
];

const departmentData = [
  { name: "Tech", tasks: 14, gbp: 1350, color: "#00FF41", contributor: "Krisshna", available: 18 },
  { name: "Sales", tasks: 8, gbp: 980, color: "#4A9EFF", contributor: "Priya", available: 12 },
  { name: "Content", tasks: 10, gbp: 890, color: "#C9A84C", contributor: "Krisshna", available: 14 },
  { name: "Operations", tasks: 9, gbp: 620, color: "#FF6B6B", contributor: "Rahul", available: 11 },
  { name: "Product Research", tasks: 4, gbp: 280, color: "#9B59B6", contributor: "Dev", available: 6 },
  { name: "Production Research", tasks: 2, gbp: 160, color: "#E67E22", contributor: "Arjun", available: 4 }
];

// Helper to format currency
const formatGbp = (num) => `${num.toLocaleString('en-GB')} GBP`;

// Custom Tooltip component for Recharts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111111] border border-[#2E2E2E] rounded-md p-3 shadow-[0_0_15px_rgba(0,0,0,0.8)] font-mono text-xs text-gray-300">
        <p className="text-white font-bold mb-1 border-b border-[#2E2E2E] pb-1">{label}</p>
        {payload.map((item, index) => (
          <p key={index} className="flex justify-between items-center gap-4 py-0.5">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color || '#00FF41' }}></span>
              {item.name}:
            </span>
            <span className="font-semibold text-white">
              {item.value} {item.name.includes("GBP") || item.name.includes("Earned") || item.dataKey === 'gbp' ? "GBP" : ""}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [lastUpdated, setLastUpdated] = useState('');

  // Update last updated timestamp dynamically
  const updateTimestamp = () => {
    const now = new Date();
    setLastUpdated(now.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }));
  };

  useEffect(() => {
    updateTimestamp();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    const headers = ["Week", "Tasks Completed", "GBP Earned", "Top Performer", "Dept Most Active", "Notes"];
    const rows = weeklyActivityData.map(w => [
      w.week,
      w.tasks,
      w.gbp,
      w.performer,
      w.dept,
      w.notes
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `GO-BRICS_Weekly_Activity_Report_${new Date().toISOString().slice(0,10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#00FF41] selection:text-black flex flex-col font-sans antialiased">
      
      {/* Header Bar */}
      <header className="border-b border-[#1A1A1A] bg-[#000000]/80 backdrop-blur-md sticky top-0 z-50 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00FF41] animate-pulse shadow-[0_0_8px_#00FF41]"></span>
              <span className="font-mono text-xs tracking-widest text-[#00FF41] uppercase">REALTIME PERFORMANCE ANALYTICS</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white print-heading-main">
              GO-BRICS Team Performance Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 font-mono mt-0.5 print-heading-sub">
              TASK_O09 | Live Team Tracker | GO-BRICS Business Lab | June 2026
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 no-print">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono bg-[#111111] px-3 py-2 rounded-md border border-[#2E2E2E]">
              <Clock size={13} className="text-[#00FF41]" />
              <span>Last updated:</span>
              <span className="text-white font-semibold">{lastUpdated}</span>
              <button 
                onClick={updateTimestamp}
                title="Refresh metrics"
                className="ml-1 text-gray-500 hover:text-[#00FF41] transition-colors active:rotate-180 duration-300"
              >
                <RefreshCw size={12} />
              </button>
            </div>

            <button 
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4.5 py-2 bg-[#00FF41] text-black font-bold rounded hover:bg-[#00D035] active:scale-95 transition-all text-xs shadow-[0_0_12px_rgba(0,255,65,0.25)]"
            >
              <Printer size={14} />
              <span>Print Report PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex-grow w-full">
        
        {/* Navigation Tabs (Hidden during Print) */}
        <div className="no-print flex border-b border-[#1A1A1A] mb-8 overflow-x-auto scrollbar-thin">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'participants', label: 'Participant Breakdown' },
            { id: 'departments', label: 'Tasks by Department' },
            { id: 'weekly', label: 'Weekly Activity' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 px-6 font-bold text-xs tracking-wider uppercase border-b-2 whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-[#00FF41] text-[#00FF41] bg-[#00FF41]/5'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Print-Only Title Header (Visible during Print only) */}
        <div className="hidden print:block mb-6 border-b border-gray-300 pb-2">
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest flex justify-between">
            <span>GO-BRICS Operations Lab</span>
            <span>Confidential Internal Document</span>
          </p>
        </div>

        {/* ==================== TAB 1: OVERVIEW ==================== */}
        <div className={`${activeTab === 'overview' ? 'block animate-fade-in' : 'hidden print:block print-force-block'}`}>
          <h2 className="hidden print:block print-section-title">Overview Summary</h2>
          
          {/* Top Row - 4 summary stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 print-grid-4">
            
            {/* Stat Card 1: Total GBP Earned */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 flex items-center justify-between glow-green-box transition-all print-card-style">
              <div>
                <p className="text-2xs font-mono uppercase text-gray-400 tracking-wider">Total GBP Earned</p>
                <p className="text-2xl font-black text-[#00FF41] mt-1 glow-green-text">
                  {formatGbp(summaryStats.totalGbp)}
                </p>
                <span className="text-[10px] font-mono text-gray-500 block mt-0.5">Pooled across team</span>
              </div>
              <div className="p-3 bg-[#00FF41]/5 border border-[#00FF41]/10 rounded-md print:bg-gray-100 print:border-gray-300">
                <TrendingUp className="text-[#00FF41] print:text-black" size={22} />
              </div>
            </div>

            {/* Stat Card 2: Tasks Completed */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 flex items-center justify-between glow-green-box transition-all print-card-style">
              <div>
                <p className="text-2xs font-mono uppercase text-gray-400 tracking-wider">Tasks Completed</p>
                <p className="text-2xl font-black text-white mt-1">
                  {summaryStats.tasksCompleted}
                </p>
                <span className="text-[10px] font-mono text-gray-500 block mt-0.5">Verified outputs done</span>
              </div>
              <div className="p-3 bg-[#2E2E2E] rounded-md print:bg-gray-100 print:border-gray-300">
                <CheckSquare className="text-gray-400 print:text-black" size={22} />
              </div>
            </div>

            {/* Stat Card 3: Active Members */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 flex items-center justify-between glow-green-box transition-all print-card-style">
              <div>
                <p className="text-2xs font-mono uppercase text-gray-400 tracking-wider">Active Members</p>
                <p className="text-2xl font-black text-white mt-1 font-mono">
                  {summaryStats.activeMembers}
                </p>
                <span className="text-[10px] font-mono text-gray-500 block mt-0.5">Assigned contributors</span>
              </div>
              <div className="p-3 bg-[#2E2E2E] rounded-md print:bg-gray-100 print:border-gray-300">
                <Users className="text-gray-400 print:text-black" size={22} />
              </div>
            </div>

            {/* Stat Card 4: Top Performer */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 flex items-center justify-between glow-green-box transition-all print-card-style">
              <div>
                <p className="text-2xs font-mono uppercase text-gray-400 tracking-wider">Top Performer</p>
                <p className="text-2xl font-black text-[#00FF41] mt-1 glow-green-text">
                  {summaryStats.topPerformer.name}
                </p>
                <span className="text-[10px] font-mono text-gray-500 block mt-0.5">
                  Earned {formatGbp(summaryStats.topPerformer.gbp)}
                </span>
              </div>
              <div className="p-3 bg-[#00FF41]/10 border border-[#00FF41]/30 rounded-md print:bg-gray-100 print:border-gray-300">
                <Award className="text-[#00FF41] print:text-black" size={22} />
              </div>
            </div>

          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 print-grid-1 print:gap-12">
            
            {/* Left Bar Chart: GBP Earned Per Participant */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 sm:p-6 print-card-style">
              <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3 print:border-gray-300">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-[#00FF41] print:text-black" />
                  <h3 className="font-bold text-sm uppercase tracking-wider text-white print:text-black">
                    GBP Earned Per Participant
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-gray-400 bg-[#0A0A0A] px-2 py-0.5 rounded border border-[#2E2E2E] print:hidden">
                  Individual Contribution
                </span>
              </div>
              
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={participantData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#888888', fontSize: 11 }} 
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <YAxis 
                      tick={{ fill: '#888888', fontSize: 11 }} 
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 255, 65, 0.04)' }} />
                    <Bar 
                      dataKey="gbp" 
                      name="GBP Earned" 
                      fill="#00FF41" 
                      radius={[4, 4, 0, 0]} 
                      maxBarSize={40} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Line Chart: Weekly GBP Trend */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 sm:p-6 print-card-style">
              <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3 print:border-gray-300">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-[#00FF41] print:text-black" />
                  <h3 className="font-bold text-sm uppercase tracking-wider text-white print:text-black">
                    Weekly GBP Trend
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-gray-400 bg-[#0A0A0A] px-2 py-0.5 rounded border border-[#2E2E2E] print:hidden">
                  Weekly Momentum
                </span>
              </div>

              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart 
                    data={weeklyActivityData}
                    margin={{ top: 10, right: 15, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#222222" />
                    <XAxis 
                      dataKey="week" 
                      tickFormatter={(value) => value.split(" ")[0]} 
                      tick={{ fill: '#888888', fontSize: 11 }}
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <YAxis 
                      tick={{ fill: '#888888', fontSize: 11 }}
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="gbp" 
                      name="GBP Earned" 
                      stroke="#00FF41" 
                      strokeWidth={3}
                      activeDot={{ r: 6, fill: '#00FF41', stroke: '#000000', strokeWidth: 2 }}
                      dot={{ r: 4, stroke: '#00FF41', strokeWidth: 2, fill: '#0A0A0A' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>

        {/* ==================== TAB 2: PARTICIPANT BREAKDOWN ==================== */}
        <div className={`${activeTab === 'participants' ? 'block animate-fade-in' : 'hidden print:block print-force-block'}`}>
          <h2 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white mb-6 border-l-3 border-[#00FF41] pl-3 print-section-title print:border-none print:pl-0">
            Participant Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 print-grid-2">
            {participantData.map((part) => {
              const progressPercent = Math.min(((part.gbp / 3000) * 100), 100).toFixed(1);
              
              return (
                <div 
                  key={part.name} 
                  className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 flex flex-col justify-between hover:border-gray-700 transition-all print-card-style"
                >
                  <div>
                    {/* Rank & Name */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-extrabold text-base text-white print:text-black flex items-center gap-2">
                        <span>{part.name}</span>
                      </h3>
                      <span className={`px-2 py-0.5 rounded font-mono font-black text-2xs ${
                        part.rank === 1 
                          ? 'bg-[#00FF41]/15 text-[#00FF41] border border-[#00FF41]/30 print:bg-green-100 print:text-green-800' 
                          : 'bg-[#2E2E2E] text-gray-400 print:bg-gray-100 print:text-gray-600'
                      }`}>
                        #{part.rank}
                      </span>
                    </div>

                    {/* Total Earned & Tasks */}
                    <div className="mb-4">
                      <p className="text-[10px] font-mono uppercase text-gray-500 print:text-gray-600">Earnings</p>
                      <p className="text-2xl font-black text-white print:text-black mt-0.5">{part.gbp.toLocaleString()} GBP</p>
                      
                      <div className="flex items-center gap-1.5 mt-1">
                        <CheckSquare size={11} className="text-[#00FF41] print:text-black" />
                        <span className="text-xs text-gray-400 print:text-gray-600 font-mono">{part.tasks} tasks completed</span>
                      </div>
                    </div>

                    {/* Progress to Target */}
                    <div className="mb-5">
                      <div className="flex justify-between items-center text-3xs font-mono mb-1.5 text-gray-400 print:text-gray-600">
                        <span>3,000 GBP target progress:</span>
                        <span className="font-bold text-[#00FF41] print:text-black">{progressPercent}%</span>
                      </div>
                      <div className="w-full bg-[#0A0A0A] h-1.5 rounded-full overflow-hidden border border-[#222222] print:border-gray-300 print:bg-gray-100">
                        <div 
                          className="bg-[#00FF41] h-full rounded-full" 
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Departments Badges */}
                    <div className="mb-4">
                      <p className="text-3xs font-mono uppercase text-gray-500 tracking-wider mb-2 print:text-gray-600">Active In</p>
                      <div className="flex flex-wrap gap-1">
                        {part.depts.map((d) => {
                          // Find match department color
                          const deptInfo = departmentData.find(dep => dep.name === d) || { color: '#888' };
                          return (
                            <span 
                              key={d} 
                              className="px-2 py-0.5 rounded text-[10px] font-semibold border"
                              style={{ 
                                color: deptInfo.color,
                                borderColor: `${deptInfo.color}35`,
                                backgroundColor: `${deptInfo.color}08`
                              }}
                            >
                              {d}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Top Task Completed */}
                    <div className="bg-[#0A0A0A]/50 border border-[#2E2E2E]/40 rounded p-2.5 font-mono text-[10px] text-gray-400 print:bg-gray-50 print:border-gray-300 print:text-black">
                      <div className="flex items-center gap-1 text-gray-500 font-bold mb-1 print:text-gray-700">
                        <Flame size={10} className="text-[#00FF41] print:text-black" />
                        <span>TOP HIGHLIGHT</span>
                      </div>
                      <p className="leading-tight text-white print:text-black font-medium">{part.topTask}</p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== TAB 3: TASKS BY DEPARTMENT ==================== */}
        <div className={`${activeTab === 'departments' ? 'block animate-fade-in' : 'hidden print:block print-force-block'}`}>
          <h2 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white mb-6 border-l-3 border-[#00FF41] pl-3 print-section-title print:border-none print:pl-0">
            Tasks by Department
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 print-grid-1 print:gap-12">
            
            {/* Pie Chart Representation */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 sm:p-6 lg:col-span-1 print-card-style">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white border-b border-[#2E2E2E] pb-3 mb-4 print:text-black print:border-gray-300">
                GBP Distribution
              </h3>
              
              <div className="h-64 w-full flex justify-center items-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="gbp"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name, props) => [`${value} GBP`, props.payload.name]}
                      contentStyle={{ backgroundColor: '#111111', borderColor: '#2E2E2E', borderRadius: '4px' }}
                      itemStyle={{ color: '#fff', fontFamily: 'monospace', fontSize: '11px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Legends */}
              <div className="grid grid-cols-2 gap-2 text-2xs font-mono mt-2">
                {departmentData.map((d) => (
                  <div key={d.name} className="flex items-center gap-1.5 py-0.5">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }}></span>
                    <span className="text-gray-400 print:text-black truncate">{d.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Comparison Bar Chart */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 sm:p-6 lg:col-span-2 print-card-style">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white border-b border-[#2E2E2E] pb-3 mb-4 print:text-black print:border-gray-300">
                Task Volume (Completed vs Available)
              </h3>
              
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={departmentData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#888888', fontSize: 10 }}
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <YAxis 
                      tick={{ fill: '#888888', fontSize: 10 }}
                      axisLine={{ stroke: '#333333' }}
                      tickLine={{ stroke: '#333333' }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                    <Legend 
                      verticalAlign="top"
                      height={36}
                      iconSize={10}
                      wrapperStyle={{ fontSize: 11, fontFamily: 'monospace' }}
                    />
                    <Bar dataKey="tasks" name="Completed Tasks" fill="#00FF41" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="available" name="Available Tasks" fill="#444444" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Department breakdown cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 print-grid-3">
            {departmentData.map((d) => (
              <div key={d.name} className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg p-5 hover:border-gray-700 transition-all print-card-style">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></span>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-white print:text-black">{d.name}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-xs font-mono border-y border-[#2E2E2E]/40 py-2.5 my-3 print:border-gray-300">
                  <div>
                    <span className="text-gray-500 uppercase text-3xs block">Completed</span>
                    <span className="text-white print:text-black font-extrabold text-sm">{d.tasks} Tasks</span>
                  </div>
                  <div>
                    <span className="text-gray-500 uppercase text-3xs block">GBP Earned</span>
                    <span className="text-[#00FF41] print:text-black font-extrabold text-sm">{d.gbp.toLocaleString()} GBP</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-mono text-2xs print:text-gray-600">Top contributor:</span>
                  <span className="font-bold text-white print:text-black flex items-center gap-1 font-mono">
                    <Award size={12} className="text-[#00FF41] print:text-black" />
                    {d.contributor}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ==================== TAB 4: WEEKLY ACTIVITY ==================== */}
        <div className={`${activeTab === 'weekly' ? 'block animate-fade-in' : 'hidden print:block print-force-block'}`}>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white border-l-3 border-[#00FF41] pl-3 print-section-title print:border-none print:pl-0 print:m-0">
              Weekly Activity Log
            </h2>

            <div className="flex items-center gap-3 no-print">
              <button 
                onClick={handleDownloadCSV}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1A1A] border border-[#2E2E2E] hover:border-gray-500 rounded text-xs text-gray-300 font-bold transition-all hover:text-white"
              >
                <Download size={13} className="text-[#00FF41]" />
                <span>Export Report CSV</span>
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto bg-[#1A1A1A] border border-[#2E2E2E] rounded-lg shadow-xl print-card-style mb-8 print:border-none print:shadow-none">
            <table className="min-w-full text-left border-collapse print-table">
              <thead>
                <tr className="border-b border-[#2E2E2E] bg-[#0E0E0E] text-2xs font-mono uppercase text-gray-400 print:border-gray-400 print:text-black print:bg-gray-100">
                  <th className="py-4 px-6 font-bold tracking-wider">Week</th>
                  <th className="py-4 px-6 font-bold tracking-wider text-center">Tasks Completed</th>
                  <th className="py-4 px-6 font-bold tracking-wider text-right">GBP Earned</th>
                  <th className="py-4 px-6 font-bold tracking-wider">Top Performer</th>
                  <th className="py-4 px-6 font-bold tracking-wider">Dept Most Active</th>
                  <th className="py-4 px-6 font-bold tracking-wider">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E2E2E] text-xs font-mono text-gray-300 print:divide-gray-300 print:text-black">
                {weeklyActivityData.map((week) => (
                  <tr key={week.week} className="hover:bg-[#202020] transition-colors duration-150 print:hover:bg-transparent">
                    <td className="py-4 px-6 font-bold text-white print:text-black">{week.week}</td>
                    <td className="py-4 px-6 text-center">{week.tasks}</td>
                    <td className="py-4 px-6 text-right text-[#00FF41] font-bold print:text-black">
                      {week.gbp.toLocaleString()} GBP
                    </td>
                    <td className="py-4 px-6 font-sans font-semibold text-white print:text-black">{week.performer}</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 bg-[#2E2E2E] border border-gray-700 rounded text-3xs text-gray-300 font-semibold print:border-gray-400 print:bg-gray-100 print:text-black">
                        {week.dept}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-sans text-gray-400 print:text-black">{week.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Insights Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print-grid-3">
            
            <div className="bg-[#1B1B1B] border border-[#2E2E2E] rounded-lg p-5 glow-green-box transition-all print-card-style">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#00FF41] print:text-black">
                <TrendingUp size={16} />
                <span>WoW Growth Summary</span>
              </div>
              <p className="text-sm font-semibold text-white print:text-black leading-relaxed">
                📈 Week-on-week GBP growth: +69% from Week 1 to Week 3
              </p>
            </div>

            <div className="bg-[#1B1B1B] border border-[#2E2E2E] rounded-lg p-5 glow-green-box transition-all print-card-style">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#4A9EFF] print:text-black">
                <Award size={16} />
                <span>Department Leader</span>
              </div>
              <p className="text-sm font-semibold text-white print:text-black leading-relaxed">
                🏆 Tech department leads with 32% of all GBP earned
              </p>
            </div>

            <div className="bg-[#1B1B1B] border border-[#2E2E2E] rounded-lg p-5 glow-green-box transition-all print-card-style">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#C9A84C] print:text-black">
                <Zap size={16} />
                <span>Future Projections</span>
              </div>
              <p className="text-sm font-semibold text-white print:text-black leading-relaxed">
                ⚡ Cap removed in Week 4 — projected finish: 4,500+ GBP
              </p>
            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#1A1A1A] bg-[#000000] py-6 text-center text-xs text-gray-500 font-mono no-print">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 GO-BRICS Operations Lab &bull; June 2026 Sprint</p>
          <p className="mt-1 text-gray-600">Build: v1.0.9 &bull; Live Tracker System</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
