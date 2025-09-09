"use client"

import { CartProvider } from "../contexts/CartContext"
import Navigation from "../components/Navigation"
import HeroSection from "../components/HeroSection"
import FeaturedProducts from "../components/FeaturedProducts"
import TestimonialsSection from "../components/TestimonialsSection"
import GallerySection from "../components/GallerySection"
import ContactSection from "../components/ContactSection"
import Cart from "../components/Cart"
import Link from "next/link"

export default function StickerPopWebsite() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <Navigation />
        <Cart />
        <HeroSection />
        <FeaturedProducts />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection />

        {/* Enhanced Footer */}
        <footer className="bg-gradient-to-t from-gray-900 to-black py-16 border-t border-violet-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent mb-4">
                  artestix
                </h3>
                <p className="text-gray-400 mb-6 max-w-md">
                  Transform your world, one sticker at a time. Premium quality, unique designs, and unmatched durability
                  for every surface.
                </p>
               
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                <div className="space-y-2">
                  <Link
                    href="/aboutus"
                    className="block text-gray-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                  >
                    About Us
                  </Link>
                  {["Custom Orders", "Bulk Pricing", "Affiliate Program"].map((link) => (
                    <button
                      key={link}
                      onClick={() => alert(`Navigating to ${link}...`)}
                      className="block text-gray-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                    >
                      {link}
                    </button>
                  ))}
                  <Link
                    href="/#contact"
                    className="block text-gray-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
                <div className="space-y-2">
                  {["FAQ", "Shipping Info", "Returns", "Contact Us"].map((link) => (
                    <button
                      key={link}
                      onClick={() => alert(`Opening ${link}...`)}
                      className="block text-gray-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                    >
                      {link}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-violet-500/20 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm mb-4 md:mb-0">© 2025 artestix. All rights reserved.</p>
              <div className="flex space-x-6">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                  <button
                    key={link}
                    onClick={() => alert(`Opening ${link}...`)}
                    className="text-gray-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  )
}
