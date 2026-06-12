import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Code, ScanLine, Network, LineChart, Sun, Moon } from 'lucide-react';

// Views
import DashboardView from './DashboardView';
import WorkbenchView from './WorkbenchView';
import DiagnosticsView from './DiagnosticsView';
import RoadmapView from './RoadmapView';
import AnalyticsView from './AnalyticsView';

// ML Engine
import { 
  analyzeCode, 
  getDifficultyRecommendation,
  MOCK_HISTORY
} from './mlEngine';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // App Performance State (tracked over diagnostics sessions)
  const [stats, setStats] = useState({
    overallReadyScore: 68,
    efficiencyScore: 62,
    bugFreeRate: 72,
    readabilityScore: 75
  });

  // Initial Weaknesses
  const [weaknesses, setWeaknesses] = useState([
    {
      type: "Algorithmic Inefficiency",
      message: "Overlapping Subproblems: Detected exponential recursive branching without memoization. Use a cache table (dp[] or memo) to avoid duplicate calculations."
    }
  ]);

  const [lastDiagnostic, setLastDiagnostic] = useState(null);
  const [difficultyRec, setDifficultyRec] = useState(() => 
    getDifficultyRecommendation(68)
  );

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle diagnostic submission success
  const handleAnalyzeSuccess = (code, question, language) => {
    const result = analyzeCode(code, question, language);
    
    // Calculate new overall scores with capped bounds [0, 100]
    setStats(prev => {
      const newScore = Math.min(100, Math.max(10, prev.overallReadyScore + result.scoreDelta));
      const nextStats = {
        overallReadyScore: newScore,
        efficiencyScore: Math.round((prev.efficiencyScore + result.efficiencyScore) / 2),
        bugFreeRate: Math.round((prev.bugFreeRate + result.bugFreeRate) / 2),
        readabilityScore: Math.round((prev.readabilityScore + result.readabilityScore) / 2)
      };
      
      // Update difficulty recommendation based on new score
      setDifficultyRec(getDifficultyRecommendation(newScore));
      return nextStats;
    });

    // Update active weaknesses
    setWeaknesses(result.weaknesses);
    
    // Save report
    setLastDiagnostic({
      question,
      result
    });

    // Navigate to Diagnostics
    setActiveTab('diagnostics');
  };

  const handleAnalyzeStart = () => {
    // Clear previous diagnostics during runtime loading
    setLastDiagnostic(null);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-start p-4 overflow-x-hidden font-sans transition-colors duration-500">
      
      {/* 1. LAYERED BACKGROUND GIFS & MORPH BLOBS */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        { (activeTab === 'workbench' || activeTab === 'diagnostics') ? (
          <>
            {/* Light Theme Amber GIF */}
            <div 
              className="absolute inset-0 w-full h-full opacity-25 dark:opacity-0 transition-opacity duration-1000 mix-blend-luminosity" 
              style={{ 
                backgroundImage: "url('https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeG5ib2lmOXFpOTR1cmd3aGZkY3YzNnNnM3puaHUyZzJ0ZHk2dGhiayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1LAArSrLLApVu/giphy.gif')", 
                backgroundSize: "cover", 
                backgroundPosition: "center" 
              }}
            ></div>
            {/* Dark Theme Amber GIF */}
            <div 
              className="absolute inset-0 w-full h-full opacity-0 dark:opacity-15 transition-opacity duration-1000 mix-blend-screen" 
              style={{ 
                backgroundImage: "url('https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeG5ib2lmOXFpOTR1cmd3aGZkY3YzNnNnM3puaHUyZzJ0ZHk2dGhiayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1LAArSrLLApVu/giphy.gif')", 
                backgroundSize: "cover", 
                backgroundPosition: "center" 
              }}
            ></div>
          </>
        ) : (
          <>
            {/* Light Theme Tech/Dashboard GIF */}
            <div 
              className="absolute inset-0 w-full h-full opacity-30 dark:opacity-0 transition-opacity duration-1000 mix-blend-multiply saturate-50" 
              style={{ 
                backgroundImage: "url('https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTllbmg0dWRxYTUyenB2NHowZTY2d2Q5cjRtaW9yZnQ4M29jYmhybSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1zgzISaYrnMAYRJJEr/giphy.gif')", 
                backgroundSize: "cover", 
                backgroundPosition: "center" 
              }}
            ></div>
            {/* Dark Theme Tech/Dashboard GIF */}
            <div 
              className="absolute inset-0 w-full h-full opacity-0 dark:opacity-20 transition-opacity duration-1000 mix-blend-screen" 
              style={{ 
                backgroundImage: "url('https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTllbmg0dWRxYTUyenB2NHowZTY2d2Q5cjRtaW9yZnQ4M29jYmhybSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1zgzISaYrnMAYRJJEr/giphy.gif')", 
                backgroundSize: "cover", 
                backgroundPosition: "center",
                filter: "contrast(1.4) brightness(0.75)" 
              }}
            ></div>
          </>
        )}

        {/* Morphing color blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] bg-ocean-light/25 dark:bg-flame-DEFAULT/15 rounded-full blur-[100px] animate-morph pointer-events-none mix-blend-multiply dark:mix-blend-screen"></div>
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] bg-cyan-300/25 dark:bg-red-600/15 rounded-full blur-[100px] animate-morph pointer-events-none mix-blend-multiply dark:mix-blend-screen"
          style={{ animationDelay: '1.5s' }}
        ></div>
      </div>

      {/* 2. THEME SWITCHER BUTTON */}
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="fixed top-6 right-6 p-3 rounded-full glass-panel text-cyan-950 dark:text-orange-50 hover:scale-110 transition-transform z-50 shadow-lg"
      >
        {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-950" />}
      </button>

      {/* 3. APPLICATION CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl mt-4 flex flex-col gap-6">
        
        {/* Navigation / Header Header Panel */}
        <header className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 border border-white/20">
          <div className="flex items-center gap-3.5 pl-2">
            <div className="w-10 h-10 bg-gradient-to-br from-ocean to-blue-600 dark:from-flame-DEFAULT dark:to-red-700 rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
              🧠
            </div>
            <div>
              <h1 className="text-xl font-display font-extrabold tracking-tight">Intelligent Interview Assistant</h1>
              <span className="text-[10px] font-bold text-ocean dark:text-flame-light tracking-widest uppercase">DSA + Coding Analytics</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex space-x-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'workbench', label: 'Workbench', icon: <Code className="w-4 h-4" /> },
              { id: 'diagnostics', label: 'Diagnostics', icon: <ScanLine className="w-4 h-4" /> },
              { id: 'roadmap', label: 'Roadmap', icon: <Network className="w-4 h-4" /> },
              { id: 'analytics', label: 'Analytics', icon: <LineChart className="w-4 h-4" /> }
            ].map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all duration-300 rounded-xl overflow-hidden shrink-0 ${isActive ? 'text-ocean dark:text-flame-light bg-sky-100 dark:bg-orange-950/40' : 'text-cyan-800/80 dark:text-orange-200/60 hover:text-cyan-950 dark:hover:text-white hover:bg-sky-200/40 dark:hover:bg-orange-900/20'}`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-ocean dark:bg-flame-DEFAULT rounded-t-full"></span>}
                </button>
              );
            })}
          </nav>
        </header>

        {/* 4. MAIN VIEW ROUTER */}
        <main className="flex-1 pb-16">
          {activeTab === 'dashboard' && (
            <DashboardView 
              stats={stats} 
              weaknesses={weaknesses} 
              difficultyRec={difficultyRec} 
              setActiveTab={setActiveTab} 
            />
          )}

          {activeTab === 'workbench' && (
            <WorkbenchView 
              onAnalyzeStart={handleAnalyzeStart}
              onAnalyzeSuccess={handleAnalyzeSuccess} 
            />
          )}

          {activeTab === 'diagnostics' && (
            <DiagnosticsView 
              lastDiagnostic={lastDiagnostic} 
              setActiveTab={setActiveTab} 
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView 
              weaknesses={weaknesses} 
              setActiveTab={setActiveTab} 
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView 
              darkMode={darkMode} 
            />
          )}
        </main>
      </div>
    </div>
  );
}
