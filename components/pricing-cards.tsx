"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Sparkles } from "lucide-react"

const pricingItems = [
  {
    name: "O ședință antrenament",
    price: "35",
    unit: "Lei",
    description: "Perfect pentru vizitatori",
    featured: false,
  },
  {
    name: "Abonament 12 ședințe",
    price: "180",
    unit: "Lei",
    description: "Valabilitate 30 de zile",
    featured: false,
    note: "*",
  },
  {
    name: "Abonament 1 lună nelimitat",
    price: "220",
    unit: "Lei",
    description: "O ședință pe zi inclusă",
    featured: false,
  },
  {
    name: "Abonament 3 luni nelimitat",
    price: "540",
    unit: "Lei",
    perMonth: "180 Lei/lună",
    description: "Economisești 120 Lei",
    featured: false,
  },
  {
    name: "Abonament 6 luni nelimitat",
    price: "960",
    unit: "Lei",
    perMonth: "160 Lei/lună",
    description: "Economisești 360 Lei",
    featured: true,
  },
  {
    name: "Abonament 12 luni nelimitat",
    price: "1800",
    unit: "Lei",
    perMonth: "150 Lei/lună",
    description: "Cea mai bună ofertă!",
    featured: false,
    best: true,
  },
]

const benefits = [
  "Valabilitate 30 de zile",
  "Ia-ți abonamentul nelimitat și beneficiezi de o invitație gratuită!",
  "O ședință pe zi inclusă în abonamentele nelimitate",
]

export function PricingCards() {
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
    <section ref={sectionRef} className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Pricing Card - Golden */}
        <div
          className={`bg-card text-card-foreground rounded-lg p-8 mb-12 shadow-2xl shadow-primary/10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pricingItems.map((item, index) => (
              <div
                key={item.name}
                className={`flex justify-between items-center py-4 border-b border-card-foreground/20 last:border-b-0 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-2">
                  {item.featured && <Star className="w-5 h-5 text-card-foreground fill-current" />}
                  {item.best && <Sparkles className="w-5 h-5 text-card-foreground" />}
                  <span className="font-semibold text-lg">
                    {item.name}
                    {item.note}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold">
                    {item.price} {item.unit}
                  </span>
                  {item.perMonth && <p className="text-sm text-card-foreground/70 italic">({item.perMonth})</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Card Issue */}
          <div
            className={`mt-6 pt-6 border-t border-card-foreground/30 flex justify-between items-center transition-all duration-700 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <span className="font-semibold">Emitere card</span>
            <span className="text-xl font-bold">10 Lei</span>
          </div>

          {/* Benefits */}
          <div
            className={`mt-6 pt-6 border-t border-card-foreground/30 space-y-2 transition-all duration-700 delay-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {benefits.map((benefit, index) => (
              <p key={index} className="text-sm text-card-foreground/80">
                {"*".repeat(index + 1)} {benefit}
              </p>
            ))}
          </div>
        </div>

        {/* Individual Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricingItems.map((item, index) => (
            <div
              key={`card-${item.name}`}
              className={`relative group p-6 rounded-lg border transition-all duration-500 hover:-translate-y-2 ${
                item.featured
                  ? "bg-card text-card-foreground border-primary"
                  : item.best
                    ? "bg-secondary border-primary/50"
                    : "bg-secondary border-border hover:border-primary/50"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 100 + 400}ms` }}
            >
              {/* Badge */}
              {item.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary">
                  POPULAR
                </div>
              )}
              {item.best && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  CEL MAI BUN
                </div>
              )}

              <h3
                className={`text-lg font-semibold mb-2 font-[family-name:var(--font-heading)] tracking-wide ${
                  item.featured ? "text-card-foreground" : "text-foreground"
                }`}
              >
                {item.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className={`text-4xl font-bold ${item.featured ? "text-card-foreground" : "text-primary"}`}>
                  {item.price}
                </span>
                <span className={`text-lg ${item.featured ? "text-card-foreground/80" : "text-muted-foreground"}`}>
                  Lei
                </span>
              </div>
              {item.perMonth && (
                <p className={`text-sm mb-2 ${item.featured ? "text-card-foreground/70" : "text-primary"}`}>
                  {item.perMonth}
                </p>
              )}
              <p className={`text-sm ${item.featured ? "text-card-foreground/70" : "text-muted-foreground"}`}>
                {item.description}
              </p>

              {/* Hover effect line */}
              <div
                className={`absolute bottom-0 left-0 h-1 transition-all duration-300 rounded-b-lg ${
                  item.featured ? "bg-card-foreground/50 w-full" : "bg-primary w-0 group-hover:w-full"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
