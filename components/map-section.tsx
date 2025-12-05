"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

export function MapSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-12 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider mb-2">
            LOCAȚIA <span className="text-primary">NOASTRĂ</span>
          </h2>
          <p className="text-muted-foreground">Strada Democrației 12, Voluntari 077190</p>
        </div>

        {/* Map Container */}
        <div
          className={`relative rounded-lg overflow-hidden border border-border transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2847.4088714566754!2d26.1189!3d44.4969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b202159bc1b18f%3A0x3d4d6d5b5e8e6e6e!2sStrada%20Democra%C8%9Biei%2012%2C%20Voluntari%20077190!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="X-Trend Fitness Location"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          />

          {/* Overlay Card */}
          <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-sm">
            <div className="bg-card text-card-foreground p-4 rounded-lg shadow-xl">
              <h3 className="font-bold font-[family-name:var(--font-heading)] tracking-wide mb-1">X-TREND FITNESS</h3>
              <p className="text-sm text-card-foreground/80 mb-3">Strada Democrației 12, Voluntari 077190</p>
              <a
                href="https://maps.google.com/?q=Strada+Democra%C8%9Biei+12,+Voluntari+077190"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-card-foreground font-semibold text-sm hover:underline"
              >
                Deschide în Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-block bg-muted/50 p-8 rounded-lg border border-border">
            <p className="text-foreground text-lg font-medium mb-2">Te așteptăm să faci primul pas!</p>
            <p className="text-muted-foreground mb-4">
              Vino să descoperi un spațiu modern, perfect pentru antrenamentele tale
            </p>
            <a
              href="tel:0742222770"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-accent transition-colors duration-300"
            >
              Sună: 0742 222 770
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
