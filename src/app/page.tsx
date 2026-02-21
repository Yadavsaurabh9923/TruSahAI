import Header from "@/components/layout/header"
import { HeroSection } from "@/components/sections/hero-section"
import PowerfulUseCases from "@/components/sections/powerful-use-cases-section";
import Features from "@/components/sections/features-section";
import HowItWorks from "@/components/sections/how-it-works-section";
import FooterSection from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import Security from "@/components/sections/security-section";
import Link from "next/link" 

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-background text-foreground">

      <Header />

      <main className="flex-grow">

        {/* Hero */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Use Cases */}
        <section id="use-cases">
          <PowerfulUseCases  />
        </section>

        {/* Security */}
        <section id="security">
          <Security />
        </section>

        {/* Features */}
        <section id="features">
          <Features />
        </section>

        {/* How It Works */}
        <section id="how-it-works">
          <HowItWorks/>
        </section>

        {/* Final CTA */}
        <section className="py-28 bg-muted/40">
          <div className="container mx-auto px-6 text-center">

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to give your stakeholders a TruSahAI
              that truly understands them?
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Launch your first graph-powered support or internal agent in under an hour.
            </p>
            
            <Link href="/contact-us" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="rounded-full px-10 h-14 text-lg shadow-md"
              >
                Book your demo
              </Button>
            </Link>

          </div>
        </section>

      </main>

      <FooterSection />

    </div>
  )
}