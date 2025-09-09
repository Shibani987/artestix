"use client"

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-3xl w-full">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent text-center">About artestix</h1>
        <p className="text-lg text-gray-300 mb-8 text-center">
          Welcome to artestix! We are passionate about transforming everyday surfaces into vibrant canvases of self-expression. Our premium stickers are designed for durability, creativity, and style—perfect for laptops, water bottles, phones, and more.
        </p>
        <div className="bg-gray-900/60 rounded-2xl p-8 shadow-lg border border-violet-500/20">
          <h2 className="text-2xl font-semibold mb-4 text-violet-400">Our Mission</h2>
          <p className="mb-6 text-gray-400">
            At artestix, our mission is to empower individuals to express themselves through unique, high-quality stickers. We believe in the power of art to inspire, connect, and bring joy to everyday life.
          </p>
          <h2 className="text-2xl font-semibold mb-4 text-violet-400">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-gray-400 mb-6">
            <li>Premium, waterproof, and fade-resistant materials</li>
            <li>Exclusive, artist-designed collections</li>
            <li>Fast shipping and responsive support</li>
            <li>Community-driven inspiration and feedback</li>
          </ul>
          <h2 className="text-2xl font-semibold mb-4 text-violet-400">Join Our Community</h2>
          <p className="text-gray-400">
            We love seeing how you use our stickers! Tag us on social media and share your creations with #artestix. Thank you for being part of our journey.
          </p>
        </div>
      </div>
    </div>
  )
}
