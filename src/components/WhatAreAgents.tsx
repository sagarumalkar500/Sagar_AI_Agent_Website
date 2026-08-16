import React, { useState } from 'react';
import { 
  Brain, 
  Layers, 
  PlayCircle, 
  Eye, 
  CheckCheck, 
  FileSpreadsheet, 
  ArrowRight,
  Sparkles,
  Cpu
} from 'lucide-react';

export const WhatAreAgents: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(0);

  const steps = [
    {
      id: 'understand',
      title: 'Understand',
      short: 'Analyzes application & requirements',
      icon: Brain,
      color: 'text-cyan-400',
      description: 'The agent analyzes the application DOM structure, user flows, API schemas, and product specifications to build a deep semantic map of your system.',
      details: [
        'Parses OpenAPI / Swagger docs & UI DOM elements',
        'Infers user intent, input constraints, and critical paths',
        'Builds a live state machine of allowable transitions'
      ],
      mockSnippet: 'agent.mapProductState({ target: "web_app", depth: 4, auth: "session_token" })'
    },
    {
      id: 'plan',
      title: 'Plan',
      short: 'Identifies relevant testing scenarios',
      icon: Layers,
      color: 'text-cyan-400',
      description: 'The agent formulates risk-based testing strategies, prioritizing high-value user journeys, boundary conditions, and destructive edge cases.',
      details: [
        'Generates combinatorial test matrices automatically',
        'Prioritizes recent code delta and high-traffic flows',
        'Includes negative tests and unexpected user deviations'
      ],
      mockSnippet: 'plan.generateScenarios({ priority: "risk_weighted", edgeCases: true })'
    },
    {
      id: 'execute',
      title: 'Execute',
      short: 'Interacts with the application & tests',
      icon: PlayCircle,
      color: 'text-cyan-400',
      description: 'The agent drives real browser instances and dispatches API payloads, simulating authentic user interactions with variable network conditions.',
      details: [
        'Drives headless Chromium/WebKit/Firefox browsers',
        'Executes synthetic typing, clicks, scrolls, and drag-and-drop',
        'Simulates varying network latencies and offline states'
      ],
      mockSnippet: 'agent.dispatchSession({ browser: "chromium", auth: "guest_checkout" })'
    },
    {
      id: 'observe',
      title: 'Observe',
      short: 'Monitors behavior & system responses',
      icon: Eye,
      color: 'text-cyan-400',
      description: 'The agent records full console telemetry, network calls, DOM mutations, visual renders, and backend response payloads in real-time.',
      details: [
        'Tracks HTTP status codes, latency spikes, and 4xx/5xx errors',
        'Monitors console warnings, uncaught JS exceptions, and render loops',
        'Captures continuous DOM snapshots & visual frame buffers'
      ],
      mockSnippet: 'telemetry.capture({ network: true, console: true, domDiff: true })'
    },
    {
      id: 'validate',
      title: 'Validate',
      short: 'Compares actual vs expected behavior',
      icon: CheckCheck,
      color: 'text-cyan-400',
      description: 'The agent compares runtime results against expected business logic, schema requirements, and visual layout baselines to flag discrepancies.',
      details: [
        'Validates mathematical balances, business rules, and state changes',
        'Checks schema conformance & response contracts',
        'Filters out false positives through semantic reasoning'
      ],
      mockSnippet: 'evaluator.assertInvariants({ expectedState: "order_confirmed" })'
    },
    {
      id: 'report',
      title: 'Report',
      short: 'Generates actionable test & defect reports',
      icon: FileSpreadsheet,
      color: 'text-cyan-400',
      description: 'The agent compiles structured defect tickets with step-by-step reproduction scripts, HAR files, visual diffs, and suggested code fixes.',
      details: [
        'Exports clean markdown, Jira-ready tickets, or GitHub issues',
        'Attaches network replay HAR files and console stack traces',
        'Identifies probable root causes to save developer debugging time'
      ],
      mockSnippet: 'report.exportIssue({ format: "jira_v3", severity: "HIGH", logsIncluded: true })'
    },
  ];

  const currentStep = steps[selectedStep];
  const CurrentIcon = currentStep.icon;

  return (
    <section id="what-are-agents" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Autonomous Intelligence
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            What is an AI QA Testing Agent?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            An AI QA Testing Agent is an intelligent software system that analyzes your application, formulates intelligent test scenarios, executes user journeys, and pinpoints software defects automatically.
          </p>
        </div>

        {/* 6 Step Process Cards */}
        <div className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = selectedStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setSelectedStep(idx)}
                  className={`p-4 rounded-xl text-left transition-all duration-200 cursor-pointer border relative flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-400 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-900/30 border-slate-800 hover:bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-mono font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`}>
                        0{idx + 1}
                      </span>
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 font-sans">{step.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-tight">{step.short}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Deep-Dive Panel */}
        <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Explanation & Capabilities */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center">
                  <CurrentIcon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                    Phase 0{selectedStep + 1} of 06
                  </span>
                  <h4 className="text-2xl font-bold text-white font-sans">{currentStep.title}</h4>
                </div>
              </div>

              <p className="text-base text-slate-300 leading-relaxed">{currentStep.description}</p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  Key Agent Operations:
                </div>
                {currentStep.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Simulated Agent Code / Command Log */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span className="text-[11px] text-slate-300">agent-phase-execution.ts</span>
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase">Active</span>
                </div>

                <div className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
                  <div className="text-slate-600">// Autonomous phase execution trace</div>
                  <div className="text-cyan-300">{currentStep.mockSnippet}</div>
                  <div className="text-slate-400 pt-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Agent heuristics applied dynamically.</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-green-400 flex items-center gap-1">
                    <CheckCheck className="w-3.5 h-3.5" />
                    Verification Invariant Passed
                  </span>
                  <button
                    onClick={() => setSelectedStep((prev) => (prev + 1) % steps.length)}
                    className="text-cyan-400 hover:text-cyan-300 font-sans font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Next Phase</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
