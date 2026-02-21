'use client';

import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: "Upload & Build",
      description: "Connect your data sources. Our AI automatically constructs a knowledge graph with entities and relationships."
    },
    {
      number: 2,
      title: "Deploy",
      description: "Launch your agent across all channels—web, Slack, Teams, WhatsApp. One agent, everywhere."
    },
    {
      number: 3,
      title: "Learn",
      description: "Graph-backed memory captures every conversation detail. Relationships strengthen with each interaction."
    },
    {
      number: 4,
      title: "Execute",
      description: "Connect to your systems via API. Your agent can read data, take actions, and update records."
    },
    {
      number: 5,
      title: "Improve",
      description: "Full explainability shows exactly what's working. Audit trails guide continuous optimization."
    }
  ];

  return (
    <section className="relative pt-16 md:pt-28 pb-24 md:pb-28 bg-background transition-colors duration-300 overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[400px] bg-primary/5 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-6">
            How TruSahAI Works
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
            From upload to deployment in minutes, with continuous learning built in
          </p>
        </div>

        {/* Staggered Grid Layout */}
        <div className="flex flex-wrap justify-center gap-x-10 md:gap-x-14 gap-y-14 md:gap-y-16">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group flex flex-col items-center text-center w-full sm:w-[calc(50%-2.5rem)] lg:w-[calc(33.33%-3rem)] max-w-sm"
            >

              {/* Circular Badge */}
              <div
                className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: 'var(--primary)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)'
                }}
              >
                <span className="text-white dark:text-black font-bold text-2xl sm:text-3xl">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {step.description}
              </p>

              {/* Accent Line */}
              <div className="mt-6 h-1 w-12 bg-primary rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100"></div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;