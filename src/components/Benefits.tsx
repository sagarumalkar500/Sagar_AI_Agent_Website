import React from 'react';
import { Rocket, ShieldCheck, Repeat2, Award, ArrowUpRight } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      id: 'ship-faster',
      title: 'Ship Faster',
      description: 'Accelerate testing and release validation across pull requests, staging builds, and production deployments.',
      icon: Rocket,
      tag: 'Velocity & Speed',
      details: 'Eliminate manual release freezes and run complete multi-browser suites on every commit.',
    },
    {
      id: 'increase-coverage',
      title: 'Increase Coverage',
      description: 'Explore more scenarios, negative inputs, and unscripted boundary edge cases that manual plans overlook.',
      icon: ShieldCheck,
      tag: 'Deep Exploration',
      details: 'Uncover complex race conditions, responsive layout bugs, and API payload format drifts.',
    },
    {
      id: 'reduce-repetition',
      title: 'Reduce Repetition',
      description: 'Automate repetitive, mundane regression workflows and allow engineers to focus on core product innovation.',
      icon: Repeat2,
      tag: 'Workflow Focus',
      details: 'Free engineering teams from maintaining brittle selectors and running identical checklists daily.',
    },
    {
      id: 'improve-confidence',
      title: 'Improve Confidence',
      description: 'Detect issues earlier in the development lifecycle with reproducible, verified defect diagnostics.',
      icon: Award,
      tag: 'Release Reliability',
      details: 'Deploy major redesigns, migrations, and AI features knowing critical user journeys are guarded.',
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Engineering Impact
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Measurable Advantages for Teams
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Empower your development squads with autonomous testing agents that elevate release confidence without adding friction.
          </p>
        </div>

        {/* 4 Large Benefit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative rounded-xl bg-slate-900/40 border border-slate-800 p-8 hover:border-cyan-400/80 hover:bg-slate-900/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-800 px-3 py-1 rounded border border-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 font-sans group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-base text-slate-300 leading-relaxed font-normal mb-3">
                    {item.description}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.details}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="group-hover:text-cyan-400 transition-colors font-bold">Verified QA Outcome</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
