"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"

const navLinks = [
  { href: "/", label: "Acasă" },
  { href: "/preturi", label: "Prețuri" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <span className="text-3xl font-bold font-[family-name:var(--font-heading)] text-primary">X</span>
              <span className="absolute -top-1 -left-1 text-xs text-primary opacity-50">+</span>
              <span className="absolute -top-2 -left-2 text-xs text-primary opacity-30">+</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider">
                -TREND <span className="text-primary">FITNESS</span>
              </span>
              <span className="text-[10px] text-primary italic -mt-1">un stil de viață</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300 font-medium tracking-wide relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <a
              href="tel:0742222770"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold hover:bg-accent transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>0742 222 770</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground p-2" aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}
        >
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-primary transition-colors duration-300 font-medium text-lg"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0742222770"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-md font-semibold mt-2"
            >
              <Phone className="w-4 h-4" />
              <span>0742 222 770</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
