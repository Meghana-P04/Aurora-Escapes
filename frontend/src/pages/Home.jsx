
import {
  ArrowRight,
  CalendarDays,
  CloudSun,
  Compass,
  Map,
  MapPin,
  Menu,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  WalletCards,
  X,
  UserCircle
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);

  // Get Firebase authentication details
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* ================= NAVBAR ================= */}
      <nav className="absolute left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/40 backdrop-blur-md">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-5 lg:px-10">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center">
              <Compass
                size={40}
                strokeWidth={1.5}
                className="text-cyan-300"
              />
            </div>

            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                Aurora Escapes
              </h1>

              <p className="text-[9px] font-semibold tracking-[0.28em] text-cyan-200">
                TRAVEL SMARTER · GO FURTHER
              </p>
            </div>

          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-9 md:flex">

            <a
              href="#home"
              className="border-b-2 border-cyan-300 pb-1 text-sm font-medium text-cyan-200"
            >
              Home
            </a>

            <a
              href="#features"
              className="text-sm text-white/85 transition hover:text-cyan-200"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="text-sm text-white/85 transition hover:text-cyan-200"
            >
              How It Works
            </a>

            <Link
              to="/explore"
              className="text-sm text-white/85 transition hover:text-cyan-200"
            >
              Explore Destinations
            </Link>

            <a
              href="#about"
              className="text-sm text-white/85 transition hover:text-cyan-200"
            >
              About
            </a>

            <button className="text-white/90 transition hover:text-cyan-200">
              <Search size={21} strokeWidth={1.8} />
            </button>

            {/* Dynamic Login / Profile Button */}
            {!loading && (
              user ? (
                <Link
                  to="/profile"
                  className="flex items-center gap-2 rounded-full border border-cyan-300 px-6 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
                >
                  <UserCircle size={19} />
                  Profile
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="rounded-full border border-cyan-300 px-6 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950"
                >
                  Login
                </Link>
              )
            )}

          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="text-white md:hidden"
          >
            {mobileMenu ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {mobileMenu && (
          <div className="border-t border-white/10 bg-slate-950 px-6 py-6 md:hidden">

            <div className="flex flex-col gap-5">

              <a
                href="#home"
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                Home
              </a>

              <a
                href="#features"
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                Features
              </a>

              <a
                href="#how-it-works"
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                How It Works
              </a>

              <Link
                to="/explore"
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                Explore Destinations
              </Link>

              <a
                href="#about"
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                About
              </a>

              {/* Mobile Login / Profile */}
              {!loading && (
                user ? (
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenu(false)}
                    className="flex w-fit items-center gap-2 rounded-full border border-cyan-300 px-6 py-2 text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950"
                  >
                    <UserCircle size={19} />
                    Profile
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenu(false)}
                    className="w-fit rounded-full border border-cyan-300 px-6 py-2 text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950"
                  >
                    Login
                  </Link>
                )
              )}

            </div>

          </div>
        )}

      </nav>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative min-h-[620px] sm:min-h-[720px] overflow-hidden bg-slate-950"
      >

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/20" />

        <div className="relative mx-auto flex min-h-[620px] sm:min-h-[720px] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-10">

          <div className="max-w-3xl">

            <p className="mb-6 text-sm font-semibold tracking-[0.28em] text-cyan-300">
              AI-POWERED SMART TRAVEL
            </p>

            <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">

              Plan your journey.

              <br />

              <span className="text-cyan-300">
                We handle the unexpected.
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              Aurora Escapes creates personalized travel itineraries
              and automatically adapts your plans to weather, traffic,
              closures, budget, and your preferences.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-fit sm:flex-row sm:gap-4">

              <Link
                to="/create-trip"
                className="group flex items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 py-4 font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                <Compass size={21} strokeWidth={2} />

                Create My Trip

                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/explore"
                className="flex items-center justify-center gap-3 rounded-full border border-cyan-300/80 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                <Map size={21} strokeWidth={1.8} />
                Explore Destinations
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="bg-white px-6 py-20 lg:px-10"
      >

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              Why Aurora Escapes?
            </p>

            <h2 className="mt-3 font-serif text-4xl font-bold text-slate-900 sm:text-5xl">
              Travel planning, reimagined.
            </h2>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <FeatureCard
              icon={<CalendarDays />}
              title="AI Itineraries"
              description="Get a personalized day-by-day itinerary based on your interests, budget and travel style."
            />

            <FeatureCard
              icon={<CloudSun />}
              title="Weather Aware"
              description="Your itinerary considers weather conditions and adjusts activities when conditions change."
            />

            <FeatureCard
              icon={<RefreshCw />}
              title="Dynamic Plans"
              description="Rain, traffic or closures? Aurora Escapes automatically finds better alternatives."
            />

            <FeatureCard
              icon={<WalletCards />}
              title="Smart Budget"
              description="Track accommodation, food, transport and activity expenses in one place."
            />

          </div>

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-slate-50 px-6 py-24 lg:px-10"
      >

        <div className="absolute right-10 top-10 opacity-10">
          <MapPin size={150} />
        </div>

        <div className="relative mx-auto max-w-7xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              Simple Process
            </p>

            <h2 className="mt-3 font-serif text-4xl font-bold text-slate-900 sm:text-5xl">
              From idea to adventure.
            </h2>

          </div>

          <div className="mt-16 grid gap-14 md:grid-cols-3">

            <Step
              number="01"
              icon={<CalendarDays />}
              title="Tell us what you want"
              description="Choose your destination, dates, budget, interests and preferred travel style."
            />

            <Step
              number="02"
              icon={<Map />}
              title="AI plans your trip"
              description="Aurora Escapes creates an optimized itinerary with activities, timings, routes and estimated costs."
            />

            <Step
              number="03"
              icon={<RefreshCw />}
              title="We adapt when things change"
              description="Weather, traffic and unexpected closures are detected and your itinerary is intelligently updated."
            />

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section
        id="about"
        className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-10"
      >

        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/65" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-300">
              READY FOR WHAT'S NEXT?
            </p>

            <h2 className="mt-4 max-w-2xl font-serif text-5xl font-bold text-white">
              Your next adventure starts here.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Stop juggling multiple travel apps.
              Let Aurora Escapes plan the journey for you.
            </p>

            <Link
              to="/create-trip"
              className="group mt-8 flex w-fit items-center gap-3 rounded-full bg-cyan-300 px-8 py-4 font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Start Planning

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* CTA benefits */}
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">

            <Benefit
              icon={<Compass />}
              title="Discover amazing places"
            />

            <Benefit
              icon={<ShieldCheck />}
              title="Travel with confidence"
            />

            <Benefit
              icon={<Sparkles />}
              title="Create memories that last"
            />

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 px-6 py-8 text-center">

        <p className="text-sm text-slate-500">
          © 2026 Aurora Escapes. Smart travel, beautifully planned.
        </p>

      </footer>

    </div>
  );
}

/* ================= FEATURE CARD ================= */

function FeatureCard({ icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-50 text-slate-800 transition group-hover:bg-cyan-100">
        {icon}
      </div>

      <h3 className="mt-6 font-serif text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>

    </div>
  );
}

/* ================= STEP ================= */

function Step({ number, icon, title, description }) {
  return (
    <div className="relative text-center">

      <div className="mx-auto flex w-fit items-center gap-3">

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
          {number}
        </span>

        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-800 shadow-md">
          {icon}
        </div>

      </div>

      <h3 className="mt-6 font-serif text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mx-auto mt-4 max-w-sm leading-7 text-slate-600">
        {description}
      </p>

    </div>
  );
}

/* ================= BENEFIT ================= */

function Benefit({ icon, title }) {
  return (
    <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-slate-950">
        {icon}
      </div>

      <p className="font-medium text-white">
        {title}
      </p>

    </div>
  );
}

export default Home;
