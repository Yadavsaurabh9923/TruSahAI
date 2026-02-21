"use client"

import Link from "next/link"
import {
  Network,
  Twitter,
  Linkedin,
  Github,
  Globe,
  Shield,
} from "lucide-react"

export default function FooterSection() {
  const sections = [
    {
      title: "Platform",
      links: [
        { label: "Graph Engine", href: "#" },
        { label: "Vector Search", href: "#" },
        { label: "RAG Pipeline", href: "#" },
        { label: "Connectors", href: "#" },
        { label: "Model Garden", href: "#" },
        { label: "Pricing", href: "#" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Support Agents", href: "#" },
        { label: "Internal Search", href: "#" },
        { label: "Research Analysis", href: "#" },
        { label: "Self-Service", href: "#" },
        { label: "Case Studies", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Newsroom", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Partners", href: "#" },
      ],
    },
    {
      title: "Trust & Legal",
      links: [
        { label: "Security Hub", href: "/security" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Use", href: "#" },
        { label: "GDPR Center", href: "#" },
        { label: "Compliance", href: "#" },
      ],
    },
  ]

  return (
    <footer className="border-t bg-background pt-24 pb-12">
      <div className="container mx-auto px-6">

        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">

          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
                <Network className="h-5 w-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                TruSahAI
              </span>
            </div>

            <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-sm">
              The first AI platform that combines Knowledge Graphs with
              Semantic Search for conversations that don't just reply,
              but remember.
            </p>

            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border bg-muted hover:bg-accent transition"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>

          {/* Link Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
                {section.title}
              </h4>

              <ul className="space-y-4 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-10 flex flex-col md:flex-row justify-between items-center gap-8">

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-sm text-muted-foreground">
            <p>© 2026 TruSahAI Technologies Inc.</p>

            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="flex items-center gap-1.5 hover:text-foreground transition"
              >
                <Globe className="h-3.5 w-3.5" />
                English (US)
              </Link>

              <Link
                href="#"
                className="flex items-center gap-1.5 hover:text-foreground transition"
              >
                <Shield className="h-3.5 w-3.5" />
                Trust Center
              </Link>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border bg-green-50 dark:bg-green-900/20 dark:border-green-900/40 border-green-200">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-green-700 dark:text-green-400">
              All Systems Operational
            </span>
          </div>

        </div>
      </div>
    </footer>
  )
}