import React from 'react';
import { Award, Target, TrendingUp, Sparkles, ChevronRight, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DashboardView({ 
  stats, 
  weaknesses, 
  difficultyRec, 
  setActiveTab 
}) {
  const score = stats.overallReadyScore;

  // Trigger confetti if score is high and user opens dashboard
  const handleCelebration = () => {
    if (score >= 80) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  React.useEffect(() => {
    handleCelebration();
  }, [score]);

  // Gauge colors based on score
  const getScoreColor = (val) => {
    if (val < 50) return "stroke-red-500 dark:stroke-red-600";
    if (val < 75) return "stroke-ocean dark:stroke-flame-DEFAULT";
    return "stroke-emerald-500 dark:stroke-emerald-400";
  };

  const getScoreTextClass = (val) => {
    if (val < 50) return "text-red-500 dark:text-red-400";
    if (val < 75) return "text-ocean dark:text-flame-light";
    return "text-emerald-500 dark:text-emerald-400";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. TOP HEADER & CELEBRATION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight">Interview Readiness Center</h2>
          <p className="text-sm text-cyan-800/70 dark:text-orange-200/60 mt-1">Real-time behavior analysis and difficulty forecasting engine.</p>
        </div>
        {score >= 80 && (
          <button 
            onClick={handleCelebration}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all"
          >
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Target Reached! Celebrate</span>
          </button>
        )}
      </div>

      {/* 2. STATS & READINESS GAUGE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Gauge card */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-ocean-light/20 dark:bg-flame-light/10 rounded-full blur-2xl group-hover:scale-120 transition-transform"></div>
          
          <h3 className="text-xs uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest mb-6">Readiness Rating</h3>
          
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* SVG radial bar */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="88" cy="88" r="76" className="stroke-cyan-100 dark:stroke-orange-950/40 fill-none" strokeWidth="12" />
              <circle 
                cx="88" 
                cy="88" 
                r="76" 
                className={`fill-none transition-all duration-1000 ease-out ${getScoreColor(score)}`} 
                strokeWidth="12" 
                strokeDasharray={2 * Math.PI * 76} 
                strokeDashoffset={2 * Math.PI * 76 * (1 - score / 100)} 
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className={`text-4xl font-display font-extrabold tracking-tighter ${getScoreTextClass(score)}`}>{score}%</span>
              <span className="text-xs font-bold text-cyan-900/60 dark:text-orange-100/50 uppercase tracking-widest mt-0.5">READY</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg font-bold text-cyan-950 dark:text-white">
              {score < 50 ? "Foundation Stage ⚠️" : score < 75 ? "Intermediate Depth ⚡" : "Production Ready! 🚀"}
            </p>
            <p className="text-xs text-cyan-800/70 dark:text-orange-200/60 mt-1">
              Based on loop patterns, dynamic memoizations, and recursion audits.
            </p>
          </div>
        </div>

        {/* Sub-scores breaking down coding behavior */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between">
          <h3 className="text-xs uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest mb-6">ML Diagnostics Breakdown</h3>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm font-bold mb-1.5">
                <span className="text-cyan-900 dark:text-orange-100">Algorithmic Efficiency</span>
                <span className="text-cyan-600 dark:text-flame-light">{stats.efficiencyScore}%</span>
              </div>
              <div className="w-full bg-cyan-100 dark:bg-orange-950/40 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-ocean dark:bg-flame-DEFAULT h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${stats.efficiencyScore}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-1.5">
                <span className="text-cyan-900 dark:text-orange-100">Bug-Free Safety</span>
                <span className="text-cyan-600 dark:text-flame-light">{stats.bugFreeRate}%</span>
              </div>
              <div className="w-full bg-cyan-100 dark:bg-orange-950/40 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-ocean dark:bg-flame-DEFAULT h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${stats.bugFreeRate}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-1.5">
                <span className="text-cyan-900 dark:text-orange-100">Code Readability</span>
                <span className="text-cyan-600 dark:text-flame-light">{stats.readabilityScore}%</span>
              </div>
              <div className="w-full bg-cyan-100 dark:bg-orange-950/40 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-ocean dark:bg-flame-DEFAULT h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${stats.readabilityScore}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-cyan-100 dark:border-orange-900/20 flex items-center justify-between text-xs text-cyan-800/70 dark:text-orange-200/50">
            <span>Weekly Accuracy Trend</span>
            <span className="font-bold flex items-center gap-1 text-emerald-500">
              <TrendingUp className="w-3.5 h-3.5" /> +4.2% delta
            </span>
          </div>
        </div>

        {/* Benchmarking for Top Tech firms */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between">
          <h3 className="text-xs uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest mb-4">Target Benchmarks</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-white/40 dark:bg-white/5 p-3 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-lg">Ⓜ️</span>
                <div>
                  <p className="font-bold text-sm text-cyan-950 dark:text-orange-50">Meta / Facebook</p>
                  <p className="text-xxs text-cyan-800/60 dark:text-orange-200/40 font-semibold uppercase">Target: 80%</p>
                </div>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${score >= 80 ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-950/30 text-rose-500 dark:text-rose-400'}`}>
                {score >= 80 ? "Matched" : "Locked"}
              </span>
            </div>

            <div className="flex items-center justify-between bg-white/40 dark:bg-white/5 p-3 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-lg">Ⓖ</span>
                <div>
                  <p className="font-bold text-sm text-cyan-950 dark:text-orange-50">Google</p>
                  <p className="text-xxs text-cyan-800/60 dark:text-orange-200/40 font-semibold uppercase">Target: 85%</p>
                </div>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${score >= 85 ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-950/30 text-rose-500 dark:text-rose-400'}`}>
                {score >= 85 ? "Matched" : "Locked"}
              </span>
            </div>

            <div className="flex items-center justify-between bg-white/40 dark:bg-white/5 p-3 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-lg">ⓐ</span>
                <div>
                  <p className="font-bold text-sm text-cyan-950 dark:text-orange-50">Amazon</p>
                  <p className="text-xxs text-cyan-800/60 dark:text-orange-200/40 font-semibold uppercase">Target: 75%</p>
                </div>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${score >= 75 ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-950/30 text-rose-500 dark:text-rose-400'}`}>
                {score >= 75 ? "Matched" : "Locked"}
              </span>
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('workbench')}
            className="w-full mt-4 py-2 bg-sky-100 dark:bg-orange-950/30 text-cyan-800 dark:text-flame-light font-bold text-xs rounded-xl hover:bg-sky-200/50 dark:hover:bg-orange-900/30 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Analyze Submissions to unlock</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. DIFFICULTY RECOMMENDATION & PERSONALIZED ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recommendation Panel */}
        <div className="glass-panel p-8 rounded-3xl lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 bg-ocean/15 dark:bg-flame-DEFAULT/15 rounded-xl">
                <Award className="w-5 h-5 text-ocean dark:text-flame-DEFAULT" />
              </div>
              <h3 className="text-lg font-display font-bold">Recommended Focus Range</h3>
            </div>
            
            <p className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white leading-tight">
              {difficultyRec.recommendation}
            </p>
            
            <div className="mt-6 space-y-3.5">
              {difficultyRec.actions.map((act, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/40 dark:bg-white/5 p-3 rounded-2xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span className="text-sm font-semibold text-cyan-900 dark:text-orange-200/90 leading-relaxed">{act}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-cyan-100 dark:border-orange-900/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-widest">Recommended Distribution</span>
              <div className="flex gap-4 mt-2 font-mono text-xs font-bold">
                <span className="text-emerald-500">Easy: {difficultyRec.distribution.Easy}</span>
                <span className="text-ocean dark:text-flame-light">Medium: {difficultyRec.distribution.Medium}</span>
                <span className="text-rose-500">Hard: {difficultyRec.distribution.Hard}</span>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('roadmap')}
              className="px-5 py-2.5 bg-ocean dark:bg-flame-DEFAULT text-white font-bold text-sm rounded-xl hover:-translate-y-0.5 shadow-lg shadow-sky-500/10 dark:shadow-orange-500/10 transition-transform"
            >
              Generate Next Roadmaps
            </button>
          </div>
        </div>

        {/* Active Weakness list */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="p-2 bg-rose-500/15 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
              </div>
              <h3 className="text-lg font-display font-bold">Topic Weakness Report</h3>
            </div>

            {weaknesses.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">🛡️</div>
                <p className="font-bold text-sm text-cyan-950 dark:text-white">Zero Weaknesses Identified</p>
                <p className="text-xs text-cyan-800/70 dark:text-orange-200/50 mt-1">Keep solving optimal solutions to maintain your shield status.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {weaknesses.map((weak, index) => (
                  <div 
                    key={index}
                    className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex gap-3.5 group hover:border-rose-500/30 transition-all"
                  >
                    <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest">{weak.type}</h4>
                      <p className="text-xs text-cyan-800 dark:text-orange-100/80 leading-relaxed font-semibold mt-1">
                        {weak.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {weaknesses.length > 0 && (
            <button 
              onClick={() => setActiveTab('diagnostics')}
              className="w-full mt-6 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl border border-rose-500/20 transition-all"
            >
              Examine Weakness AST Trace
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
