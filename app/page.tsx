import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DonationForm } from "@/components/donation-form"
import { ImpactSection } from "@/components/impact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DonationForm />
        <ImpactSection />
      </main>
      <Footer />
    </div>
  )
}
