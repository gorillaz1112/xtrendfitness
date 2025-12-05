"use client"

import { useEffect, useState } from "react"
import { Camera, ImageIcon } from "lucide-react"

export function GalleryHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="pt-32 pb-16 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 diagonal-stripes opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Icons */}
          <div
            className={`flex items-center justify-center gap-4 mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Camera className="w-8 h-8 text-primary" />
            <ImageIcon className="w-8 h-8 text-primary" />
          </div>

          {/* Title */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider mb-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-primary">GALERIE</span> FOTO
          </h1>

          {/* Subtitle */}
          <p
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Descoperă spațiile noastre moderne și echipamentele de ultimă generație
          </p>
        </div>
      </div>
    </section>
  )
}
