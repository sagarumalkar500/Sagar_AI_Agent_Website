import React from 'react';
import { Sparkles, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

interface PricingCTAProps {
  onOpenDemoModal: () => void;
  onTalkToExpertClick: () => void;
}

export const PricingCTA: React.FC<PricingCTAProps> = ({ onOpenDemoModal, onTalkToExpertClick }) => {
  return (
    <section id="pricing-cta" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto rounded-2xl bg-slate-900/50 border border-slate-800 p-8 sm:p-12 lg:p-16 text-center shadow-2xl relative overflow-hidden backdrop-blur-xl">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Pilot Onboarding Available</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans mb-4">
            Start Building Better Quality
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            Want to see how AI QA Agents can work with your product?
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <button
              id="cta-book-demo-btn"
              onClick={onOpenDemoModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              id="cta-talk-expert-btn"
              onClick={onTalkToExpertClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-sm text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Talk to an Expert</span>
            </button>
          </div>

          {/* Supporting Microcopy */}
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed font-mono">
            No complicated setup. Start with a focused testing workflow and expand from there.
          </p>

          {/* Feature Badges Footer */}
          <div className="mt-10 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Free Initial Workflow Discovery</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              <span>Enterprise SOC2 & Data Privacy Safe</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Deploy in Under 10 Minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
