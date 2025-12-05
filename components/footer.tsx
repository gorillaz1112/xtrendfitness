import Link from "next/link"
import { Facebook, Instagram, MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <span className="text-3xl font-bold font-[family-name:var(--font-heading)] text-primary">X</span>
                <span className="absolute -top-1 -left-1 text-xs text-primary opacity-50">+</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold font-[family-name:var(--font-heading)] text-foreground tracking-wider">
                  -TREND <span className="text-primary">FITNESS</span>
                </span>
                <span className="text-[10px] text-primary italic -mt-1">un stil de viață</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Un spațiu modern, bine echipat, perfect pentru Fitness & Bodybuilding și pentru antrenamentele în care îți
              regăsești energia și ritmul.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/p/X-Trend-Fitness-100057473890211/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/explore/locations/279933151/x-trend-fitness/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-semibold mb-4 font-[family-name:var(--font-heading)] tracking-wide">
              NAVIGARE
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Acasă" },
                { href: "/preturi", label: "Prețuri" },
                { href: "/galerie", label: "Galerie" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-foreground font-semibold mb-4 font-[family-name:var(--font-heading)] tracking-wide">
              CONTACT
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Strada Democrației 12, Voluntari 077190</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:0742222770" className="hover:text-primary transition-colors">
                  0742 222 770
                </a>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-foreground font-semibold mb-4 font-[family-name:var(--font-heading)] tracking-wide">
              PROGRAM
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Luni - Vineri: 08:00 - 22:00</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Sâmbătă: 08:00 - 17:00</span>
              </li>
              <li className="text-muted-foreground/60 text-xs mt-2">Duminică: Închis</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} X-Trend Fitness. Toate drepturile rezervate.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Partener</span>
            <span className="text-primary font-semibold">7card</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
