import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ScheduleSection } from "@/components/schedule-section"
import { FeaturesSection } from "@/components/features-section"
import { SevenCardSection } from "@/components/seven-card-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ScheduleSection />
      <FeaturesSection />
      <SevenCardSection />
      <CTASection />
      <Footer />
    </main>
  )
}
