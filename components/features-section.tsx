"use client"

import { useEffect, useRef, useState } from "react"
import { Dumbbell, Target, Flame, Award, Users, Heart } from "lucide-react"

const features = [
  {
    icon: Dumbbell,
    title: "Fitness & Bodybuilding",
    description: "Echipamente moderne și spațiu generos pentru antrenamente complete.",
  },
  {
    icon: Flame,
    title: "Zona de Lupte",
    description: "Sală mare cu saci de box, perfectă pentru antrenamentele de arte marțiale.",
  },
  {
    icon: Users,
    title: "Personal Training",
    description: "Antrenori dedicați pentru a-ți atinge obiectivele mai rapid.",
  },
  {
    icon: Award,
    title: "Partener 7card",
    description: "Acces cu planurile SILVER, GOLD, PLATINUM și DIAMOND.",
  },
  {
    icon: Target,
    title: "Obiective Personalizate",
    description: "Programe adaptate nevoilor și nivelului tău de fitness.",
  },
  {
    icon: Heart,
    title: "Comunitate",
    description: "Fă parte dintr-o comunitate motivată și pasionată de fitness.",
  },
]

export function FeaturesSection() {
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
    <section ref={sectionRef} className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            DE CE <span className="text-primary">X-TREND</span>?
          </h2>
          <div
            className={`h-1 w-24 bg-primary mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group p-6 rounded-lg bg-secondary border border-border hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 font-[family-name:var(--font-heading)] tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
