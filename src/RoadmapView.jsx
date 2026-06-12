import React, { useState } from 'react';
import { CheckCircle2, Play, Lock, AlertTriangle, Cpu, HelpCircle, Layers } from 'lucide-react';
import { generateRoadmap } from './mlEngine';

export default function RoadmapView({ 
  weaknesses, 
  setActiveTab 
}) {
  const roadmapNodes = generateRoadmap(weaknesses);
  const [selectedNode, setSelectedNode] = useState(roadmapNodes.find(n => n.status === "active") || roadmapNodes[0]);

  const getNodeIcon = (status) => {
    switch (status) {
      case "mastered":
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case "active":
        return <Play className="w-5 h-5 text-white fill-white animate-pulse" />;
      default:
        return <Lock className="w-5 h-5 text-cyan-800/40 dark:text-orange-200/30" />;
    }
  };

  const getNodeBg = (status) => {
    switch (status) {
      case "mastered":
        return "bg-emerald-100/50 dark:bg-emerald-950/20 border-emerald-500/30";
      case "active":
        return "bg-gradient-to-br from-blue-500 to-sky-400 dark:from-orange-500 dark:to-flame-light border-ocean dark:border-flame-DEFAULT shadow-lg shadow-sky-500/20 dark:shadow-orange-500/20";
      default:
        return "bg-white/20 dark:bg-white/5 border-transparent";
    }
  };

  const getNodeText = (status) => {
    switch (status) {
      case "mastered":
        return "text-cyan-950 dark:text-orange-200";
      case "active":
        return "text-white font-extrabold";
      default:
        return "text-cyan-800/50 dark:text-orange-200/30";
    }
  };

  const getSubTopicDetails = (nodeTopic) => {
    switch (nodeTopic) {
      case "Arrays":
        return {
          focus: "Two-pointer sweeps, sliding windows, hash mappings.",
          problems: ["Two Sum", "Container With Most Water", "Subarray Sum Equals K"],
          tip: "Always check space complexity when using HashMaps."
        };
      case "Recursion":
        return {
          focus: "Decision trees, recursive branch management, exit checks.",
          problems: ["Binary Tree Max Path Sum", "Permutations", "Subsets"],
          tip: "Annotate recursion depths to avoid memory exhausts."
        };
      case "Dynamic Programming":
        return {
          focus: "Memoization tables, bottom-up tabulations, state structures.",
          problems: ["Longest Palindromic Substring", "Edit Distance", "Climbing Stairs"],
          tip: "Identify overlapping subproblems before code scripting."
        };
      case "Graphs":
        return {
          focus: "Cycle checking, topological sorts, BFS/DFS sweeps.",
          problems: ["Course Schedule", "Number of Islands", "Clone Graph"],
          tip: "Use visited hashsets to avoid recursive cycle loops."
        };
      default:
        return {
          focus: "Scale architecture integrations, database design.",
          problems: ["Design LRU Cache", "Design Twitter", "Consistent Hashing"],
          tip: "Focus on optimal communication boundaries."
        };
    }
  };

  const activeDetails = getSubTopicDetails(selectedNode.topic);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      
      {/* 1. TIMELINE TREE MAP */}
      <div className="lg:col-span-1 glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Layers className="w-5 h-5 text-ocean dark:text-flame-light" />
            <h3 className="text-md font-display font-bold">Personalized Roadmap</h3>
          </div>
          
          <div className="relative space-y-8 pl-4">
            {/* Timeline Line Connector */}
            <div className="absolute top-4 bottom-4 left-6 w-1 bg-gradient-to-b from-emerald-500 via-sky-300 to-cyan-100 dark:from-emerald-600 dark:via-orange-700 dark:to-orange-950/20 z-0"></div>
            
            {roadmapNodes.map((node, i) => {
              const isSelected = selectedNode.id === node.id;
              
              return (
                <div 
                  key={node.id} 
                  className="relative z-10 flex items-center gap-4 cursor-pointer group"
                  onClick={() => setSelectedNode(node)}
                >
                  {/* Glowing Node Button */}
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${getNodeBg(node.status)} ${isSelected ? 'scale-110 ring-4 ring-sky-300/30 dark:ring-orange-500/20' : 'group-hover:scale-105'}`}>
                    {getNodeIcon(node.status)}
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-800/50 dark:text-orange-200/40">Step {i + 1}</span>
                    <h4 className={`text-sm leading-tight transition-colors ${getNodeText(node.status)} ${isSelected ? 'font-extrabold' : 'font-semibold'}`}>
                      {node.label}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-cyan-100 dark:border-orange-900/10 text-xs text-cyan-800/70 dark:text-orange-200/50">
          * Dynamic tree automatically restructures based on the results of your code diagnostics.
        </div>
      </div>

      {/* 2. DETAILED FOCUS CARD */}
      <div className="lg:col-span-2 glass-panel p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-cyan-100 dark:bg-orange-950 text-cyan-800 dark:text-orange-300 rounded-lg">
                Topic Range: {selectedNode.topic}
              </span>
              <h3 className="text-2xl font-display font-extrabold text-cyan-950 dark:text-white mt-2 leading-tight">
                {selectedNode.label}
              </h3>
            </div>
            
            <span className={`px-3 py-1 font-bold text-xs rounded-xl uppercase tracking-wider ${selectedNode.status === 'mastered' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' : selectedNode.status === 'active' ? 'bg-sky-100 dark:bg-orange-950 text-ocean dark:text-flame-light border border-sky-200 dark:border-orange-900' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-orange-100/30'}`}>
              {selectedNode.status}
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-widest mb-2">Practice Focus Area</h4>
              <p className="text-sm font-semibold text-cyan-900 dark:text-orange-100/80 leading-relaxed">
                {activeDetails.focus}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-cyan-800/60 dark:text-orange-200/40 uppercase tracking-widest mb-3">Recommended Code Challenges</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeDetails.problems.map((prob, i) => (
                  <div key={i} className="p-4 bg-white/40 dark:bg-white/5 rounded-2xl flex flex-col justify-between hover:border-cyan-100 dark:hover:border-orange-900/30 border border-transparent transition-all">
                    <span className="font-bold text-xs text-cyan-950 dark:text-orange-50 leading-tight mb-2">{prob}</span>
                    <button 
                      onClick={() => setActiveTab('workbench')}
                      className="text-[10px] font-bold text-ocean dark:text-flame-light hover:underline text-left mt-2 flex items-center gap-0.5"
                    >
                      <span>Write Solution</span>
                      <Play className="w-2.5 h-2.5 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest">AI Engineering Heuristics</h4>
                <p className="text-xs text-cyan-800 dark:text-orange-200/85 leading-relaxed font-semibold mt-1">
                  {activeDetails.tip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {selectedNode.status !== 'locked' && (
          <div className="mt-10 pt-6 border-t border-cyan-100 dark:border-orange-900/20 flex justify-end">
            <button 
              onClick={() => setActiveTab('workbench')}
              className="px-6 py-3 bg-ocean dark:bg-flame-DEFAULT text-white font-bold text-sm rounded-xl hover:-translate-y-0.5 shadow-lg shadow-sky-500/10 dark:shadow-orange-500/10 transition-all"
            >
              Start Coding Sandbox
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
