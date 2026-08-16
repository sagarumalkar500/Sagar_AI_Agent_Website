import React, { useState } from 'react';
import { 
  Bot, 
  FileText, 
  Workflow, 
  Server, 
  Layout, 
  History, 
  Bug, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  ExternalLink,
  Zap,
  Shield,
  Activity,
  Cpu
} from 'lucide-react';
import { Agent } from '../types';

interface AgentCardsProps {
  onOpenDemoModal: (agentName?: string) => void;
  onSelectAgentForDetail?: (agent: Agent) => void;
}

export const AgentCards: React.FC<AgentCardsProps> = ({ onOpenDemoModal, onSelectAgentForDetail }) => {
  const [selectedAgentId, setSelectedAgentId] = useState('functional');

  const agents: Agent[] = [
    {
      id: 'planner',
      name: 'AI Test Planner',
      role: 'Scenario Architecture & Requirement Decomposition',
      description: 'Automatically converts requirements, Jira stories, and OpenAPI schemas into comprehensive, prioritized test scenario graphs.',
      iconName: 'FileText',
      color: 'text-cyan-400',
      capabilities: [
        'Requirement analysis & gap detection',
        'Automated test scenario generation',
        'Edge case & boundary identification',
        'Risk-based test execution prioritization',
      ],
      sampleOutput: {
        title: 'Requirement Matrix: Checkout v2.3',
        metrics: '42 Scenarios Generated • 8 High Risk Identified',
        logs: [
          'Decomposed PRD: "One-Click Guest Checkout"',
          'Synthesized 14 happy paths & 28 boundary stress permutations',
          'Flagged 3 unhandled failure modes in payment retry logic'
        ]
      }
    },
    {
      id: 'functional',
      name: 'AI Functional Tester',
      role: 'Autonomous End-to-End Workflow Execution',
      description: 'Tests application functionality through realistic, unscripted user workflows that mimic how actual customers interact with your product.',
      iconName: 'Workflow',
      color: 'text-cyan-400',
      capabilities: [
        'End-to-end user workflow execution',
        'Complex functional regression testing',
        'Unscripted exploratory journey testing',
        'Dynamic state & session continuity validation',
      ],
      sampleOutput: {
        title: 'Run: E-Commerce Multi-Cart Validation',
        metrics: '100% Core Flows Tested • 3 Anomalies Detected',
        logs: [
          'Navigated catalog -> added items -> applied tiered coupon',
          'Validated cart subtotal across multiple currency conversions',
          'Simulated back-button navigation during payment gateway redirect'
        ]
      }
    },
    {
      id: 'api',
      name: 'AI API Tester',
      role: 'Backend Services, Contracts & Payload Fuzzing',
      description: 'Validates APIs, webhooks, and backend microservices for contract compliance, payload resilience, and strict negative error handling.',
      iconName: 'Server',
      color: 'text-cyan-400',
      capabilities: [
        'Strict OpenAPI / GraphQL schema validation',
        'Request / response invariant assertions',
        'Negative testing & fuzz payload injection',
        'Cross-service integration & webhook verification',
      ],
      sampleOutput: {
        title: 'REST Service Suite: /api/v1/orders',
        metrics: '128 Endpoints Fuzzed • 0 Schema Drift',
        logs: [
          'Tested 24 HTTP method permutations against rate limits',
          'Injected SQLi/XSS/Malformed UTF-8 into string payloads',
          'Verified 422 Unprocessable Entity responses adhere to spec'
        ]
      }
    },
    {
      id: 'ui',
      name: 'AI UI Tester',
      role: 'Visual Layout, Accessibility & DOM Interaction',
      description: 'Tests modern web application interfaces across multiple viewports, dynamic component states, complex form inputs, and responsive breakpoints.',
      iconName: 'Layout',
      color: 'text-cyan-400',
      capabilities: [
        'Deep UI & DOM interaction validation',
        'Multi-step dynamic form testing',
        'Complex navigation & modal dialog handling',
        'Cross-browser and mobile responsive scenarios',
      ],
      sampleOutput: {
        title: 'UI Inspection: Design System Components',
        metrics: '6 Responsive Breakpoints Checked • 0 Layout Shifts',
        logs: [
          'Tested sticky navigation across 320px to 2560px viewports',
          'Validated focus trap inside animated modal overlays',
          'Verified color contrast & ARIA attributes on interactive tabs'
        ]
      }
    },
    {
      id: 'regression',
      name: 'AI Regression Agent',
      role: 'Impact-Aware Release & PR Verification',
      description: 'Automatically identifies and executes relevant regression scenarios by analyzing code changes, past flaky tests, and high-impact user flows.',
      iconName: 'History',
      color: 'text-cyan-400',
      capabilities: [
        'Intelligent regression test selection',
        'Targeted PR and release branch validation',
        'Historical failure probability scoring',
        'Fast smoke test gatekeeper for CI/CD pipelines',
      ],
      sampleOutput: {
        title: 'PR #418: Impact Analysis & Regression Run',
        metrics: '18 Target Tests Selected from 350 Total Suite',
        logs: [
          'Parsed git diff on /src/billing/stripe-webhook.ts',
          'Selected 18 high-confidence test paths affecting invoicing',
          'Executed in 42 seconds with zero test suite bloat'
        ]
      }
    },
    {
      id: 'defect',
      name: 'AI Defect Analyst',
      role: 'Root Cause Classification & Evidence Curation',
      description: 'Analyzes failed test runs, strips environmental noise, clusters duplicate issues, and generates developer-ready tickets with full reproduction steps.',
      iconName: 'Bug',
      color: 'text-cyan-400',
      capabilities: [
        'Automated failure root cause analysis',
        'Intelligent defect severity classification',
        'Duplicate & flaky failure cluster filtering',
        'Step-by-step reproduction scripts & HAR dumps',
      ],
      sampleOutput: {
        title: 'Triage Report: Defect #QA-891',
        metrics: 'Severity: High • Classification: Race Condition',
        logs: [
          'Correlated 504 Gateway Timeout with concurrent cart updates',
          'Extracted HAR replay payload & minimized reproduction script',
          'Created Jira issue with video snippet and suggested patch'
        ]
      }
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'FileText': return FileText;
      case 'Workflow': return Workflow;
      case 'Server': return Server;
      case 'Layout': return Layout;
      case 'History': return History;
      case 'Bug': return Bug;
      default: return Bot;
    }
  };

  const currentAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];
  const CurrentIcon = getIcon(currentAgent.iconName);

  return (
    <section id="ai-agents" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Autonomous Workforce
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            A Specialized Team of AI QA Agents
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Each agent has domain-specific intelligence for planning, functional validation, API testing, UI layout inspection, regression filtering, and root-cause analysis.
          </p>
        </div>

        {/* 6 Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {agents.map((agent) => {
            const Icon = getIcon(agent.iconName);
            const isSelected = selectedAgentId === agent.id;

            return (
              <div
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
                className={`group relative rounded-xl p-6 transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-400 shadow-xl shadow-cyan-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Card Header with Icon */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40 uppercase">
                        Active Agent
                      </span>
                    )}
                  </div>

                  {/* Agent Title & Role */}
                  <h3 className="text-lg font-bold text-white mb-1 font-sans group-hover:text-cyan-400 transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400 mb-3 font-mono">{agent.role}</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal mb-5">
                    {agent.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 pt-3 border-t border-slate-800/80">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                      Capabilities:
                    </div>
                    {agent.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDemoModal(agent.name);
                    }}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Deploy Agent</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-slate-500 text-[11px] font-mono">Click to inspect</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Agent Inspection Console Drawer */}
        <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-bold text-white font-sans">{currentAgent.name}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
                    Diagnostics Active
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{currentAgent.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onOpenDemoModal(currentAgent.name)}
                className="px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-cyan-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Test With {currentAgent.name}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Agent Overview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Execution Profile:
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {currentAgent.description}
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div className="font-medium text-slate-300 flex items-center justify-between">
                  <span>Autonomy Rating</span>
                  <span className="font-mono text-cyan-400 font-bold">Level 4 (Autonomous)</span>
                </div>
                <div className="font-medium text-slate-300 flex items-center justify-between">
                  <span>Supported Surface</span>
                  <span className="text-slate-400">Web App, Mobile Viewport, REST / GraphQL</span>
                </div>
                <div className="font-medium text-slate-300 flex items-center justify-between">
                  <span>Self-Healing Invariants</span>
                  <span className="text-green-400 font-medium">Semantic DOM Trace</span>
                </div>
              </div>
            </div>

            {/* Agent Live Telemetry Window */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between text-slate-400 pb-3 mb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                    <span className="text-cyan-300 font-bold">{currentAgent.sampleOutput.title}</span>
                  </div>
                  <span className="text-[11px] text-slate-500">{currentAgent.sampleOutput.metrics}</span>
                </div>

                <div className="space-y-2 text-slate-300 text-[11px]">
                  {currentAgent.sampleOutput.logs.map((log, lIdx) => (
                    <div key={lIdx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">›</span>
                      <span className="leading-relaxed">{log}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="text-green-400">✓ Diagnostic stream verified</span>
                  <span className="font-mono">latency: 18ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
