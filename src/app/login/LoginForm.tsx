"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/rooms";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const validAdmin = email === "admin@hotel.com" && password === "admin123";
    const validUser = email === "user@hotel.com" && password === "user123";

    if (!validAdmin && !validUser) {
      setError("Invalid credentials. Use the demo accounts below.");
      return;
    }

    // Save session cookie (24 hours)
    document.cookie = `hotel_session=${encodeURIComponent(email)}; path=/; max-age=86400`;
    router.push(from);
    router.refresh();
  };

  return (
    <section
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-cover bg-center px-4 py-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
      }}
    >
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
          Welcome Back
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@hotel.com"
            className="w-full px-4 py-3 rounded-lg bg-sky-50 border border-sky-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            className="w-full px-4 py-3 rounded-lg bg-sky-50 border border-sky-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />

          {error && (
            <p className="text-red-500 text-sm font-medium text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-bold text-white bg-gradient-to-r from-sky-400 to-cyan-400 hover:from-sky-500 hover:to-cyan-500 transition shadow-md"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-5">
          No account?{" "}
          <Link href="/login" className="text-sky-600 font-semibold hover:underline">
            Register here
          </Link>
        </p>

        <div className="mt-6 bg-white/80 border border-gray-200 rounded-xl p-4 text-xs text-gray-600 space-y-1">
          <p className="font-bold text-gray-800 text-sm">Demo Accounts:</p>
          <p>Admin: admin@hotel.com / admin123</p>
          <p>User: user@hotel.com / user123</p>
        </div>
      </div>
    </section>
  );
}