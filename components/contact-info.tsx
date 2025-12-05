"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Phone, Clock, Facebook, Instagram, Navigation } from "lucide-react"

const contactDetails = [
  {
    icon: MapPin,
    title: "Adresă",
    content: "Strada Democrației 12",
    subcontent: "Voluntari 077190",
    action: {
      label: "Deschide în Maps",
      href: "https://maps.google.com/?q=Strada+Democra%C8%9Biei+12,+Voluntari+077190",
    },
  },
  {
    icon: Phone,
    title: "Telefon",
    content: "0742 222 770",
    action: {
      label: "Sună acum",
      href: "tel:0742222770",
    },
  },
  {
    icon: Clock,
    title: "Program",
    content: "Luni - Vineri: 08:00 - 22:00",
    subcontent: "Sâmbătă: 08:00 - 17:00",
    extra: "Duminică: Închis",
  },
]

export function ContactInfo() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactDetails.map((detail, index) => (
            <div
              key={detail.title}
              className={`bg-secondary p-8 rounded-lg border border-border hover:border-primary/50 transition-all duration-500 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                  <detail.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground font-[family-name:var(--font-heading)] tracking-wide">
                  {detail.title}
                </h3>
              </div>
              <p className="text-foreground text-lg font-medium">{detail.content}</p>
              {detail.subcontent && <p className="text-muted-foreground">{detail.subcontent}</p>}
              {detail.extra && <p className="text-muted-foreground/60 text-sm mt-1">{detail.extra}</p>}
              {detail.action && (
                <a
                  href={detail.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-primary hover:text-accent transition-colors font-medium"
                >
                  <Navigation className="w-4 h-4" />
                  {detail.action.label}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Social Media */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-lg text-muted-foreground mb-4">Urmărește-ne pe social media</h3>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.facebook.com/p/X-Trend-Fitness-100057473890211/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-muted p-4 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 group"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.instagram.com/explore/locations/279933151/x-trend-fitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-muted p-4 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 group"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
