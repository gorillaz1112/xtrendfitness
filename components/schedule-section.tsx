"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, Phone } from "lucide-react"

export function ScheduleSection() {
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
      {/* Decorative diagonal lines */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-primary h-1 w-32"
            style={{
              top: `${i * 20}px`,
              right: `${i * 10}px`,
              transform: "rotate(-45deg)",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Schedule Card */}
          <div
            className={`bg-card text-card-foreground p-8 rounded-lg shadow-2xl transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-8 h-8" />
              <h2 className="text-3xl font-bold font-[family-name:var(--font-heading)] tracking-wider">PROGRAM</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-card-foreground/20 pb-3">
                <span className="font-semibold text-lg">LUNI - VINERI</span>
                <span className="text-xl font-bold">08:00 - 22:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-card-foreground/20 pb-3">
                <span className="font-semibold text-lg">SÂMBĂTĂ</span>
                <span className="text-xl font-bold">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg text-card-foreground/60">DUMINICĂ</span>
                <span className="text-lg text-card-foreground/60">Închis</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <h3 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] tracking-wide">
              SUNĂ-NE ACUM
            </h3>
            <a href="tel:0742222770" className="flex items-center gap-4 group">
              <div className="bg-primary p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Telefon</p>
                <p className="text-3xl font-bold text-primary font-[family-name:var(--font-heading)]">0742 222 770</p>
              </div>
            </a>
            <p className="text-muted-foreground">
              Vino să descoperi un spațiu modern, bine echipat, perfect pentru antrenamentele tale.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
