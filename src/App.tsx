import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { WhatAreAgents } from './components/WhatAreAgents';
import { HowItWorks } from './components/HowItWorks';
import { AgentCards } from './components/AgentCards';
import { TestingCapabilities } from './components/TestingCapabilities';
import { AITesting } from './components/AITesting';
import { UseCases } from './components/UseCases';
import { DemoConsole } from './components/DemoConsole';
import { WhyAIAgents } from './components/WhyAIAgents';
import { Benefits } from './components/Benefits';
import { PricingCTA } from './components/PricingCTA';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedAgentForDemo, setSelectedAgentForDemo] = useState<string | undefined>(undefined);

  const handleOpenDemoModal = (agentName?: string) => {
    setSelectedAgentForDemo(agentName);
    setIsDemoModalOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top sticky navigation */}
      <Navbar onOpenDemoModal={() => handleOpenDemoModal()} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenDemoModal={() => handleOpenDemoModal()}
          onExploreAgentsClick={() => handleScrollToSection('ai-agents')}
          onSeeHowItWorksClick={() => handleScrollToSection('how-it-works')}
        />

        {/* 2. Value Proposition (From Test Cases to Intelligent Testing Agents) */}
        <ValueProps />

        {/* 3. Educational Section: What Are QA Testing Agents? */}
        <WhatAreAgents />

        {/* 4. How It Works (6-Step Interactive Progression) */}
        <HowItWorks />

        {/* 5. A Team of AI QA Agents (6 specialized agents) */}
        <AgentCards onOpenDemoModal={(name) => handleOpenDemoModal(name)} />

        {/* 6. Testing Capabilities (12 capabilities grid) */}
        <TestingCapabilities />

        {/* 7. AI / LLM Testing (Dedicated evaluation module) */}
        <AITesting />

        {/* 8. Use Cases (SaaS, AI Startups, Product Teams, QA Teams) */}
        <UseCases onOpenDemoModal={(category) => handleOpenDemoModal(category)} />

        {/* 9. Interactive Demo Section (Simulated Agent Console) */}
        <DemoConsole />

        {/* 10. Why AI QA Agents? (Traditional vs AI-Powered) */}
        <WhyAIAgents />

        {/* 11. Benefits (Ship Faster, Increase Coverage, Reduce Repetition, Improve Confidence) */}
        <Benefits />

        {/* 12. Pricing / Pilot CTA */}
        <PricingCTA
          onOpenDemoModal={() => handleOpenDemoModal()}
          onTalkToExpertClick={() => handleScrollToSection('contact')}
        />

        {/* 13. FAQ (Accordion) */}
        <FAQ />

        {/* 14. Contact Section */}
        <Contact onOpenDemoModal={() => handleOpenDemoModal()} />
      </main>

      {/* 15. Footer */}
      <Footer />

      {/* Interactive Modal & Utility components */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialAgent={selectedAgentForDemo}
      />
      <BackToTop />
    </div>
  );
}
