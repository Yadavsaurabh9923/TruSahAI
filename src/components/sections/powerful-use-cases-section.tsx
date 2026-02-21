'use client';

import React from 'react';

const PowerfulUseCases : React.FC = () => {
  const cases = [
    {
      icon: "💼",
      title: "Customer Support",
      tagline: "Stop Making Customers Repeat Themselves",
      description: "Resolve complex issues on the first contact. Our AI remembers every conversation detail, so your support team can provide fast, accurate solutions that keep customers happy."
    },
    {
      icon: "🏢",
      title: "Enterprise Knowledge Management",
      tagline: "Turn Your Company Wiki Into an Intelligent Assistant",
      description: "Employees get instant, contextual answers—not just keyword matches. Perfect memory means they never need to ask the same question twice, boosting productivity across teams."
    },
    {
      icon: "🔬",
      title: "Research & Development",
      tagline: "Find Hidden Connections in Technical Documentation",
      description: "Navigate massive technical libraries instantly. Our graph-powered search discovers relationships between concepts that traditional keyword search completely misses."
    },
    {
      icon: "👥",
      title: "Employee Self-Service",
      tagline: "Reduce IT & HR Tickets by 70%",
      description: "Empower employees to find answers instantly—from benefits questions to IT troubleshooting. Context-aware responses mean fewer escalations and happier teams."
    },
    {
      icon: "📚",
      title: "Document Analysis",
      tagline: "Extract Insights From Thousands of Documents",
      description: "Process contracts, reports, and research papers at scale. Our AI connects information across documents to surface insights that would take humans weeks to find."
    },
    {
      icon: "🎓",
      title: "Training & Onboarding",
      tagline: "Get New Hires Productive on Day One",
      description: "Interactive AI training that adapts to each employee's learning pace. Remembers what they've already learned and focuses on filling knowledge gaps efficiently."
    }
  ];

  return (
    <section className="relative py-28 bg-background transition-colors duration-300">
      
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
            Powerful Use Cases Across Every Business
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transform how your teams work with AI that remembers, understands, and delivers
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cases.map((item, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              
              {/* Emoji Icon */}
              <div className="text-5xl mb-6 transform transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              
              {/* Heading */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>
              
              {/* Tagline */}
              <div className="text-xs font-bold text-primary mb-4 uppercase tracking-wider">
                {item.tagline}
              </div>
              
              {/* Description */}
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {item.description}
              </p>

              {/* Hover Accent Line */}
              <div className="mt-6 h-1 w-0 bg-primary transition-all duration-300 group-hover:w-12 rounded-full"></div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PowerfulUseCases ;