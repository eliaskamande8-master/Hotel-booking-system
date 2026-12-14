# 🏨 Grand Aurora Hotel Booking System

A modern, aesthetic hotel booking landing page built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. Features a login-gated experience where guests can browse available and occupied rooms, view the hotel's beachfront location, and manage their session.

🔗 **Live Demo:** [https://hotel-booking-system-v5zz.vercel.app/](https://hotel-booking-system-v5zz.vercel.app/)

---

## ✨ Features

- **Aesthetic Landing Page** — Full-screen hero with hotel background imagery, star rating, and quick-action buttons
- **Login-Gated Access** — Middleware/Proxy protects `/rooms` and `/location`; unauthenticated users are redirected to `/login`
- **Demo Accounts** — Built-in credentials for quick testing (no backend required)
- **Room Availability Grid** — Color-coded room cards showing **Available** (green) vs **Occupied** (red) status
- **Hotel Location Page** — Contact info cards (address, phone, email, reception hours) + embedded OpenStreetMap
- **Session Persistence** — Cookie-based session lasts 24 hours; navbar adapts to show user email + Logout
- **Responsive Horizontal Navbar** — Logo left, nav links center, auth controls right, mobile hamburger menu
- **Smooth UX** — Gradient buttons, glassmorphism cards, hover animations, and fixed hotel imagery

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router, Turbopack) | React framework & routing |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Icon library |
| [Vercel](https://vercel.com/) | Hosting & auto-deployment |
| [OpenStreetMap](https://www.openstreetmap.org/) | Embedded hotel map |

---

## 🔐 Demo Credentials

Use either account on the `/login` page:

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@hotel.com` | `admin123` |
| **User** | `user@hotel.com` | `user123` |

> These are demo credentials stored client-side. See [Future Improvements](#-future-improvements) for adding real authentication.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/eliaskamande8-master/Hotel-booking-system.git

# Navigate into the project
cd Hotel-booking-system/hotel-booking

# Install dependencies
npm install

# Start the development server
npm run dev