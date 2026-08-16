import React, { useState } from 'react';
import { 
  CheckSquare, 
  RotateCcw, 
  Server, 
  Layout, 
  Layers, 
  Compass, 
  Cpu, 
  Flame, 
  ShieldAlert, 
  AlertOctagon, 
  CornerDownRight, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CapabilityItem } from '../types';

export const TestingCapabilities: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'specialized' | 'ai'>('all');

  const capabilities: CapabilityItem[] = [
    {
      id: 'functional',
      title: 'Functional Testing',
      description: 'Validates business logic, state flows, calculations, and data transactions against product specifications.',
      icon: 'CheckSquare',
      category: 'core',
      tag: 'Core Logic',
    },
    {
      id: 'regression',
      title: 'Regression Testing',
      description: 'Verifies existing features remain intact after new commits, dependencies updates, or database migrations.',
      icon: 'RotateCcw',
      category: 'core',
      tag: 'Continuous',
    },
    {
      id: 'api',
      title: 'API Testing',
      description: 'Tests REST, GraphQL, and webhook endpoints for schema compliance, response latency, and authorization boundaries.',
      icon: 'Server',
      category: 'core',
      tag: 'Backend',
    },
    {
      id: 'ui',
      title: 'UI Testing',
      description: 'Validates DOM interactions, responsive layouts, theme toggles, and form controls across desktop and mobile screens.',
      icon: 'Layout',
      category: 'core',
      tag: 'Frontend',
    },
    {
      id: 'e2e',
      title: 'End-to-End Testing',
      description: 'Simulates complete multi-page customer journeys from landing to signup, checkout, and email confirmations.',
      icon: 'Layers',
      category: 'core',
      tag: 'Full Flow',
    },
    {
      id: 'exploratory',
      title: 'Exploratory Testing',
      description: 'Autonomous agents intelligently navigate unexpected workflows to uncover defects that scripted tests miss.',
      icon: 'Compass',
      category: 'specialized',
      tag: 'Discovery',
    },
    {
      id: 'integration',
      title: 'Integration Testing',
      description: 'Tests communication boundaries between third-party payment gateways, auth providers, and databases.',
      icon: 'Cpu',
      category: 'core',
      tag: 'Ecosystem',
    },
    {
      id: 'smoke',
      title: 'Smoke Testing',
      description: 'Fast, high-level verification runs executed on build deploys to ensure the primary platform is operational.',
      icon: 'Flame',
      category: 'specialized',
      tag: 'Fast Gates',
    },
    {
      id: 'sanity',
      title: 'Sanity Testing',
      description: 'Targeted sanity suites validating specific hotfixes or minor patches without full regression overhead.',
      icon: 'ShieldAlert',
      category: 'specialized',
      tag: 'Hotfix Signoff',
    },
    {
      id: 'negative',
      title: 'Negative Testing',
      description: 'Submits invalid formats, expired tokens, malicious input, and unexpected parameters to verify graceful degradation.',
      icon: 'AlertOctagon',
      category: 'specialized',
      tag: 'Resilience',
    },
    {
      id: 'edge-case',
      title: 'Edge Case Testing',
      description: 'Evaluates boundary values, race conditions, time zone transitions, zero-state records, and extreme payloads.',
      icon: 'CornerDownRight',
      category: 'specialized',
      tag: 'Boundary',
    },
    {
      id: 'ai-llm',
      title: 'AI/LLM Testing',
      description: 'Evaluates prompts, hallucinations, response safety, grounding accuracy, and consistency across AI-driven features.',
      icon: 'Sparkles',
      category: 'ai',
      tag: 'AI Models',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckSquare': return CheckSquare;
      case 'RotateCcw': return RotateCcw;
      case 'Server': return Server;
      case 'Layout': return Layout;
      case 'Layers': return Layers;
      case 'Compass': return Compass;
      case 'Cpu': return Cpu;
      case 'Flame': return Flame;
      case 'ShieldAlert': return ShieldAlert;
      case 'AlertOctagon': return AlertOctagon;
      case 'CornerDownRight': return CornerDownRight;
      case 'Sparkles': return Sparkles;
      default: return CheckSquare;
    }
  };

  const filtered = activeCategory === 'all' 
    ? capabilities 
    : capabilities.filter((c) => c.category === activeCategory);

  return (
    <section id="capabilities" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Comprehensive Suite
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Complete Testing Capabilities
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Execute the full spectrum of software quality validation across frontend web applications, complex backend APIs, and modern AI workflows.
          </p>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Types ({capabilities.length})
            </button>
            <button
              onClick={() => setActiveCategory('core')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'core'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Core & E2E
            </button>
            <button
              onClick={() => setActiveCategory('specialized')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'specialized'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Exploratory & Edge Cases
            </button>
            <button
              onClick={() => setActiveCategory('ai')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'ai'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              AI & LLM Testing
            </button>
          </div>
        </div>

        {/* 12 Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={item.id}
                className="group relative rounded-xl bg-slate-900/40 border border-slate-800 p-5 hover:border-cyan-400/80 hover:bg-slate-900/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-9 h-9 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 font-sans group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="group-hover:text-cyan-400 transition-colors font-mono font-semibold">Autonomous</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
