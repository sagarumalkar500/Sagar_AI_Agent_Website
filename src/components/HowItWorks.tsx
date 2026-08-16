import React, { useState } from 'react';
import { 
  Plug, 
  BrainCircuit, 
  FileCode2, 
  Cpu, 
  SearchCode, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  GitBranch,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Connect',
      subtitle: 'Connect your application, environment or API',
      icon: Plug,
      description: 'Point QA Agents to your staging URL, pull request preview, OpenAPI spec, or local container. No SDK installation or code refactoring needed.',
      highlights: [
        'Supports Next.js, React, Vue, Angular, Mobile Web, and REST/GraphQL APIs',
        'Works with staging, ephemeral PR environments, and production mirrors',
        'Safe read-only execution modes and isolated test accounts'
      ],
      codeSample: `// Step 1: Connect your test target
qa.connectTarget({
  url: "https://staging.acme.com",
  auth: { type: "test_user_pool" },
  environment: "staging-us-east-1"
});`
    },
    {
      num: '02',
      title: 'Understand',
      subtitle: 'The agent understands application workflows & objectives',
      icon: BrainCircuit,
      description: 'The agent crawls the application interface and parses API definitions to build a comprehensive dependency graph of components, actions, and user flows.',
      highlights: [
        'Learns form fields, input validations, and modal dialogs',
        'Maps business constraints and interdependent state logic',
        'Automatically identifies primary conversion funnels'
      ],
      codeSample: `// Step 2: Autonomous topology exploration
const topology = await qa.discoverTopology({
  depth: "full_crawl",
  discoverDynamicRoutes: true,
  mapCriticalPaths: true
});`
    },
    {
      num: '03',
      title: 'Generate',
      subtitle: 'Generate relevant test scenarios & test cases',
      icon: FileCode2,
      description: 'The agent synthesizes realistic testing matrices covering standard happy paths, complex edge cases, localized payloads, and negative stress scenarios.',
      highlights: [
        'Generates edge-case inputs (emojis, boundary numbers, nulls)',
        'Synthesizes end-to-end multi-step transaction journeys',
        'Adapts scenarios automatically when UI changes occur'
      ],
      codeSample: `// Step 3: Test matrix synthesis
const scenarios = await qa.generateScenarios({
  riskProfile: "high_severity_focus",
  includeNegativeScenarios: true,
  fuzzInputs: true
});`
    },
    {
      num: '04',
      title: 'Execute',
      subtitle: 'The AI agent executes tests automatically',
      icon: Cpu,
      description: 'Autonomous browser instances and API workers run simultaneously across multiple viewports, rendering engines, and network conditions.',
      highlights: [
        'Drives real Chromium, WebKit, and mobile viewport sessions',
        'Executes synthetic typing, gestures, clicks, and payments',
        'Handles dynamic waiting, animations, and async hydration'
      ],
      codeSample: `// Step 4: Multi-worker execution
const execution = await qa.runAgents({
  workers: 8,
  browsers: ["desktop_chrome", "mobile_safari"],
  captureHar: true
});`
    },
    {
      num: '05',
      title: 'Analyze',
      subtitle: 'Analyze failures, responses, UI behavior & outcomes',
      icon: SearchCode,
      description: 'Failures are evaluated using semantic reasoning to eliminate false alarms and pinpoint whether issues are frontend visual glitches, API regressions, or logic flaws.',
      highlights: [
        'Zero false positives from renamed CSS classes or test IDs',
        'Correlates UI glitches with backend response payloads',
        'Classifies severity based on user impact and revenue risk'
      ],
      codeSample: `// Step 5: Heuristic failure analysis
const findings = await qa.analyzeFailures({
  deduplicate: true,
  rootCauseEstimation: true,
  filterNoise: true
});`
    },
    {
      num: '06',
      title: 'Report',
      subtitle: 'Generate detailed test results & actionable defect reports',
      icon: CheckCircle2,
      description: 'Receive crystal-clear defect tickets in Jira, GitHub, Slack, or email with step-by-step reproduction scripts, video clips, and network replay logs.',
      highlights: [
        'Jira / GitHub / Linear sync with reproducible test steps',
        'Includes DOM diffs, network HAR dumps, and screenshots',
        'Executive summaries for release sign-offs and compliance'
      ],
      codeSample: `// Step 6: Automated ticket creation & PR feedback
await qa.publishReport({
  channels: ["github_pr_comment", "slack_releases", "jira"],
  blockOnCritical: true
});`
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            End-to-End Lifecycle
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            How AI QA Agents Work
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            From seamless zero-code connection to autonomous exploration and developer-ready defect tickets.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className={`group relative rounded-xl p-6 transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                  isActive
                    ? 'bg-slate-900 border-cyan-400 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900/30 border-slate-800 hover:bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                      Step {step.num}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1.5 font-sans group-hover:text-cyan-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-cyan-400 mb-3 font-mono">{step.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">{step.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className={isActive ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                    {isActive ? 'Active Stage' : 'View execution sample'}
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-cyan-400 rotate-90' : 'text-slate-500'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Step Code & Diagnostic Deep Dive */}
        <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase mb-1">
                <span>Phase {steps[activeStep].num} Breakdown</span>
                <span>•</span>
                <span>{steps[activeStep].title}</span>
              </div>
              <h4 className="text-xl font-bold text-white font-sans">{steps[activeStep].subtitle}</h4>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-slate-400">Step {activeStep + 1} of 6</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs cursor-pointer border border-slate-700"
                >
                  Prev
                </button>
                <button
                  onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Automated Execution Details:
              </div>
              <div className="space-y-2.5">
                {steps[activeStep].highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs overflow-x-auto text-slate-200">
                <div className="flex items-center justify-between text-slate-500 mb-2 pb-2 border-b border-slate-800">
                  <span className="text-slate-400 text-[11px]">workflow-agent.config.ts</span>
                  <span className="text-green-400 text-[11px] flex items-center gap-1 font-mono">
                    <Sparkles className="w-3 h-3" /> Ready
                  </span>
                </div>
                <pre className="text-cyan-300 leading-relaxed font-mono text-[12px]">{steps[activeStep].codeSample}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
