import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GalleryHero } from "@/components/gallery-hero"
import { GalleryGrid } from "@/components/gallery-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Galerie | X-Trend Fitness",
  description:
    "Descoperă spațiile X-Trend Fitness - sală de fitness modernă, zona de lupte, echipamente de ultimă generație în Voluntari.",
}

export default function GaleriePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <GalleryHero />
      <GalleryGrid />
      <Footer />
    </main>
  )
}
