"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle } from "lucide-react"

const plans = ["SILVER", "GOLD", "PLATINUM", "DIAMOND"]

export function SevenCardSection() {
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
    <section ref={sectionRef} className="py-20 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 diagonal-stripes opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="inline-block">
              <span className="text-sm text-primary font-semibold tracking-wider">PARTENERIAT</span>
              <h2 className="text-4xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider mt-2">
                ACUM ÎN REȚEAUA <span className="text-primary">7CARD</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg">
              X-Trend Fitness face acum parte din rețeaua 7card. Fă-i o vizită și vezi cum ți se potrivește. 7card oferă
              acces exclusiv în cele mai bune centre de relax&sport din România.
            </p>
            <div className="flex flex-wrap gap-3">
              {plans.map((plan, index) => (
                <div
                  key={plan}
                  className={`flex items-center gap-2 bg-muted px-4 py-2 rounded-full transition-all duration-500 ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                  }`}
                  style={{ transitionDelay: `${index * 100 + 300}ms` }}
                >
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-medium">{plan}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div
            className={`relative transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                src="/modern-gym-equipment-in-dark-lighting-with-golden-.jpg"
                alt="Echipamente fitness moderne"
                className="w-full h-[300px] sm:h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-primary font-semibold text-lg">Acces cu 7card</p>
                <p className="text-foreground/80 text-sm">Descoperă un spațiu modern, bine echipat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
