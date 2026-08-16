import React from 'react';
import { Zap, Compass, RefreshCw, FileText, ArrowUpRight } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const cards = [
    {
      id: 'faster-testing',
      title: 'Faster Testing',
      description: 'Reduce repetitive manual testing and accelerate regression cycles across every release.',
      icon: Zap,
      badge: 'Speed & Velocity',
      statsNote: 'Instant multi-path execution',
    },
    {
      id: 'intelligent-exploration',
      title: 'Intelligent Exploration',
      description: 'AI agents explore real application workflows autonomously to uncover deep edge cases and hidden traps.',
      icon: Compass,
      badge: 'Autonomous Discovery',
      statsNote: 'Unscripted user journey testing',
    },
    {
      id: 'continuous-quality',
      title: 'Continuous Quality',
      description: 'Run tests continuously across development, pull requests, staging, and pre-production releases.',
      icon: RefreshCw,
      badge: 'Always-On CI/CD',
      statsNote: 'Trigger on push & PRs',
    },
    {
      id: 'actionable-reports',
      title: 'Actionable Reports',
      description: 'Receive structured defect reports with root-cause insights, reproduction steps, and full DOM evidence.',
      icon: FileText,
      badge: 'Zero-Fluff Evidence',
      statsNote: 'Har, logs, and screenshots',
    },
  ];

  return (
    <section id="value-props" className="py-20 bg-slate-950 border-y border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Autonomous Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            From Static Test Scripts to Autonomous Testing Agents
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-400">
            Stop maintaining brittle selectors and scripts. Let autonomous agents understand user intent, execute realistic journeys, and report verified regressions.
          </p>
        </div>

        {/* 4 Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="group relative rounded-xl bg-slate-900/40 border border-slate-800 p-6 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Card Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700/60">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-2 font-sans group-hover:text-cyan-400 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Footer Micro-note */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>{card.statsNote}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
