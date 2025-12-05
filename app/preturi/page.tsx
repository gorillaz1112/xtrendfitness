import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PricingHero } from "@/components/pricing-hero"
import { PricingCards } from "@/components/pricing-cards"
import { PersonalTraining } from "@/components/personal-training"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Prețuri | X-Trend Fitness",
  description:
    "Descoperă abonamentele X-Trend Fitness - de la o singură ședință până la abonamente nelimitate pe 12 luni. Acces 7card disponibil.",
}

export default function PreturiPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PricingHero />
      <PricingCards />
      <PersonalTraining />
      <Footer />
    </main>
  )
}
