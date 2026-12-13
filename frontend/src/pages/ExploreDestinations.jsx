import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import {
  ArrowLeft,
  Compass,
  MapPin,
  Sun,
  Sparkles,
  ArrowRight,
  Search,
  IndianRupee,
} from "lucide-react";

const SEASONS = ["Winter", "Spring", "Summer", "Autumn", "Monsoon"];
const COUNTRIES = [
  "All",
  "India",
  "Japan",
  "Switzerland",
  "Italy",
  "Iceland",
  "Thailand",
  "France",
  "New Zealand",
  "Norway",
];

function ExploreDestinations() {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [customCountry, setCustomCountry] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("Winter");
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeDestination, setActiveDestination] = useState(null);

  const loadDestinations = async (country, season) => {
    setLoading(true);
    try {
      const response = await api.post("/explore-destinations", {
        country,
        season,
      });
      setDestinations(response.data.destinations || []);
    } catch (error) {
      console.error("Error fetching destinations:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDestinations(selectedCountry, selectedSeason);
  }, [selectedCountry, selectedSeason]);

  const handleCustomCountrySubmit = (e) => {
    e.preventDefault();
    if (customCountry.trim()) {
      setSelectedCountry(customCountry.trim());
    }
  };

  const goToCreateTrip = (dest) => {
    navigate("/create-trip", {
      state: { prefilledDestination: `${dest.name}, ${dest.country}` },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* NAVBAR matching CreateTrip.jsx */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-50">
              <MapPin size={23} className="text-cyan-600" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-slate-900">
                Aurora Escapes
              </h1>
              <p className="text-[8px] font-semibold tracking-[0.25em] text-slate-500">
                TRAVEL SMARTER · GO FURTHER
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={18} />
            Back
          </Link>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
            Seasonal Discovery
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-slate-900 sm:text-5xl">
            Explore popular destinations
          </h2>
          <p className="mt-4 text-slate-600">
            Pick a season and select any country to uncover its most iconic
            destinations and famous landmarks.
          </p>
        </div>

        {/* FILTER CARD */}
        <div className="mb-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            {/* Season Pills */}
            <div>
              <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Sun className="h-4 w-4 text-cyan-600" /> 1. Choose Season
              </label>
              <div className="flex flex-wrap gap-2">
                {SEASONS.map((season) => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      selectedSeason === season
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {season}
                  </button>
                ))}
              </div>
            </div>

            {/* Country Dropdown + Search */}
            <div className="w-full md:w-80">
              <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                2. Select or Type a Country
              </label>
              <div className="flex gap-2">
                <select
                  value={
                    COUNTRIES.includes(selectedCountry)
                      ? selectedCountry
                      : "Custom"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "Custom") {
                      setSelectedCountry(e.target.value);
                      setCustomCountry("");
                    }
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-cyan-400 focus:bg-white"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c === "All" ? "🌍 All Countries" : c}
                    </option>
                  ))}
                  {!COUNTRIES.includes(selectedCountry) && (
                    <option value="Custom">{selectedCountry}</option>
                  )}
                </select>

                <form
                  onSubmit={handleCustomCountrySubmit}
                  className="relative flex-1"
                >
                  <input
                    type="text"
                    placeholder="Any country..."
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3 pr-9 text-sm text-slate-800 outline-none focus:border-cyan-400 focus:bg-white"
                  />
                  <button
                    type="submit"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-600"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* RESULTS HEADING */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">
            Popular{" "}
            {selectedCountry !== "All" ? `in ${selectedCountry}` : "Worldwide"}{" "}
            during <span className="text-cyan-600">{selectedSeason}</span>
          </h3>
          <span className="text-xs text-slate-500">
            Click any card to explore famous spots
          </span>
        </div>

        {/* CARDS GRID */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex h-80 animate-pulse flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="h-40 rounded-xl bg-slate-200" />
                <div className="space-y-2">
                  <div className="h-5 w-1/2 rounded bg-slate-200" />
                  <div className="h-4 w-full rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <div
                key={dest.id || dest.name}
                onClick={() => setActiveDestination(dest)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-cyan-400 hover:shadow-lg"
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-200">
                    <img
                      src={`https://source.unsplash.com/800x600/?${encodeURIComponent(
                        dest.imageKeyword || `${dest.name} travel`
                      )}`}
                      alt={dest.name}
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
                      {dest.bestMonths}
                    </span>
                    {dest.estimatedDailyBudgetINR > 0 && (
                      <span className="absolute right-3 top-3 flex items-center gap-0.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white">
                        <IndianRupee className="h-3 w-3" />
                        {dest.estimatedDailyBudgetINR.toLocaleString("en-IN")}/day
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-cyan-600">
                      <MapPin className="h-3.5 w-3.5" /> {dest.country}
                    </p>
                    <h4 className="mb-1 font-serif text-2xl font-bold text-slate-900">
                      {dest.name}
                    </h4>
                    <p className="mb-3 text-xs italic text-slate-500">
                      "{dest.tagline}"
                    </p>
                    <p className="mb-4 line-clamp-2 text-sm text-slate-600">
                      {dest.seasonalReason}
                    </p>

                    <div>
                      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Famous Places Inside
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {dest.famousPlaces?.map((place, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-cyan-100 bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-800"
                          >
                            {place}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goToCreateTrip(dest);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Compass className="h-4 w-4 text-cyan-300" /> Plan Trip to{" "}
                    {dest.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MODAL: EXPLORE FAMOUS SPOTS IN DESTINATION */}
        {activeDestination && (
          <div
            onClick={() => setActiveDestination(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:p-8"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                    {activeDestination.country} ·{" "}
                    {activeDestination.weatherSummary}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-bold text-slate-900">
                    {activeDestination.name}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveDestination(null)}
                  className="text-xl text-slate-400 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-slate-600">
                {activeDestination.seasonalReason}
              </p>

              <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Sparkles className="h-4 w-4 text-cyan-600" /> Famous
                Destinations to Explore in {activeDestination.name}
              </h4>
              <ul className="mb-6 space-y-2">
                {activeDestination.famousPlaces?.map((place, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <span>
                      <strong className="mr-2 text-cyan-600">
                        0{index + 1}.
                      </strong>{" "}
                      {place}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => goToCreateTrip(activeDestination)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Create Custom Itinerary for {activeDestination.name}{" "}
                <ArrowRight className="h-4 w-4 text-cyan-300" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default ExploreDestinations;