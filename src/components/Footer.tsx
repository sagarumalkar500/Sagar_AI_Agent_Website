import React from 'react';
import { Shield, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="flex items-center gap-2.5 group cursor-pointer inline-flex"
            >
              <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:bg-cyan-400 transition-colors">
                <Shield className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white uppercase font-sans">
                QA AGENTS
              </span>
            </a>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              AI-powered quality engineering for modern software teams. Autonomous testing agents that explore, test, validate, and report issues across web applications and APIs.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#how-it-works');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#ai-agents"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#ai-agents');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  AI Agents Workforce
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#capabilities');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Testing Capabilities
                </a>
              </li>
              <li>
                <a
                  href="#ai-testing"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#ai-testing');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  AI / LLM Testing
                </a>
              </li>
              <li>
                <a
                  href="#demo-section"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#demo-section');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Console Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions & Resources */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Solutions & Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#use-cases"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#use-cases');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Use Cases & Workflows
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#benefits');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Engineering Benefits
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#faq');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  FAQ & Knowledge Base
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © 2026 QA AGENTS INC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span>BUILT FOR MODERN SOFTWARE TEAMS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
