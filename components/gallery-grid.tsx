"use client"

import { useEffect, useRef, useState } from "react"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"

const galleryCategories = [
  { id: "all", label: "Toate" },
  { id: "fitness", label: "Fitness" },
  { id: "lupte", label: "Zona de Lupte" },
  { id: "echipamente", label: "Echipamente" },
]

const galleryImages = [
  {
    id: 1,
    src: "/placeholder.svg?key=q6qsk",
    alt: "Sală de fitness modernă",
    category: "fitness",
  },
  {
    id: 2,
    src: "/placeholder.svg?key=r1xql",
    alt: "Zona de lupte cu saci de box",
    category: "lupte",
  },
  {
    id: 3,
    src: "/placeholder.svg?key=fcg2r",
    alt: "Echipamente fitness moderne",
    category: "echipamente",
  },
  {
    id: 4,
    src: "/placeholder.svg?key=1ubm2",
    alt: "Benzi de alergare",
    category: "echipamente",
  },
  {
    id: 5,
    src: "/placeholder.svg?key=77kkd",
    alt: "Ring de box",
    category: "lupte",
  },
  {
    id: 6,
    src: "/placeholder.svg?key=j8kua",
    alt: "Zona de greutăți libere",
    category: "fitness",
  },
  {
    id: 7,
    src: "/placeholder.svg?key=j2lri",
    alt: "Aparate pentru cardio",
    category: "echipamente",
  },
  {
    id: 8,
    src: "/placeholder.svg?key=1dlzc",
    alt: "Saci de box și echipament",
    category: "lupte",
  },
]

export function GalleryGrid() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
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

  const filteredImages =
    activeCategory === "all" ? galleryImages : galleryImages.filter((img) => img.category === activeCategory)

  const currentIndex = selectedImage !== null ? filteredImages.findIndex((img) => img.id === selectedImage) : -1

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1].id)
    }
  }

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      if (e.key === "Escape") setSelectedImage(null)
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage, currentIndex])

  return (
    <section ref={sectionRef} className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-muted border border-border"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative aspect-square overflow-hidden rounded-lg cursor-pointer transition-all duration-500 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(image.id)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn className="w-10 h-10 text-primary" />
              </div>
              {/* Border accent */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300 rounded-lg" />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Nu există imagini în această categorie</p>
          </div>
        )}

        {/* Upload Prompt */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-block bg-secondary p-8 rounded-lg border border-dashed border-primary/50">
            <p className="text-muted-foreground mb-2">
              Această galerie va fi actualizată în curând cu mai multe imagini
            </p>
            <p className="text-primary text-sm">Vizitează-ne pentru a vedea spațiul în persoană!</p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-foreground hover:text-primary transition-colors p-2"
            onClick={() => setSelectedImage(null)}
            aria-label="Închide"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation */}
          {currentIndex > 0 && (
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-secondary hover:bg-muted p-3 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                handlePrev()
              }}
              aria-label="Imaginea anterioară"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
          )}
          {currentIndex < filteredImages.length - 1 && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-secondary hover:bg-muted p-3 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              aria-label="Imaginea următoare"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          )}

          {/* Image */}
          <div className="max-w-4xl max-h-[80vh] relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredImages[currentIndex]?.src || "/placeholder.svg"}
              alt={filteredImages[currentIndex]?.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-center text-foreground mt-4">{filteredImages[currentIndex]?.alt}</p>
            <p className="text-center text-muted-foreground text-sm">
              {currentIndex + 1} / {filteredImages.length}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
