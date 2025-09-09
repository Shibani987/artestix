"use client"

import { useState, useEffect } from "react"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"
import { useCart } from "../contexts/CartContext"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { state, dispatch } = useCart()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Shop", href: "#shop" },
    { name: "Reviews", href: "#reviews" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ]

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-black/95 backdrop-blur-xl border-b border-violet-500/20 py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavClick("#home")}
              className="text-3xl font-bold bg-gradient-to-r from-violet-400 via-purple-500 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
            >
              artestix
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="relative text-gray-300 hover:text-violet-400 px-4 py-2 text-sm font-medium transition-all duration-500 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2">
              <Search size={20} />
            </button>
            <button className="text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2">
              <User size={20} />
            </button>
            <button
              onClick={() => dispatch({ type: "TOGGLE_CART" })}
              className="relative text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2"
            >
              <ShoppingBag size={20} />
              {state.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {state.items.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => dispatch({ type: "TOGGLE_CART" })}
              className="relative text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2"
            >
              <ShoppingBag size={20} />
              {state.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.items.length}
                </span>
              )}
            </button>
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-violet-400 transition-all duration-300 transform hover:scale-110"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden bg-black/98 backdrop-blur-xl`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item, index) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className="text-gray-300 hover:text-violet-400 block px-3 py-3 text-base font-medium transition-all duration-300 transform hover:translate-x-2 w-full text-left"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {item.name}
            </button>
          ))}
          <div className="flex items-center space-x-4 px-3 py-3">
            <button className="text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2">
              <Search size={20} />
            </button>
            <button className="text-gray-300 hover:text-violet-400 transition-colors duration-300 p-2">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
