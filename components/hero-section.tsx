"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Dumbbell, Flame, Users } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/dark-modern-gym-interior-with-dramatic-lighting--f.jpg"
          alt="X-Trend Fitness Interior"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 border border-primary/20 rotate-45 hidden lg:block animate-pulse-glow" />
      <div className="absolute bottom-40 left-10 w-24 h-24 border border-primary/10 rotate-12 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          {/* Main Logo */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="relative">
                <span className="text-7xl sm:text-8xl md:text-9xl font-bold font-[family-name:var(--font-heading)] text-primary">
                  X
                </span>
                <span className="absolute -top-2 -left-2 text-lg text-primary opacity-50">+</span>
                <span className="absolute -top-4 -left-4 text-sm text-primary opacity-30">+</span>
                <span className="absolute -top-6 -left-6 text-xs text-primary opacity-20">+</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-4xl sm:text-5xl md:text-6xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider">
                  -TREND
                </span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-bold font-[family-name:var(--font-heading)] text-primary tracking-wider">
                  FITNESS
                </span>
              </div>
            </div>
            <p className="text-xl sm:text-2xl text-primary italic font-light mb-8">un stil de viață</p>
          </div>

          {/* Tagline */}
          <p
            className={`text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Simți nevoia de un boost pentru starea ta de bine? Descoperă un spațiu modern, bine echipat, perfect pentru
            Fitness & Bodybuilding și zona de lupte.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Link
              href="/preturi"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-lg hover:bg-accent transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20"
            >
              VEZI PREȚURILE
            </Link>
            <Link
              href="/contact"
              className="border-2 border-primary text-primary px-8 py-4 rounded-md font-semibold text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              CONTACTEAZĂ-NE
            </Link>
          </div>

          {/* Features */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {[
              { icon: Dumbbell, label: "Fitness & Bodybuilding" },
              { icon: Flame, label: "Zona de Lupte" },
              { icon: Users, label: "Personal Training" },
            ].map((feature, index) => (
              <div
                key={feature.label}
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-secondary/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <feature.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-foreground font-medium">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
