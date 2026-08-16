import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Rocket, 
  Users2, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';
import { UseCaseItem } from '../types';

interface UseCasesProps {
  onOpenDemoModal: (category?: string) => void;
}

export const UseCases: React.FC<UseCasesProps> = ({ onOpenDemoModal }) => {
  const [selectedCase, setSelectedCase] = useState('saas');

  const useCases: UseCaseItem[] = [
    {
      id: 'saas',
      title: 'SaaS Companies',
      target: 'Fast-Moving Cloud Software',
      description: 'Automate end-to-end regression testing, prevent breaking payment and billing flows, and deploy with complete release confidence.',
      badge: 'High Release Velocity',
      icon: 'Building2',
      outcomes: [
        'Prevent regressions in multi-tenant authorization & permission roles',
        'Automate checkout, Stripe webhooks, and subscription lifecycle testing',
        'Integrate into GitHub Actions & GitLab CI for instant PR feedback',
        'Free engineering time from repetitive manual release check-ins'
      ]
    },
    {
      id: 'ai-startups',
      title: 'AI Startups',
      target: 'Generative AI & LLM Products',
      description: 'Systematically test AI-powered applications, agentic workflows, RAG knowledge retrievals, and prompt variations for stability and safety.',
      badge: 'Model & Workflow QA',
      icon: 'Sparkles',
      outcomes: [
        'Automate hallucination detection and response quality benchmarking',
        'Verify JSON output formats and tool-calling invariants',
        'Test multi-turn user conversation edge cases and prompt injection defenses',
        'Ensure predictable, cost-optimized token usage across user flows'
      ]
    },
    {
      id: 'product-teams',
      title: 'Product Teams',
      target: 'Feature Squads & Product Managers',
      description: 'Validate features quickly during rapid development cycles without waiting for multi-day manual QA handoffs or brittle automation maintenance.',
      badge: 'Rapid Validation',
      icon: 'Rocket',
      outcomes: [
        'Convert PRD user stories directly into automated verification suites',
        'Verify UI/UX behaviors, responsive layouts, and edge cases on preview builds',
        'Receive human-readable defect reports with video recordings & DOM logs',
        'Shorten release validation timelines from days to minutes'
      ]
    },
    {
      id: 'qa-teams',
      title: 'QA Teams',
      target: 'Quality Engineering Leaders',
      description: 'Increase testing capacity exponentially without increasing repetitive manual effort or maintaining fragile selector scripts.',
      badge: 'Capacity Multiplier',
      icon: 'Users2',
      outcomes: [
        'Offload mundane regression sweeps to autonomous AI agents',
        'Focus team effort on high-leverage exploratory & strategic quality architecture',
        'Eliminate test suite maintenance overhead through self-healing selectors',
        'Gain comprehensive traceability and actionable coverage dashboards'
      ]
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return Building2;
      case 'Sparkles': return Sparkles;
      case 'Rocket': return Rocket;
      case 'Users2': return Users2;
      default: return Building2;
    }
  };

  const currentCase = useCases.find((c) => c.id === selectedCase) || useCases[0];
  const CurrentIcon = getIcon(currentCase.icon);

  return (
    <section id="use-cases" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Tailored Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Built for Modern Software Teams
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Whether scaling a SaaS platform, deploying complex AI features, or scaling QA coverage across sprint cycles.
          </p>
        </div>

        {/* 4 Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {useCases.map((item) => {
            const Icon = getIcon(item.icon);
            const isSelected = selectedCase === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedCase(item.id)}
                className={`group relative rounded-xl p-6 transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-400 shadow-xl shadow-cyan-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 font-sans group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400 mb-3 font-mono">{item.target}</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className={isSelected ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                    {isSelected ? 'Viewing Strategy' : 'Click to inspect'}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Use Case In-depth Outcome Board */}
        <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                  Workflow Target • {currentCase.badge}
                </span>
                <h4 className="text-xl font-bold text-white font-sans">{currentCase.title} Strategy</h4>
              </div>
            </div>

            <button
              onClick={() => onOpenDemoModal(currentCase.title)}
              className="px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-cyan-500/20 flex items-center gap-2 cursor-pointer self-start lg:self-auto"
            >
              <span>Explore for {currentCase.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentCase.outcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-300 leading-relaxed font-normal">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
