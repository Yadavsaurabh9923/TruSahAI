import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6">
          Ready to deploy TruSahAI?
        </h2>
        <Button size="lg" variant="secondary">
          Book Your Demo
        </Button>
      </div>
    </section>
  )
}