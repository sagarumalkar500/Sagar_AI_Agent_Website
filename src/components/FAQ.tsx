import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../types';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'What are AI QA Testing Agents?',
      answer: 'AI QA Testing Agents are autonomous software systems designed to perceive and understand an application, formulate testing plans, execute user workflows in real browsers or APIs, and diagnose defects without requiring brittle, hand-coded test scripts.'
    },
    {
      question: 'How are AI QA Agents different from traditional automation?',
      answer: 'Traditional test automation relies on static scripts and rigid CSS/XPath selectors that break whenever code or layout changes occur. AI QA Agents use semantic understanding of the DOM and API schemas, enabling them to self-heal through UI redesigns, intelligently explore edge cases, and reason about unexpected failures.'
    },
    {
      question: 'Can AI Agents test web applications?',
      answer: 'Yes. AI Agents drive real headless Chromium, WebKit, and mobile viewport sessions. They execute user journeys, validate form inputs, test multi-step checkout funnels, verify dynamic client-side hydration, and monitor console errors and network traffic.'
    },
    {
      question: 'Can AI Agents test APIs?',
      answer: 'Yes. Our agents parse OpenAPI/Swagger specifications, GraphQL schemas, and REST endpoints. They generate combinatorial payload variations, inject negative fuzz testing values, validate authorization scopes, and flag schema drift.'
    },
    {
      question: 'Can AI Agents test AI/LLM applications?',
      answer: 'Yes. We provide specialized agent evaluation modules that audit LLM outputs for hallucination rates, response quality, prompt variation consistency, adversarial jailbreak resilience, and strict JSON format conformance.'
    },
    {
      question: 'Do I need to replace my existing QA automation?',
      answer: 'No. AI QA Agents complement your existing toolchain. You can keep your core unit and integration tests while deploying agents for continuous end-to-end regression, exploratory testing, and pre-release smoke checks.'
    },
    {
      question: 'Can the agents work with existing QA teams?',
      answer: 'Absolutely. AI QA Agents act as a capacity multiplier for QA and quality engineering teams, eliminating repetitive regression burdens and delivering clean, reproducible defect tickets so engineers can focus on strategic quality architecture.'
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is simple. Connect your staging environment, preview URL, or API specification. The agents will autonomously map your application workflows and begin generating and executing tests within minutes.'
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Answers to Common Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Everything you need to know about autonomous AI testing agents and how they integrate into your workflow.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-slate-900 border-cyan-400/80 shadow-lg shadow-cyan-500/5'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-sans">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-cyan-500/20 text-cyan-400 rotate-180' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-slate-400 leading-relaxed">
                    <div className="pt-3 border-t border-slate-800">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
