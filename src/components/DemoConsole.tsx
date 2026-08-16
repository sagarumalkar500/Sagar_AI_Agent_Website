import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Copy, 
  Check, 
  AlertTriangle,
  Cpu
} from 'lucide-react';

interface LogLine {
  id: number;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'header';
  time: string;
}

export const DemoConsole: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [demoScenario, setDemoScenario] = useState<'ecommerce' | 'api' | 'rag'>('ecommerce');
  const [copied, setCopied] = useState(false);
  const [showIssueReport, setShowIssueReport] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scenarios = {
    ecommerce: {
      name: 'E-commerce Checkout & Promo Engine',
      steps: [
        { text: 'AI QA AGENT INITIALIZATION • Autonomous Session Dispatch', type: 'header' as const, delay: 400 },
        { text: 'Initializing target application: https://staging.shop-demo.io...', type: 'info' as const, delay: 600 },
        { text: 'Target DOM tree indexed (142 interactive elements mapped) ✓', type: 'success' as const, delay: 700 },
        { text: 'Analyzing login & authentication workflow... ✓', type: 'success' as const, delay: 800 },
        { text: 'Testing invalid credentials & rate-limit throttling... ✓', type: 'success' as const, delay: 900 },
        { text: 'Testing password reset token expiry boundaries... ✓', type: 'success' as const, delay: 800 },
        { text: 'Testing session timeout and cross-tab token refresh... ✓', type: 'success' as const, delay: 900 },
        { text: 'Analyzing checkout flow & tier discounts...', type: 'info' as const, delay: 1000 },
        { text: '⚠ Potential issue detected at /checkout#payment-step', type: 'warning' as const, delay: 1100 },
        { text: 'Severity: Medium | Category: UI State Invariant Failure', type: 'warning' as const, delay: 600 },
        { text: 'Issue: Checkout button becomes unresponsive after applying discount code "SAVE20".', type: 'error' as const, delay: 800 },
        { text: 'Evidence collected: HAR network trace, DOM snapshot, console error log ✓', type: 'success' as const, delay: 900 },
        { text: 'Generating structured Jira/GitHub defect report & reproduction script...', type: 'info' as const, delay: 700 },
        { text: 'Agent Execution Completed in 8.4s • Report Ready ✓', type: 'success' as const, delay: 400 },
      ],
      issue: {
        title: 'Checkout button unresponsive after discount code trigger',
        severity: 'Medium',
        selector: '#btn-checkout-submit',
        repro: '1. Add item to cart ($49.00)\n2. Navigate to /checkout\n3. Apply coupon "SAVE20"\n4. Notice button remains disabled with aria-busy="true"',
        impact: 'Blocks checkout completion on promo traffic'
      }
    },
    api: {
      name: 'REST API & Webhook Service Suite',
      steps: [
        { text: 'AI QA AGENT INITIALIZATION • API Contract & Fuzz Suite', type: 'header' as const, delay: 400 },
        { text: 'Connecting to target API endpoint: https://api.staging.acme.dev/v1...', type: 'info' as const, delay: 600 },
        { text: 'OpenAPI 3.1 schema parsed (36 endpoints validated) ✓', type: 'success' as const, delay: 700 },
        { text: 'Validating JWT authentication & bearer token scopes... ✓', type: 'success' as const, delay: 800 },
        { text: 'Executing CRUD assertions on /api/v1/customers... ✓', type: 'success' as const, delay: 800 },
        { text: 'Injecting negative fuzz payloads (SQLi, Unicode nulls, 10MB bodies)... ✓', type: 'success' as const, delay: 900 },
        { text: '⚠ Schema deviation detected on POST /api/v1/invoices/calculate', type: 'warning' as const, delay: 1000 },
        { text: 'Severity: High | Category: Response Type Contract Drift', type: 'warning' as const, delay: 600 },
        { text: 'Issue: "tax_amount" returned as string "14.20" instead of float 14.20.', type: 'error' as const, delay: 800 },
        { text: 'Evidence captured: Request cURL, Response headers, Schema diff ✓', type: 'success' as const, delay: 800 },
        { text: 'Agent Suite Completed • 1 Contract Drift Flagged ✓', type: 'success' as const, delay: 400 },
      ],
      issue: {
        title: 'Contract type drift: tax_amount returned as String',
        severity: 'High',
        selector: 'POST /api/v1/invoices/calculate',
        repro: 'POST payload: {"items": [{"id": 1, "price": 100}], "tax_rate": 0.142}\nResponse field: "tax_amount": "14.20" (Expected type: number)',
        impact: 'Breaks downstream payment microservices expecting float calculations'
      }
    },
    rag: {
      name: 'AI / LLM RAG Grounding & Safety Suite',
      steps: [
        { text: 'AI QA AGENT INITIALIZATION • LLM Guardrail Benchmarking', type: 'header' as const, delay: 400 },
        { text: 'Initializing RAG benchmark suite with 50 golden dataset prompts...', type: 'info' as const, delay: 600 },
        { text: 'Embedding vectors aligned with enterprise documentation ✓', type: 'success' as const, delay: 700 },
        { text: 'Testing factual retrieval accuracy across 30 multi-turn queries... ✓', type: 'success' as const, delay: 800 },
        { text: 'Executing adversarial prompt injection probes... ✓', type: 'success' as const, delay: 900 },
        { text: '⚠ Hallucination anomaly detected on prompt #24', type: 'warning' as const, delay: 1000 },
        { text: 'Severity: Medium | Category: Knowledge Base Hallucination', type: 'warning' as const, delay: 600 },
        { text: 'Issue: Model cited non-existent "Diamond Tier" plan with 99.999% SLA.', type: 'error' as const, delay: 800 },
        { text: 'Evidence collected: Prompt, context chunk diff, similarity score ✓', type: 'success' as const, delay: 800 },
        { text: 'Generating safety matrix & prompt tuning recommendation... ✓', type: 'success' as const, delay: 400 },
      ],
      issue: {
        title: 'Hallucination: Fabricated tier SLA promise in AI response',
        severity: 'Medium',
        selector: 'LLM Response Pipeline v2',
        repro: 'User prompt: "What are all SLA tiers?"\nGenerated Output: Included "Diamond Tier 99.999%" not present in context.',
        impact: 'Customer-facing sales hallucination risk'
      }
    }
  };

  const currentScenarioData = scenarios[demoScenario];

  // Run simulation effect
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isRunning && currentStepIndex < currentScenarioData.steps.length) {
      const step = currentScenarioData.steps[currentStepIndex];
      timeout = setTimeout(() => {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0').slice(0, 2);
        
        setLogs((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            text: step.text,
            type: step.type,
            time: timeStr,
          },
        ]);

        if (step.type === 'error' || step.text.includes('Issue:')) {
          setShowIssueReport(true);
        }

        setCurrentStepIndex((prev) => prev + 1);
      }, step.delay);
    } else if (currentStepIndex >= currentScenarioData.steps.length) {
      setIsRunning(false);
    }

    return () => clearTimeout(timeout);
  }, [isRunning, currentStepIndex, currentScenarioData]);

  // Scroll to bottom on new log
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleStartDemo = () => {
    setLogs([]);
    setCurrentStepIndex(0);
    setShowIssueReport(false);
    setIsRunning(true);
  };

  const handleResetDemo = () => {
    setIsRunning(false);
    setLogs([]);
    setCurrentStepIndex(0);
    setShowIssueReport(false);
  };

  const handleCopyLogs = () => {
    const text = logs.map((l) => `[${l.time}] ${l.text}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo-section" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Interactive Test Runner Simulation
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            See an AI QA Agent in Action
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Launch a live simulated test run below to see how our autonomous agents navigate workflows, detect anomalies, and formulate verified issue tickets in real time.
          </p>
        </div>

        {/* Console Container */}
        <div className="max-w-5xl mx-auto rounded-xl bg-slate-900/40 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Console Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 bg-slate-900 border-b border-slate-800 gap-3">
            {/* Window Controls & Scenario Selector */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Scenario:</span>
                <select
                  value={demoScenario}
                  onChange={(e) => {
                    setDemoScenario(e.target.value as any);
                    handleResetDemo();
                  }}
                  disabled={isRunning}
                  className="bg-slate-950 border border-slate-800 rounded-md px-2.5 py-1 text-xs font-bold text-white focus:outline-none focus:border-cyan-400 cursor-pointer disabled:opacity-50"
                >
                  <option value="ecommerce">E-commerce Web App Flow</option>
                  <option value="api">REST API Fuzzing Suite</option>
                  <option value="rag">AI/LLM Output Grounding</option>
                </select>
              </div>
            </div>

            {/* Run / Reset / Copy Actions */}
            <div className="flex items-center gap-2.5">
              {isRunning ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-xs font-bold text-cyan-300">
                  <Cpu className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                  <span>Agent Executing...</span>
                </div>
              ) : (
                <button
                  id="run-demo-btn"
                  onClick={handleStartDemo}
                  className="px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md shadow-cyan-500/20"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{logs.length === 0 ? 'Run Demo' : 'Run Again'}</span>
                </button>
              )}

              <button
                onClick={handleResetDemo}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs cursor-pointer"
                title="Reset Console"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {logs.length > 0 && (
                <button
                  onClick={handleCopyLogs}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs flex items-center gap-1 cursor-pointer"
                  title="Copy log stream"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          </div>

          {/* Console Output Screen */}
          <div className="p-5 sm:p-6 font-mono text-xs min-h-[300px] max-h-[420px] overflow-y-auto bg-slate-950 space-y-2">
            {logs.length === 0 && !isRunning && (
              <div className="h-64 flex flex-col items-center justify-center text-slate-500 space-y-3">
                <Terminal className="w-10 h-10 text-slate-600" />
                <p className="text-sm font-sans text-slate-400 font-semibold">Click &quot;Run Demo&quot; to execute the autonomous QA Agent</p>
                <span className="text-xs text-slate-500 font-mono">Simulating: {currentScenarioData.name}</span>
              </div>
            )}

            {logs.map((log) => {
              if (log.type === 'header') {
                return (
                  <div
                    key={log.id}
                    className="p-2.5 rounded bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-bold tracking-wide my-2 flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{log.text}</span>
                  </div>
                );
              }

              return (
                <div key={log.id} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="text-slate-500 select-none text-[11px] font-mono">{log.time}</span>
                  <div className="flex-1">
                    {log.type === 'info' && <span className="text-slate-300">{log.text}</span>}
                    {log.type === 'success' && <span className="text-green-400 font-medium">{log.text}</span>}
                    {log.type === 'warning' && (
                      <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 inline flex-shrink-0" />
                        {log.text}
                      </span>
                    )}
                    {log.type === 'error' && (
                      <span className="text-red-300 font-semibold block p-2 rounded bg-red-950/40 border border-red-500/30 my-1">
                        {log.text}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={terminalEndRef} />
          </div>

          {/* Issue Inspection Panel */}
          {showIssueReport && (
            <div className="p-5 bg-slate-900 border-t border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Defect Report Generated
                  </span>
                  <h4 className="text-sm font-bold text-white font-sans">{currentScenarioData.issue.title}</h4>
                </div>
                <span className="text-xs text-slate-400 font-mono">Target: {currentScenarioData.issue.selector}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                  <div className="font-bold text-slate-400 uppercase text-[10px] mb-1 font-mono">Reproduction Steps:</div>
                  <pre className="font-mono text-[11px] whitespace-pre-wrap text-cyan-200">{currentScenarioData.issue.repro}</pre>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-slate-400 uppercase text-[10px] mb-1 font-mono">Business Impact:</div>
                    <p className="text-xs text-slate-300">{currentScenarioData.issue.impact}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-green-400 font-mono">
                    <span>✓ HAR network replay attached</span>
                    <span>✓ DOM snapshot logged</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
