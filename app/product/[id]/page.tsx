"use client"

import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";

// Dummy product data (should be replaced with real data source or API)
const products = [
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
    title: "Sticker Bundle: Dead Inside but Decorative",
    image: "/uploads/105.jpg",
    description: "Pack of 9 Skeleton-Themed Stickers. Humorous, Relatable, Skeleton/Skull Art. Waterproof & durable vinyl. Glossy finish (as seen in photo). Peel & stick – perfect for laptops, notebooks, bottles, or phones.",
    features: [
      "Price: ₹60",
      "Total Stickers: 9 pieces",
      "Theme: Humorous, Relatable, Skeleton/Skull Art",
      "Waterproof & durable vinyl",
      "Glossy finish",
      "Peel & stick – perfect for laptops, notebooks, bottles, or phones"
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
];

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const actualParams = use(params);
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const found = products.find((p) => p.id === actualParams.id);
    setProduct(found);
  }, [actualParams.id]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <button
          className="bg-violet-600 text-white px-6 py-2 rounded-full mt-4"
          onClick={() => router.back()}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center py-16 px-4">
      <button
        className="mb-8 self-start bg-violet-600 text-white px-6 py-2 rounded-full"
        onClick={() => router.back()}
      >
        ← Back
      </button>
      <div className="max-w-3xl w-full bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl shadow-2xl p-8 flex flex-col md:flex-row gap-8">
        <img
          src={product.image}
          alt={product.title}
          className="w-80 h-80 object-cover rounded-xl border border-violet-500/30"
        />
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-violet-300">{product.title}</h1>
            <p className="text-gray-400 mb-4">{product.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {product.features.map((feature: string, idx: number) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-violet-600/20 text-violet-300 text-xs rounded-full border border-violet-500/30"
                >
                  {feature}
                </span>
              ))}
            </div>
            <div className="flex items-center mb-2">
              <span className="text-yellow-400 font-bold mr-2">★ {product.rating}</span>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>
            {product.badge && (
              <span className="inline-block bg-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold mt-2">
                {product.badge}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
