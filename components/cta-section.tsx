"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2
          className={`text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider mb-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          ÎNCEPE-ȚI <span className="text-primary">TRANSFORMAREA</span> ACUM
        </h2>
        <p
          className={`text-muted-foreground text-lg mb-10 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Fiecare călătorie începe cu un prim pas. Fă-l astăzi și descoperă ce înseamnă să trăiești un stil de viață
          activ.
        </p>
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Link
            href="/preturi"
            className="group bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-lg hover:bg-accent transition-all duration-300 flex items-center gap-2"
          >
            VEZI ABONAMENTELE
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="border-2 border-border text-foreground px-8 py-4 rounded-md font-semibold text-lg hover:border-primary hover:text-primary transition-all duration-300"
          >
            LOCAȚIA NOASTRĂ
          </Link>
        </div>
      </div>
    </section>
  )
}
