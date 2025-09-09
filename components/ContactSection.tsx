"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation(0.2)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to send message.');
      }
    } catch (err) {
      alert('Failed to send message.');
    }
    setIsSubmitting(false);
    setTimeout(() => setIsSubmitted(false), 5000);
  }

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.05),transparent_50%)]"></div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions, custom requests, or just want to say hello? We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <h3 className="text-3xl font-bold mb-8 text-violet-300">Let's Connect</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether you're looking for custom designs, bulk orders, or have questions about our products, our team is here to help. We typically respond within 24 hours.
            </p>

            <div className="space-y-8">
              <button
                onClick={() => window.open("mailto:artestixbyshibangi@gmail.com")}
                className="flex items-center group hover:transform hover:translate-x-2 transition-all duration-300 w-full text-left"
                style={{ animationDelay: `0ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mr-6 group-hover:shadow-lg group-hover:shadow-violet-500/50 transition-all duration-300 group-hover:scale-110">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">Email</p>
                  <p className="text-gray-200 text-lg group-hover:text-violet-300 transition-colors duration-300">artestixbyshibangi@gmail.com</p>
                </div>
              </button>
              <button
                onClick={() => window.open("tel:8584876941")}
                className="flex items-center group hover:transform hover:translate-x-2 transition-all duration-300 w-full text-left"
                style={{ animationDelay: `200ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mr-6 group-hover:shadow-lg group-hover:shadow-violet-500/50 transition-all duration-300 group-hover:scale-110">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">Phone</p>
                  <p className="text-gray-200 text-lg group-hover:text-violet-300 transition-colors duration-300">8584876941</p>
                </div>
              </button>
              <button
                onClick={() => window.open("https://maps.google.com/?q=Kalyani+nadia")}
                className="flex items-center group hover:transform hover:translate-x-2 transition-all duration-300 w-full text-left"
                style={{ animationDelay: `400ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mr-6 group-hover:shadow-lg group-hover:shadow-violet-500/50 transition-all duration-300 group-hover:scale-110">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">Address</p>
                  <p className="text-gray-200 text-lg group-hover:text-violet-300 transition-colors duration-300">Kalyani nadia</p>
                </div>
              </button>
            </div>

            {/* Business Hours */}
            <div className="mt-12 p-6 bg-gray-800/30 rounded-xl border border-violet-500/20">
              <h4 className="text-lg font-semibold text-violet-300 mb-4">Business Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monday - Friday</span>
                  <span className="text-gray-300">9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saturday</span>
                  <span className="text-gray-300">10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sunday</span>
                  <span className="text-gray-300">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            
            {isSubmitted ? (
              <div className="bg-green-600/20 border border-green-500/30 rounded-xl p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-green-400 mb-2">Message Sent!</h3>
                <p className="text-gray-300">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-3">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 bg-gray-800/50 border border-violet-500/30 rounded-xl focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-white transition-all duration-300 backdrop-blur-sm"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-3">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 bg-gray-800/50 border border-violet-500/30 rounded-xl focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-white transition-all duration-300 backdrop-blur-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="group">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-3">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-gray-800/50 border border-violet-500/30 rounded-xl focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-white transition-all duration-300 backdrop-blur-sm"
                    placeholder="What's this about?"
                  />
                </div>
                <div className="group">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-6 py-4 bg-gray-800/50 border border-violet-500/30 rounded-xl focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-white transition-all duration-300 backdrop-blur-sm resize-none"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/50 relative overflow-hidden group disabled:cursor-not-allowed disabled:transform-none"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                        Send Message
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
