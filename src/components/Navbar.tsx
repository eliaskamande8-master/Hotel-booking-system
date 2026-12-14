"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Hotel, LogIn, MapPin, Bed, Menu, X, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

const publicLinks = [{ href: "/", label: "Home", icon: Hotel }];
const privateLinks = [
  { href: "/rooms", label: "Rooms", icon: Bed },
  { href: "/location", label: "Location", icon: MapPin },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  // Read cookie on mount + whenever the route changes
  useEffect(() => {
    const hasCookie = document.cookie.includes("hotel_session=");
    setLoggedIn(hasCookie);
  }, [pathname]);

  const handleLogout = () => {
    document.cookie = "hotel_session=; path=/; max-age=0";
    setLoggedIn(false);
    router.push("/");
    router.refresh();
  };

  const links = loggedIn ? [...publicLinks, ...privateLinks] : publicLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl shrink-0">
            <Hotel className="w-7 h-7" />
            <span>Grand Aurora</span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                      active ? "bg-white text-purple-700 shadow-md" : "text-white hover:bg-white/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {loggedIn ? (
              <button
                onClick={handleLogout}
                className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full font-semibold bg-white text-purple-700 hover:bg-yellow-300 transition-all shadow-md whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full font-semibold bg-white text-purple-700 hover:bg-yellow-300 transition-all shadow-md whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            )}

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-white hover:bg-white/20"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <ul className="md:hidden pb-4 space-y-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition ${
                      active ? "bg-white text-purple-700" : "text-white hover:bg-white/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              {loggedIn ? (
                <button
                  onClick={() => { setOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-white text-purple-700"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-white text-purple-700"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
              )}
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}