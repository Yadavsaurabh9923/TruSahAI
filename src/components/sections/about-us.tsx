"use client";

import React from "react";
import { Target, Lightbulb, ShieldCheck, Sparkles, Rocket } from "lucide-react";

export default function AboutUs() {
  return (
    <main className="flex-grow bg-background transition-colors duration-300 overflow-hidden">

      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-24 md:pb-20 bg-background">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 dark:bg-white/5 blur-3xl rounded-full"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <div className="flex justify-center mb-6">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-6xl font-extrabold mb-8 tracking-tight text-slate-900 dark:text-white leading-tight">
            Building Intelligent Systems That Truly Understand
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            At TruSahAI, we are redefining how organizations build AI-powered
            stakeholder support systems using structured knowledge graphs and
            context-aware intelligence.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Target className="h-7 w-7 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                Our Mission
              </h2>
            </div>

            <p className="text-slate-600 dark:text-neutral-400 text-lg leading-relaxed">
              Our mission is to enable organizations to deploy secure, scalable,
              and context-aware AI agents that understand stakeholders — not just respond to them.
              We believe AI should be reliable, explainable, and grounded in structured knowledge.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-background backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Why We Exist
              </h3>
            </div>

            <p className="text-slate-600 dark:text-neutral-400 leading-relaxed">
              Most AI systems rely purely on probabilistic models. We combine
              graph intelligence with language models to create systems that
              reason, connect, and deliver meaningful insights.
            </p>
          </div>

        </div>
      </section>

      {/* Vision */}
      <section className="py-24 bg-background border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">

          <div className="flex flex-col items-center mb-10">
            <div className="flex items-center justify-center mb-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              Our Vision
            </h2>
          </div>

          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            We envision a world where every organization can build its own intelligent,
            secure, and self-evolving AI ecosystem — without complexity.
          </p>

        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Security First",
                desc: "Enterprise-grade architecture with strict data governance and compliance built from day one.",
                icon: ShieldCheck
              },
              {
                title: "Clarity Over Complexity",
                desc: "We design systems that are powerful yet simple to deploy and scale.",
                icon: Lightbulb
              },
              {
                title: "Human-Centered AI",
                desc: "AI should enhance human decision-making — not replace it blindly.",
                icon: Target
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-5">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Story */}
      <section className="py-28 bg-slate-50 dark:bg-[#111] border-t border-slate-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <div className="flex flex-col items-center text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 dark:bg-white/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Our Vision
            </h2>
          </div>

          <p className="text-lg md:text-xl text-slate-600 dark:text-neutral-400 leading-relaxed">
            TruSahAI was born from the belief that traditional AI systems
            lacked contextual awareness. By combining knowledge graphs
            with advanced language intelligence, we built a platform that
            understands relationships, structures, and meaning — delivering
            smarter, safer AI experiences.
          </p>

        </div>
      </section>

      {/* Final CTA remains unchanged visually */}
    </main>
  );
}