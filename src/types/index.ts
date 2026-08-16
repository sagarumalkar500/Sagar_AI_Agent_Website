export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  iconName: string;
  color: string;
  capabilities: string[];
  sampleOutput: {
    title: string;
    metrics: string;
    logs: string[];
  };
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'core' | 'specialized' | 'ai';
  tag: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  icon: string;
  previewCode?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface UseCaseItem {
  id: string;
  title: string;
  target: string;
  description: string;
  outcomes: string[];
  badge: string;
  icon: string;
}
