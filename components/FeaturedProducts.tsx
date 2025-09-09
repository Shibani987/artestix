"use client"

import { useState } from "react"
import { Heart, Star, ShoppingCart, Eye, Zap } from "lucide-react"
import { useScrollAnimation } from "../hooks/useScrollAnimation"
import { useCart } from "../contexts/CartContext"

type Product = {
  id: string;
  title: string;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  badge?: string;
  price?: number;
  originalPrice?: number;
};

const products: Product[] = [
  {
    id: "cosmic-dreams",
    title: "Born to Art, Forced to Work",
    image: "/uploads/100.jpg",
    description: "A cartoon skeleton using a drawing tablet and keyboard. The skeleton looks exhausted or overworked.",
    features: ["Waterproof", "UV Resistant", "3-5 year lifespan"],
    rating: 4.9,
    reviews: 234,
    badge: "Best Seller",
  },
  {
    id: "neon-vibes",
    title: "Dark Mark (Inspired by Harry Potter)",
    image: "/uploads/102.jpg",
    description: "A black-and-white illustration of a skull with a serpent coming out of its mouth and coiling downward.",
    features: ["Glow in Dark", "Premium Vinyl", "Scratch Resistant"],
    rating: 4.8,
    reviews: 189,
    badge: "New",
  },
  {
    id: "retro-wave",
    title: "Clinically Alive but Dead Inside",
    image: "/uploads/103.jpg",
    description: "A cartoon skeleton reading a flaming newspaper titled “BAD NEWS”.",
    features: ["Holographic", "Fade Resistant", "Easy Application"],
    rating: 4.7,
    reviews: 156,
    badge: "Limited",
  },
  {
    id: "sticker-bundle-105",
    title: "Sticker Bundle: Custom collection of stickers and themes",
    image: "/uploads/105.jpg",
    description: "Pack of 9 Stickers. Durable Glossy finish. Peel & stick – perfect for laptops, notebooks, bottles, or phones.",
    features: [
      "Price: ₹60",
      "Total Stickers: 9 pieces",
      "Theme: Custom, Relatable, Skeleton/Skull Art, Glossy finish, Peel & stick, perfect for laptops, notebooks, bottles, phones"
    ],
    rating: 4.9,
    reviews: 99,
    badge: "Bundle",
    price: 60,
  },
  {
    id: "espresso-104",
    title: "More Espresso, Less Depresso",
    image: "/uploads/104.jpg",
    description: "A cheerful cartoon skeleton sitting cross-legged and pouring coffee from a moka pot into a red cup. Text in speech bubble: 'MORE ESPRESSO LESS DEPRESSO'. Style: Fun, lighthearted, and coffee-themed with a hint of dark humor.",
    features: [
      "Speech bubble: 'MORE ESPRESSO LESS DEPRESSO'",
      "Fun, lighthearted, coffee-themed",
      "Cheerful cartoon skeleton",
      "Hint of dark humor"
    ],
    rating: 4.8,
    reviews: 77,
    badge: "Coffee",
  },
]

export default function FeaturedProducts() {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const { dispatch } = useCart()
  const [favorites, setFavorites] = useState<string[]>([])

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = (product: (typeof products)[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: typeof product.price === 'number' ? product.price : 0,
        image: product.image,
      },
    })

    // Show success feedback
    const button = document.querySelector(`[data-product="${product.id}"]`)
    if (button) {
      button.textContent = "Added!"
      setTimeout(() => {
        button.textContent = "Add to Cart"
      }, 2000)
    }
  }

  const viewProduct = (productId: string) => {
    alert(`Viewing product details for ${productId}`)
  }

  return (
    <section id="shop" className="py-32 bg-gradient-to-b from-gray-900/50 to-black relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>
      <div className="absolute top-20 right-20 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl animate-pulse"></div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center justify-center mb-6">
            <Zap className="w-6 h-6 text-violet-400 mr-2 animate-pulse" />
            <span className="text-violet-400 font-semibold">Featured Collection</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
            Premium Stickers
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Handpicked designs that speak to your unique style. Each sticker is crafted with premium materials and
            designed to withstand the elements while maintaining vibrant colors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/25 border border-violet-500/20 hover:border-violet-500/40 backdrop-blur-sm">
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        product.badge === "Best Seller"
                          ? "bg-violet-600 text-white"
                          : product.badge === "New"
                            ? "bg-green-600 text-white"
                            : "bg-orange-600 text-white"
                      }`}
                    >
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all duration-300"
                >
                  <Heart
                    className={`w-5 h-5 transition-all duration-300 ${
                      favorites.includes(product.id) ? "text-red-500 fill-current" : "text-white hover:text-red-400"
                    }`}
                  />
                </button>

                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-purple-600/20 group-hover:from-violet-600/30 group-hover:to-purple-600/30 transition-all duration-500"></div>
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Quick View Button */}
                  <a
                    href={`/product/${product.id}`}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center"
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                  </a>
                </div>

                {/* Product Info */}
                <div className="p-8">
                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-400 ml-2">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 text-violet-300 group-hover:text-violet-200 transition-colors duration-300">
                    {product.title}
                  </h3>

                  <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors duration-300 text-sm leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-violet-600/20 text-violet-300 text-xs rounded-full border border-violet-500/30"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price only for products with price */}
                  {typeof product.price !== 'undefined' && product.price !== null ? (
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <span className="text-3xl font-bold text-white">
                          {product.id === "sticker-bundle-105" ? `₹${product.price}` : `$${product.price}`}
                        </span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            {product.id === "sticker-bundle-105" ? `₹${product.originalPrice}` : `$${product.originalPrice}`}
                          </span>
                        )}
                      </div>
                      {product.originalPrice && (
                        <span className="text-green-400 text-sm font-semibold">
                          Save {product.id === "sticker-bundle-105" ? `₹${(product.originalPrice - product.price).toFixed(2)}` : `$${(product.originalPrice - product.price).toFixed(2)}`}
                        </span>
                      )}
                    </div>
                  ) : null}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <a
                      href="https://www.instagram.com/artestixx?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                      title="View on Instagram"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View on Instagram
                    </a>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Products Button */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="https://www.instagram.com/artestixx?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-violet-500 hover:bg-violet-500/10 text-violet-400 hover:text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 inline-block mb-4"
          >
            View All Products
          </a>
          
        </div>
      </div>
    </section>
  )
}
