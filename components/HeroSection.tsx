"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Play, Sparkles } from "lucide-react"
import StickerModel from "./3D/StickerModel"

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleShopNow = () => {
    const shopSection = document.querySelector("#shop")
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleWatchDemo = () => {
    // Simulate video modal
    alert("Demo video would open here!")
  }

  return (
    <section id="home" className="relative pt-20 min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/30 to-violet-900/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)] animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-float transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div
              className={`transition-all duration-1000 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <Sparkles className="w-6 h-6 text-violet-400 mr-2 animate-pulse" />
                <span className="text-violet-400 font-semibold">Premium Quality Stickers</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-violet-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x leading-tight">
                Express
                <br />
                Yourself
              </h1>
            </div>

            <div
              className={`transition-all duration-1000 delay-300 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transform every surface into a canvas for your creativity with our premium aesthetic sticker collection.
                <span className="text-violet-400 font-semibold">
                  {" "}
                  Fade-resistant, and designed to last.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={handleShopNow}
                  className="group relative bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-violet-500/50 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 mr-2 group-hover:animate-spin" />
                    Shop Now
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>

                <button
                  onClick={handleWatchDemo}
                  className="group flex items-center justify-center bg-transparent border-2 border-violet-500 hover:bg-violet-500/10 text-violet-400 hover:text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                  Watch Demo
                </button>
              </div>
            </div>

            {/* Stats */}
            <div
              className={`transition-all duration-1000 delay-700 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-violet-500/20">
                {[
                  { number: "10K+", label: "Happy Customers" },
                  { number: "500+", label: "Unique Designs" },
                  { number: "99%", label: "Satisfaction Rate" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-violet-400 mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - 3D Model */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              <StickerModel />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
