import React from 'react';
import { ShieldAlert, Cpu, Sparkles, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

export default function DiagnosticsView({ 
  lastDiagnostic, 
  setActiveTab 
}) {
  if (!lastDiagnostic) {
    return (
      <div className="glass-panel p-16 rounded-[2.5rem] text-center max-w-xl mx-auto animate-fade-in">
        <div className="text-6xl mb-4">🔬</div>
        <h3 className="text-2xl font-display font-bold text-cyan-950 dark:text-white mb-2">No Diagnostics Data</h3>
        <p className="text-sm text-cyan-800/70 dark:text-orange-200/60 leading-relaxed mb-6">
          Submit a code solution inside the Workbench to trigger deep NLP parse checks and complexity analysis.
        </p>
        <button 
          onClick={() => setActiveTab('workbench')}
          className="px-6 py-3 bg-ocean dark:bg-flame-DEFAULT text-white font-bold text-sm rounded-xl hover:-translate-y-0.5 transition-transform"
        >
          Open Coding Workbench
        </button>
      </div>
    );
  }

  const { question, result } = lastDiagnostic;
  const isTimeMatch = result.timeComplexity === question.optimalTime;
  const isSpaceMatch = result.spaceComplexity === question.optimalSpace;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. HEADER SUMMARY */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight">Diagnostics Reports</h2>
          <p className="text-sm text-cyan-800/70 dark:text-orange-200/60 mt-1">
            Analyzing solution code for: <span className="font-bold text-cyan-950 dark:text-white">{question.title} ({question.id})</span>
          </p>
        </div>
        
        <span className={`px-4 py-1.5 font-bold text-xs rounded-xl uppercase tracking-wider ${
          result.timeComplexity === "Error"
            ? 'bg-rose-100 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
            : result.isOptimal
              ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
              : 'bg-amber-100 dark:bg-amber-950/30 text-amber-600 dark:text-flame-light'
        }`}>
          {result.timeComplexity === "Error" 
            ? "Syntax / Compilation Error" 
            : result.isOptimal 
              ? "Optimal Approach Found" 
              : "Sub-Optimal Approach"}
        </span>
      </div>

      {/* 2. COMPLEXITY CARD PAIR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Time Complexity Card */}
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-cyan-100/30 dark:bg-orange-950/20 rounded-full blur-xl group-hover:scale-120 transition-transform"></div>
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Cpu className="w-5 h-5 text-ocean dark:text-flame-light" />
              <h3 className="text-sm uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest">Time Complexity Audit</h3>
            </div>
            
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-4xl font-display font-extrabold tracking-tight font-mono">{result.timeComplexity}</span>
              <span className="text-xs text-cyan-800/60 dark:text-orange-200/50">analyzed runtime</span>
            </div>
          </div>

          <div className="pt-4 border-t border-cyan-100 dark:border-orange-900/10 flex justify-between items-center text-xs font-semibold">
            <span className="text-cyan-800/60 dark:text-orange-200/50">Expected Threshold:</span>
            <span className="font-bold font-mono text-cyan-950 dark:text-white">{question.optimalTime}</span>
          </div>
        </div>

        {/* Space Complexity Card */}
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-cyan-100/30 dark:bg-orange-950/20 rounded-full blur-xl group-hover:scale-120 transition-transform"></div>
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Cpu className="w-5 h-5 text-ocean dark:text-flame-light" />
              <h3 className="text-sm uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest">Space Complexity Audit</h3>
            </div>
            
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-4xl font-display font-extrabold tracking-tight font-mono">{result.spaceComplexity}</span>
              <span className="text-xs text-cyan-800/60 dark:text-orange-200/50">analyzed memory</span>
            </div>
          </div>

          <div className="pt-4 border-t border-cyan-100 dark:border-orange-900/10 flex justify-between items-center text-xs font-semibold">
            <span className="text-cyan-800/60 dark:text-orange-200/50">Expected Threshold:</span>
            <span className="font-bold font-mono text-cyan-950 dark:text-white">{question.optimalSpace}</span>
          </div>
        </div>
      </div>

      {/* 3. DIAGNOSTICS & DELTA BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Weakness log and comments */}
        <div className="glass-panel p-8 rounded-3xl lg:col-span-2">
          <h3 className="text-xs uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest mb-6">AST / NLP Trace Output</h3>
          
          {result.weaknesses.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
              <h4 className="font-bold text-sm text-cyan-950 dark:text-white">Optimal Structure Verified</h4>
              <p className="text-xs text-cyan-800/70 dark:text-orange-200/50 max-w-sm mt-1">
                The NLP parser verified clean variable scopes, cache hits, and base conditions.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {result.weaknesses.map((weak, i) => (
                <div key={i} className="p-5 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex gap-4">
                  <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest">{weak.type}</h4>
                    <p className="text-sm text-cyan-900 dark:text-orange-100 font-semibold mt-1">
                      {weak.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Readiness Delta Widget */}
        <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs uppercase font-bold text-cyan-800/80 dark:text-orange-200/70 tracking-widest mb-6">Readiness Impact</h3>
            
            <div className="flex items-center gap-4 bg-white/40 dark:bg-white/5 p-4 rounded-2xl mb-6">
              <div className="p-3 bg-ocean/10 dark:bg-flame-DEFAULT/10 rounded-xl text-3xl">
                📈
              </div>
              <div>
                <p className="text-xs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-wider">Session Score</p>
                <p className="text-3xl font-display font-extrabold text-cyan-950 dark:text-white">
                  {result.overallReadyScore}%
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-cyan-800/60 dark:text-orange-200/50">Readability index:</span>
                <span className="font-bold text-cyan-950 dark:text-white">{result.readabilityScore}%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-cyan-800/60 dark:text-orange-200/50">Efficiency rating:</span>
                <span className="font-bold text-cyan-950 dark:text-white">{result.efficiencyScore}%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-cyan-800/60 dark:text-orange-200/50">Bug-free index:</span>
                <span className="font-bold text-cyan-950 dark:text-white">{result.bugFreeRate}%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold pt-3.5 border-t border-cyan-100 dark:border-orange-900/10">
                <span className="text-cyan-800/60 dark:text-orange-200/50">Readiness Change:</span>
                <span className={`font-bold ${result.scoreDelta >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {result.scoreDelta >= 0 ? `+${result.scoreDelta}%` : `${result.scoreDelta}%`}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button 
              onClick={() => setActiveTab('workbench')}
              className="flex-1 py-2.5 bg-sky-100 dark:bg-orange-950/40 text-cyan-800 dark:text-flame-light font-bold text-xs rounded-xl hover:bg-sky-200/50 dark:hover:bg-orange-900/35 transition-colors text-center"
            >
              Refactor Code
            </button>
            <button 
              onClick={() => setActiveTab('roadmap')}
              className="flex-1 py-2.5 bg-ocean dark:bg-flame-DEFAULT text-white font-bold text-xs rounded-xl hover:-translate-y-0.5 transition-all text-center"
            >
              Update Roadmap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
