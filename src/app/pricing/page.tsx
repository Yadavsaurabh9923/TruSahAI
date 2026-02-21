"use client"

import { Check } from "lucide-react"
import FooterSection from "@/components/layout/footer"

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for individuals getting started.",
    features: [
      "1 user",
      "3 projects",
      "1 GB storage",
      "Community support",
    ],
    button: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    duration: "/month",
    description: "Best for growing teams.",
    features: [
      "Up to 10 team members",
      "Unlimited projects",
      "50 GB storage",
      "API access",
      "Priority support",
    ],
    button: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Business",
    price: "$79",
    duration: "/month",
    description: "For larger organizations.",
    features: [
      "Up to 50 team members",
      "Unlimited projects",
      "500 GB storage",
      "Advanced analytics",
      "Dedicated support",
    ],
    button: "Contact Sales",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Built for enterprise needs.",
    features: [
      "Unlimited team members",
      "Unlimited storage",
      "Custom integrations",
      "Dedicated infrastructure",
      "24/7 premium support",
    ],
    button: "Contact Sales",
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <>
    <div className="relative bg-background py-24 px-6 overflow-hidden">

      {/* Soft Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-primary/5 blur-3xl rounded-full"></div>
    
      </div>

      {/* Header */}
      <div className="relative text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">
          Pricing
        </h2>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-foreground">
          Choose the right plan for you
        </h1>
        <p className="mt-6 text-muted-foreground text-lg">
          Flexible pricing built for teams of all sizes.
        </p>
      </div>

      {/* Cards */}
      <div className="relative mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-3xl p-8 transition-all duration-300
              ${
                plan.highlighted
                  ? "bg-foreground text-background shadow-2xl scale-105"
                  : "bg-muted/50 backdrop-blur-sm border border-border hover:shadow-xl hover:-translate-y-2"
              }
            `}
          >

            {/* Most Popular Badge */}
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-background text-foreground text-xs font-semibold px-4 py-1 rounded-full shadow">
                Most Popular
              </div>
            )}

            <h3
              className={`text-lg font-semibold ${
                plan.highlighted ? "text-background" : "text-primary"
              }`}
            >
              {plan.name}
            </h3>

            <p className="mt-4 flex items-baseline gap-x-2">
              <span className="text-4xl font-bold">
                {plan.price}
              </span>
              {plan.duration && (
                <span className={`text-sm ${plan.highlighted ? "text-background/80" : "text-muted-foreground"}`}>
                  {plan.duration}
                </span>
              )}
            </p>

            <p
              className={`mt-4 text-sm ${
                plan.highlighted ? "text-background/80" : "text-muted-foreground"
              }`}
            >
              {plan.description}
            </p>

            {/* Features */}
            <ul
              className={`mt-8 space-y-3 text-sm ${
                plan.highlighted ? "text-background/90" : "text-muted-foreground"
              }`}
            >
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check
                    size={18}
                    className={plan.highlighted ? "text-background" : "text-primary"}
                  />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <button
              className={`mt-10 w-full rounded-xl py-3 text-sm font-semibold transition
                ${
                  plan.highlighted
                    ? "bg-background text-foreground hover:opacity-90"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }
              `}
            >
              {plan.button}
            </button>

          </div>
        ))}

      </div>
    </div>

    <FooterSection />
    </>
  )
}