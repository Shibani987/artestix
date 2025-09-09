"use client"

import { Star } from "lucide-react"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

const testimonials = [
  {
    quote:
      "These stickers are absolutely incredible! The quality is unmatched and the designs are so unique. My laptop has never looked better!",
    author: "Attreyee Biswas",
    role: "Digital Artist",
    rating: 5,
    avatar: "AB",
  },
  {
    quote:
      "I love these stickers! They add so much personality to my notebooks and water bottle. Great quality and fast delivery!",
    author: "Shibani Debnath",
    role: "Student",
    rating: 5,
    avatar: "SD",
  },
  {
    quote:
      " artestix has completely transformed my aesthetic. Every design tells a story and the quality is phenomenal. Highly recommend!",
    author: "Subhranil Acharjee",
    role: "Content Creator",
    rating: 4,
    avatar: "SA",
  },
]

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="reviews" className="py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(120,119,198,0.05),transparent_50%)]"></div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
            Customer Stories
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what our community is saying about their artestix experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 300}ms` }}
            >
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-10 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/20 backdrop-blur-sm group-hover:transform group-hover:scale-105">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-6xl text-violet-500/20 font-serif">"</div>

                {/* Stars */}
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current transform transition-transform duration-300 hover:scale-125"
                      style={{ animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-lg mb-8 italic leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-violet-400 font-semibold text-lg">{testimonial.author}</p>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
