import React from 'react';
import { Check, X, Sparkles, AlertCircle } from 'lucide-react';

export const WhyAIAgents: React.FC = () => {
  const comparisons = [
    {
      feature: 'Execution Model',
      traditional: 'Manual test execution & brittle script runs',
      ai: 'Autonomous execution across real browser & API sessions',
    },
    {
      feature: 'Regression Cycles',
      traditional: 'Repetitive, multi-day release cycles & bottleneck queues',
      ai: 'Continuous regression with intelligent impact selection',
    },
    {
      feature: 'Exploration Depth',
      traditional: 'Limited happy path scripts & predetermined paths',
      ai: 'Intelligent exploration discovering edge cases & unexpected states',
    },
    {
      feature: 'Test Creation & Maintenance',
      traditional: 'Time-consuming manual authoring & broken CSS selector fixes',
      ai: 'AI-assisted test generation with self-healing DOM invariants',
    },
    {
      feature: 'Defect Discovery',
      traditional: 'Reactive detection after customer escalations in production',
      ai: 'Earlier issue detection during PR & staging validation',
    },
  ];

  return (
    <section id="why-ai-agents" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Direct Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Traditional QA vs AI-Powered QA
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            See how autonomous QA testing agents compare against legacy manual and script-heavy workflows.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional QA Card */}
          <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">Legacy Approach</span>
                  <h3 className="text-xl font-bold text-slate-300 font-sans">Traditional QA</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-slate-500" />
                </div>
              </div>

              <div className="space-y-4">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-slate-500" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 mb-0.5 font-mono">{item.feature}</div>
                      <p className="text-sm text-slate-400 leading-relaxed font-normal">{item.traditional}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-500 font-mono">
              High maintenance overhead & slower release cadence.
            </div>
          </div>

          {/* AI QA Agents Card */}
          <div className="relative rounded-xl bg-slate-900 border border-cyan-400/80 p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-cyan-500/20">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    The Modern Standard
                  </span>
                  <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                    AI QA Agents
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center">
                  <Check className="w-5 h-5 text-cyan-400" />
                </div>
              </div>

              <div className="space-y-4">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-950 border border-cyan-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-cyan-400 mb-0.5 font-mono">{item.feature}</div>
                      <p className="text-sm text-slate-200 font-medium leading-relaxed">{item.ai}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs text-cyan-300 font-mono font-bold">
              <span>Continuous validation at machine speed</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
