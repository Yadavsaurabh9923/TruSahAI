'use client';

import React from 'react';
import { Network, Bot, BrainCircuit, Zap, LineChart, Cpu } from 'lucide-react';
import { FeatureCardProps } from '@/types';

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon: Icon }) => (
  <div className="group bg-card p-6 sm:p-7 md:p-8 rounded-xl md:rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 md:hover:-translate-y-2">
    
    <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 md:mb-6 group-hover:bg-primary transition-colors duration-300">
      {Icon && (
        <Icon className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary group-hover:text-white transition-colors duration-300" />
      )}
    </div>

    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">
      {title}
    </h3>

    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
      {description}
    </p>

    <div className="mt-6 h-1 w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-10"></div>
  </div>
);

const Features: React.FC = () => {
  const features = [
    {
      title: "Hybrid Graph + Vector Search",
      description: "Retrieve not just similar documents, but the right ones—by combining semantic vectors with a live knowledge graph of your business entities and relationships.",
      icon: Network
    },
    {
      title: "Automatic Knowledge Graph Construction",
      description: "Builds and maintains a knowledge graph from your docs, tickets, and tools with minimal manual modeling, reducing setup time and ongoing maintenance effort.",
      icon: Bot
    },
    {
      title: "Long-Term, Graph-Backed Memory",
      description: "Stores conversations as nodes and links, letting the agent remember past interactions and decisions across sessions instead of forgetting after a few turns.",
      icon: BrainCircuit
    },
    {
      title: "Actionable AI, Not Just Q&A",
      description: "Connects to CRMs, ticketing tools, and internal systems so the agent can safely update records, trigger workflows, or file requests—not only reply in text.",
      icon: Zap
    },
    {
      title: "Customer Journey Visibility",
      description: "See where users drop off in conversations, which flows create confusion, and which intents drive most escalations, so you know exactly what to fix.",
      icon: LineChart
    },
    {
      title: "Bring-Your-Own LLM",
      description: "Plug in your preferred LLMs—open-source or commercial—while keeping the same graph + vector layer, so you can change models without rebuilding knowledge.",
      icon: Cpu
    }
  ];

  return (
    <section 
      id="features" 
      className="relative pt-16 md:pt-28 pb-24 md:pb-28 bg-background transition-colors duration-300 overflow-hidden"
    >
      
      {/* Subtle Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/3 w-[500px] h-[400px] bg-primary/5 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-14 md:mb-20">
          <h2 className="text-sm md:text-base text-primary font-semibold tracking-widest uppercase mb-3">
            Core Differentiators
          </h2>

          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            Why TruSahAI stands out
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;