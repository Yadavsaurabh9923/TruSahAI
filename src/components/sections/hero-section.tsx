"use client"

import {
  ArrowRight,
  CheckCircle2,
  Landmark,
  Stethoscope,
  Scale,
  Plane,
  Factory,
  Pill,
} from "lucide-react"
import Link from "next/link" 
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import AgentConsole from "@/components/sections/agent-console"

export function HeroSection() {
  const useCases = [
    {
      title: "Financial Services",
      subtitle: "Audit-ready compliance answers.",
      icon: Landmark,
    },
    {
      title: "Healthcare",
      subtitle: "Instant patient history recall.",
      icon: Stethoscope,
    },
    {
      title: "Legal Services",
      subtitle: "Automated case research citations.",
      icon: Scale,
    },
    {
      title: "Airline & Aviation",
      subtitle: "Safety-critical maintenance data.",
      icon: Plane,
    },
    {
      title: "Manufacturing & Supply Chain",
      subtitle: "Troubleshoot production delays instantly.",
      icon: Factory,
    },
    {
      title: "Pharmaceuticals",
      subtitle: "Simplify complex regulatory research.",
      icon: Pill,
    },
  ]

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 md:pt-30 pb-20 md:pb-28 bg-background transition-colors">

      {/* Background Gradient Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[450px] h-[450px] bg-primary/20 dark:bg-primary/10 rounded-full blur-[90px] opacity-60 animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[550px] h-[550px] bg-indigo-400/20 dark:bg-indigo-500/10 rounded-full blur-[110px] opacity-60 animate-pulse [animation-delay:2s]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">

        {/* Center Content */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto mb-16">

          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-8 px-4 py-1.5 text-sm md:text-base font-medium"
          >
            AI support that actually remembers
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6 text-foreground">
            TruSahAI
          </h1>

          {/* Subheading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-8 max-w-4xl">
            The Only AI Chat You Need: Remembers Context, Answers Accurately, Responds Instantly
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Power your customer support and internal operations with an AI that actually understands, recalls everything, and never gives wrong information
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 w-full sm:w-auto">

            <Link href="/contact-us" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="h-14 pl-12 pr-10 text-lg font-semibold rounded-full shadow-md flex items-center justify-center gap-2 w-full"
              >
                <span>Book your demo</span>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>

            <Link href="/contact-us" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-10 text-lg font-semibold rounded-full w-full"
              >
                Schedule a meeting
              </Button>
            </Link>

          </div>

          {/* Feature Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              GDPR-ready
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Multi-Turn Memory
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Complete Explainability
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Auto-Organizes Your Data
            </span>
          </div>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {useCases.map((item, index) => (
            <div
              key={index}
              className="group flex items-center gap-4 rounded-xl border bg-card p-5 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary transition-colors">
                <item.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Agent Console */}
        <AgentConsole />

      </div>
    </section>
  )
}