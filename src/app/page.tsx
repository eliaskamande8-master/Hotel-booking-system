import Link from "next/link";
import { Bed, MapPin, Sparkles, Star } from "lucide-react";

export default function Home() {
  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 text-center text-white">
        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 drop-shadow-lg">
          Welcome to <span className="text-yellow-300">Grand Aurora</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-2xl text-gray-100 max-w-2xl mx-auto mb-10">
          Experience luxury, comfort, and unforgettable moments by the ocean.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link
            href="/rooms"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-orange-500 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform"
          >
            <Bed className="w-5 h-5" />
            View Rooms
          </Link>
          <Link
            href="/location"
            className="flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/50 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition"
          >
            <MapPin className="w-5 h-5" />
            Find Us
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { value: "250+", label: "Luxury Rooms" },
            { value: "4.9★", label: "Guest Rating" },
            { value: "24/7", label: "Concierge" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-5 px-4"
            >
              <Sparkles className="w-7 h-7 mx-auto mb-2 text-yellow-300" />
              <p className="text-3xl font-bold">{value}</p>
              <p className="text-sm text-gray-200 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}