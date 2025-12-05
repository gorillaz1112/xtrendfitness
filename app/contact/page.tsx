import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactInfo } from "@/components/contact-info"
import { MapSection } from "@/components/map-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact | X-Trend Fitness",
  description:
    "Contactează X-Trend Fitness - Strada Democrației 12, Voluntari 077190. Telefon: 0742 222 770. Program: Luni-Vineri 08:00-22:00, Sâmbătă 08:00-17:00.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ContactHero />
      <ContactInfo />
      <MapSection />
      <Footer />
    </main>
  )
}
