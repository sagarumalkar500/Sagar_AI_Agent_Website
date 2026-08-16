import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  Play, 
  Pause, 
  RotateCcw, 
  ArrowRight, 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  Layers, 
  Terminal,
  ExternalLink,
  Cpu,
  FileSearch
} from 'lucide-react';

interface HeroProps {
  onOpenDemoModal: () => void;
  onExploreAgentsClick: () => void;
  onSeeHowItWorksClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenDemoModal,
  onExploreAgentsClick,
  onSeeHowItWorksClick,
}) => {
  const [isRunning, setIsRunning] = useState(true);
  const [progress, setProgress] = useState(88);
  const [activeTab, setActiveTab] = useState<'status' | 'logs' | 'issues'>('status');
  const [selectedApp, setSelectedApp] = useState('E-commerce Web App');

  // Simulated continuous progress tick
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return 82;
        return prev + 1;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [isRunning]);

  const testItems = [
    { title: 'Login flow validation completed', status: 'passed', time: '1.2s' },
    { title: 'Product search: 24 edge cases passed', status: 'passed', time: '2.4s' },
    { title: 'Cart Checkout: CTA delay under discount', status: 'warning', time: '0.9s' },
    { title: 'Checkout & Multi-currency Payment', status: 'passed', time: '3.1s' },
    { title: 'API Schema Contract & Header Validation', status: 'passed', time: '1.5s' },
  ];

  const agentLogs = [
    { timestamp: '10:24:02', level: 'agent', message: 'Initializing AI Agent - E-commerce App...' },
    { timestamp: '10:24:05', level: 'passed', message: '✓ Login flow validation completed' },
    { timestamp: '10:24:12', level: 'passed', message: '✓ Product search: 24 edge cases passed' },
    { timestamp: '10:24:28', level: 'warn', message: '⚠ Potential issue detected in "Cart Checkout"' },
    { timestamp: '10:24:35', level: 'agent', message: 'Analyzing regression impact and DOM invariants...' },
  ];

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-slate-950">
      {/* Background subtle grid and lighting */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-cyan-600/10 via-blue-600/10 to-indigo-600/5 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline, Value message, Micro-cards, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 w-fit">
              Autonomous Quality Engineering
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6 font-sans">
              AI QA Agents That Test Like a{' '}
              <span className="text-cyan-400 italic font-serif sm:font-sans">Real Team.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed font-normal">
              Autonomous testing agents that explore, validate, and report issues across web apps and APIs — helping teams ship reliable software 10x faster.
            </p>

            {/* 2 Micro Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-xl">
              <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/30">
                <div className="text-cyan-400 font-bold text-sm mb-1">Intelligent Exploration</div>
                <p className="text-xs text-slate-400 leading-normal">
                  Agents analyze workflows and identify unexpected edge cases.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/30">
                <div className="text-cyan-400 font-bold text-sm mb-1">Continuous Quality</div>
                <p className="text-xs text-slate-400 leading-normal">
                  Run testing continuously across your entire CI/CD pipeline.
                </p>
              </div>
            </div>

            {/* Primary Action Buttons & Link */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-1">
              <button
                id="hero-book-demo-btn"
                onClick={onOpenDemoModal}
                className="px-8 py-4 bg-slate-50 hover:bg-white text-slate-950 font-bold rounded-xl text-sm transition-all shadow-lg shadow-white/5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              <button
                id="hero-explore-agents-link"
                onClick={onExploreAgentsClick}
                className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-400 border-b border-slate-700 hover:border-cyan-400 pb-1 transition-colors cursor-pointer self-center sm:self-auto"
              >
                <span>Explore AI Testing Agents</span>
                <span>→</span>
              </button>
            </div>

            {/* Minimal trust proof ticker */}
            <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-500 font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>ZERO SCRIPTING</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>WEB APPS & APIS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>LLM EVALUATION</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual - Polished Agent Console */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Terminal Window Box */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
              {/* Window Header */}
              <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                  Agent Console v1.4
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Live</span>
                </div>
              </div>

              {/* Target App Bar with Controls */}
              <div className="px-4 py-2.5 bg-slate-900/30 border-b border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-500">Target:</span>
                  <select
                    id="hero-app-selector"
                    value={selectedApp}
                    onChange={(e) => setSelectedApp(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-xs text-cyan-300 font-semibold focus:outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    <option value="E-commerce Web App">E-commerce Web App</option>
                    <option value="SaaS Billing & Team Portal">SaaS Billing & Team Portal</option>
                    <option value="AI Assistant Workflow API">AI Assistant Workflow API</option>
                  </select>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    {isRunning ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                    <span>{isRunning ? 'Pause' : 'Resume'}</span>
                  </button>
                  <button
                    onClick={() => setProgress(35)}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 cursor-pointer"
                    title="Reset Simulation"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              {/* Sub-tabs */}
              <div className="flex border-b border-slate-800 px-4 bg-slate-950 text-xs font-mono">
                <button
                  onClick={() => setActiveTab('status')}
                  className={`py-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
                    activeTab === 'status'
                      ? 'border-cyan-400 text-cyan-400 font-bold'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span>Verification ({testItems.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('logs')}
                  className={`py-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
                    activeTab === 'logs'
                      ? 'border-cyan-400 text-cyan-400 font-bold'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span>Logs</span>
                </button>
                <button
                  onClick={() => setActiveTab('issues')}
                  className={`py-2 px-3 transition-colors border-b-2 flex items-center gap-1.5 ${
                    activeTab === 'issues'
                      ? 'border-amber-400 text-amber-400 font-bold'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span>Defects (1)</span>
                </button>
              </div>

              {/* Console Body Stream */}
              <div className="p-5 font-mono text-xs overflow-hidden leading-relaxed min-h-[220px]">
                {activeTab === 'status' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">[10:24:02]</span>
                      <span className="text-cyan-400 font-semibold">Initializing AI Agent</span>
                      <span className="text-slate-500">- {selectedApp}...</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">[10:24:05]</span>
                      <span className="text-green-400 font-bold">✓</span>
                      <span className="text-slate-300">Login flow validation completed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">[10:24:12]</span>
                      <span className="text-green-400 font-bold">✓</span>
                      <span className="text-slate-300">Product search: 24 edge cases passed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">[10:24:28]</span>
                      <span className="text-yellow-400 font-bold">⚠</span>
                      <span className="text-yellow-400">Potential issue detected in &apos;Cart Checkout&apos;</span>
                    </div>
                    <div className="ml-6 text-slate-400 border-l border-slate-800 pl-3 py-1 my-1 text-[11px] leading-normal">
                      <span className="text-slate-500">Severity:</span> Medium<br/>
                      <span className="text-slate-500">Issue:</span> CTA unresponsive after discount code apply.<br/>
                      <span className="text-slate-500">Action:</span> Collecting DOM trace and visual replay...
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">[10:24:45]</span>
                      <span className="text-cyan-400 animate-pulse font-bold">■</span>
                      <span className="text-slate-300 italic">Analyzing regression impact across routes...</span>
                    </div>
                  </div>
                )}

                {activeTab === 'logs' && (
                  <div className="space-y-2 text-[11px]">
                    {agentLogs.map((log, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <span className="text-slate-600">{log.timestamp}</span>
                        <span
                          className={`font-semibold ${
                            log.level === 'warn'
                              ? 'text-yellow-400'
                              : log.level === 'passed'
                              ? 'text-green-400'
                              : 'text-cyan-400'
                          }`}
                        >
                          {log.message}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'issues' && (
                  <div className="p-3 rounded-lg bg-yellow-950/20 border border-yellow-500/30 text-yellow-200 text-xs">
                    <div className="flex items-center justify-between mb-1 font-bold">
                      <span className="text-yellow-400">DEFECT #QA-109</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-yellow-900/40 text-yellow-300">
                        Medium
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px] mb-2">
                      Cart checkout button remains disabled after discount code validation fails, preventing retry without refresh.
                    </p>
                    <div className="text-[10px] text-slate-500 font-mono">
                      Root Cause: Unset isLoading flag on catch block in CheckoutButton.tsx
                    </div>
                  </div>
                )}

                {/* Progress bar container at bottom */}
                <div className="mt-4 pt-3 border-t border-slate-900">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                    <span>Test Coverage</span>
                    <span className="text-cyan-400">{progress}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-cyan-400 h-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Agent Micro Badges underneath console */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Test Planner</div>
                  <div className="text-[10px] text-slate-500 uppercase font-mono">AI Architecture</div>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-slate-800 bg-slate-900/50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 flex-shrink-0">
                  <FileSearch className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Defect Analyst</div>
                  <div className="text-[10px] text-slate-500 uppercase font-mono">Root Cause AI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
