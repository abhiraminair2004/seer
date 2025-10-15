"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToDonate = () => {
    const donateSection = document.getElementById("donate")
    if (donateSection) {
      donateSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToImpact = () => {
    const impactSection = document.getElementById("impact")
    if (impactSection) {
      impactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-green-50 to-emerald-100 py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-accent rounded-full animate-pulse delay-100"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary rounded-full animate-pulse delay-200"></div>
        <div className="absolute bottom-32 right-1/3 w-8 h-8 bg-accent rounded-full animate-pulse delay-300"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">Make a Difference Today</h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Join SEER Bharat in empowering communities across India through education, environmental conservation, and
          sustainable development initiatives.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-lg px-8 py-3 hover:scale-105 transition-transform"
            onClick={scrollToDonate}
          >
            Donate Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-3 bg-transparent hover:bg-primary/5 hover:scale-105 transition-transform"
            onClick={scrollToImpact}
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
