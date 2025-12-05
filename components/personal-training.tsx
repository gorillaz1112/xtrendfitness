"use client"

import { useEffect, useRef, useState } from "react"
import { User, Target, TrendingUp, Quote } from "lucide-react"
import Link from "next/link"

export function PersonalTraining() {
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
      <div className="absolute inset-0 diagonal-stripes opacity-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-primary" />
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider">
                PERSONAL <span className="text-primary">TRAINING</span>
              </h2>
            </div>

            <div className="bg-card text-card-foreground p-6 rounded-lg inline-block">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-semibold">12 ședințe</span>
                <span className="text-3xl font-bold">700 Lei</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-primary mt-1 shrink-0" />
                <p className="text-muted-foreground">Antrenamente personalizate pentru obiectivele tale specifice</p>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-primary mt-1 shrink-0" />
                <p className="text-muted-foreground">Progres monitorizat și ajustări constante ale programului</p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-accent transition-colors duration-300"
            >
              PROGRAMEAZĂ-TE ACUM
            </Link>
          </div>

          {/* Motivational Quote */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="bg-muted/50 p-8 rounded-lg border border-border">
              <Quote className="w-12 h-12 text-primary/30 mb-4" />
              <blockquote className="text-xl sm:text-2xl text-foreground font-light italic mb-4">
                "Succesul nu vine din ce faci ocazional, ci din ce faci constant."
              </blockquote>
              <p className="text-muted-foreground text-sm">
                Fiecare antrenament te aduce mai aproape de versiunea ta cea mai bună. Începe azi și transformă-ți
                viața.
              </p>
            </div>

            {/* Decorative elements */}
            <div className="flex justify-end mt-6 gap-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-8 bg-primary"
                  style={{
                    opacity: 1 - i * 0.15,
                    transform: `rotate(-45deg)`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
