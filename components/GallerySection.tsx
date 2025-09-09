"use client"

import { Instagram } from "lucide-react"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

const galleryImages = [
  { src: "/uploads/100.jpg", alt: "Community Gallery 1" },
  { src: "/uploads/102.jpg", alt: "Community Gallery 2" },
  { src: "/uploads/103.jpg", alt: "Community Gallery 3" },
  { src: "/uploads/104.jpg", alt: "Community Gallery 4" },
]

export default function GallerySection() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="gallery" className="py-32 bg-gradient-to-b from-gray-900/50 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(120,119,198,0.05),transparent_50%)]"></div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
            Community Gallery
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See how our customers style their world with artestix 
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/30">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-semibold">View on Instagram</span>
                      <Instagram className="w-6 h-6 text-white transform transition-transform duration-300 group-hover:scale-125" />
                    </div>
                  </div>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 border-2 border-violet-500/0 group-hover:border-violet-500/50 rounded-2xl transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <button className="group bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-violet-500/50">
            <a
              href="https://www.instagram.com/artestixx?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <Instagram className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Follow @artestix
            </a>
          </button>
        </div>
      </div>
    </section>
  )
}
