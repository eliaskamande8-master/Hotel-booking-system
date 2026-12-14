"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Hotel, Bed, MapPin } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)hotel_session=([^;]+)/);
    setUserEmail(match ? decodeURIComponent(match[1]) : null);
  }, [pathname]);

  const handleLogout = () => {
    document.cookie = "hotel_session=; path=/; max-age=0";
    setUserEmail(null);
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Brand + Horizontal Nav Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Hotel className="w-6 h-6 text-cyan-400" />
            <span>Grand Aurora</span>
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className={`hover:text-cyan-400 transition ${
                pathname === "/" ? "text-cyan-400 font-semibold" : "text-gray-200"
              }`}
            >
              Home
            </Link>

            {userEmail && (
              <>
                <Link
                  href="/rooms"
                  className={`hover:text-cyan-400 transition ${
                    pathname === "/rooms" ? "text-cyan-400 font-semibold" : "text-gray-200"
                  }`}
                >
                  Rooms
                </Link>
                <Link
                  href="/location"
                  className={`hover:text-cyan-400 transition ${
                    pathname === "/location" ? "text-cyan-400 font-semibold" : "text-gray-200"
                  }`}
                >
                  Location
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Right: Auth controls */}
        <div className="flex items-center gap-4 text-sm">
          {userEmail ? (
            <>
              <span className="flex items-center gap-1.5 text-gray-200">
                <span className="w-4 h-4 rounded-full bg-cyan-500/20 border border-cyan-400 inline-block" />
                {userEmail}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-1.5 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-gray-200 hover:text-cyan-400 font-medium transition"
              >
                Login
              </Link>
              <Link
                href="/login"
                className="text-gray-200 hover:text-cyan-400 font-medium transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}