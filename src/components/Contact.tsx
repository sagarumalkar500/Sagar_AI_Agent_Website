import React, { useState } from 'react';
import { Mail, Linkedin, Github, Sparkles, Copy, Check, ArrowRight, MessageSquare } from 'lucide-react';

interface ContactProps {
  onOpenDemoModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenDemoModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const contactEmail = 'hello@qaagents.ai';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect With Us</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans mb-4">
            Ready to Make QA More Intelligent?
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-slate-400 mb-10 leading-relaxed font-normal">
            Let&apos;s explore how AI Testing Agents can improve your product quality and testing workflow.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              id="contact-book-demo-btn"
              onClick={onOpenDemoModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>

            <a
              id="contact-email-btn"
              href={`mailto:${contactEmail}?subject=QA%20Agents%20Inquiry`}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-sm text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Contact Us via Email</span>
            </a>
          </div>

          {/* Quick Email Copy Box & Socials */}
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 max-w-md mx-auto flex items-center justify-between gap-3 text-xs text-slate-300">
            <div className="flex items-center gap-2 font-mono">
              <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>{contactEmail}</span>
            </div>
            <button
              onClick={handleCopyEmail}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-green-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Channels */}
          <div className="mt-8 flex items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded hover:text-white hover:bg-slate-900 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-blue-400" />
              <span>LinkedIn</span>
            </a>
            <span className="text-slate-800">•</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded hover:text-white hover:bg-slate-900 transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-slate-300" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
