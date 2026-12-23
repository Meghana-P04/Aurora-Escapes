import api from "../api";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  WalletCards,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateTrip() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: 1,
    budget: "",
    interests: [],
    travelStyle: "",
    pace: "",
  });

  const interests = [
    "Beaches",
    "Adventure",
    "Nature",
    "History",
    "Food",
    "Culture",
    "Shopping",
    "Nightlife",
    "Photography",
    "Relaxation",
  ];

  // ---------------------------------------------------------
  // INTEREST SELECTION
  // ---------------------------------------------------------

  const handleInterest = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest],
    }));
  };

  // ---------------------------------------------------------
  // INPUT CHANGE
  // ---------------------------------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ---------------------------------------------------------
  // SUBMIT
  // ---------------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Convert numeric fields before sending to backend
      const tripData = {
        ...formData,
        travelers: Number(formData.travelers),
        budget: Number(formData.budget),
      };

      console.log("Sending trip data:", tripData);

      const response = await api.post("/trips", tripData);

      console.log("Backend response:", response.data);

      navigate("/trip-preview", {
        state: {
          trip: response.data.trip,
          itinerary: response.data.itinerary,
          weather: response.data.weather,
        },
      });
    } catch (error) {
      console.error("Error sending trip:", error);

      alert(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">

          {/* LOGO */}

          <a
            href="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-50">

              <MapPin
                size={23}
                className="text-cyan-600"
              />

            </div>

            <div>

              <h1 className="font-serif text-xl font-bold text-slate-900">
                Aurora Escapes
              </h1>

              <p className="text-[8px] font-semibold tracking-[0.25em] text-slate-500">
                TRAVEL SMARTER · GO FURTHER
              </p>

            </div>

          </a>


          {/* BACK */}

          <a
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >

            <ArrowLeft size={18} />

            Back

          </a>

        </div>

      </nav>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="px-4 py-8 sm:px-6 sm:py-12">

        <div className="mx-auto max-w-4xl">

          {/* =================================================
              HEADING
          ================================================= */}

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
              Your journey starts here
            </p>

            <h1 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-5xl">
              Create your perfect trip
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Tell us what you're looking for and Aurora Escapes will
              create a personalized travel experience for you.
            </p>

          </div>


          {/* =================================================
              FORM
          ================================================= */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:mt-12 sm:rounded-3xl sm:p-8 lg:p-10"
          >

            {/* =================================================
                DESTINATION
            ================================================= */}

            <div>

              <label className="mb-3 block text-sm font-semibold text-slate-800">
                Where do you want to go?
              </label>

              <div className="relative">

                <MapPin
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Enter a destination, e.g. Goa"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
                />

              </div>

            </div>


            {/* =================================================
                DATES
            ================================================= */}

            <div className="mt-8 grid gap-6 sm:grid-cols-2">

              {/* START DATE */}

              <div>

                <label className="mb-3 block text-sm font-semibold text-slate-800">
                  Start date
                </label>

                <div className="relative">

                  <CalendarDays
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
                  />

                </div>

              </div>


              {/* END DATE */}

              <div>

                <label className="mb-3 block text-sm font-semibold text-slate-800">
                  End date
                </label>

                <div className="relative">

                  <CalendarDays
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
                  />

                </div>

              </div>

            </div>


            {/* =================================================
                TRAVELERS + BUDGET
            ================================================= */}

            <div className="mt-8 grid gap-6 sm:grid-cols-2">

              {/* TRAVELERS */}

              <div>

                <label className="mb-3 block text-sm font-semibold text-slate-800">
                  Number of travelers
                </label>

                <div className="relative">

                  <Users
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    name="travelers"
                    min="1"
                    max="20"
                    value={formData.travelers}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
                  />

                </div>

              </div>


              {/* BUDGET */}

              <div>

                <label className="mb-3 block text-sm font-semibold text-slate-800">
                  Approximate budget
                </label>

                <div className="relative">

                  <WalletCards
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="₹ 25,000"
                    min="1"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
                  />

                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Enter your total trip budget in Indian Rupees.
                </p>

              </div>

            </div>


            {/* =================================================
                INTERESTS
            ================================================= */}

            <div className="mt-10">

              <label className="block text-sm font-semibold text-slate-800">
                What are you interested in?
              </label>

              <p className="mt-1 text-sm text-slate-500">
                Select everything that sounds interesting.
              </p>


              <div className="mt-4 flex flex-wrap gap-3">

                {interests.map((interest) => {

                  const selected =
                    formData.interests.includes(interest);

                  return (

                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInterest(interest)}
                      className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                        selected
                          ? "border-cyan-500 bg-cyan-50 text-cyan-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      {interest}
                    </button>

                  );

                })}

              </div>

            </div>


            {/* =================================================
                TRAVEL STYLE
            ================================================= */}

            <div className="mt-10">

              <label className="block text-sm font-semibold text-slate-800">
                Travel style
              </label>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">

                {["Budget", "Balanced", "Luxury"].map((style) => (

                  <button
                    key={style}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        travelStyle: style,
                      }))
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.travelStyle === style
                        ? "border-cyan-500 bg-cyan-50"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >

                    <p className="font-semibold text-slate-900">
                      {style}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">

                      {style === "Budget" &&
                        "Keep costs low"}

                      {style === "Balanced" &&
                        "Comfort without overspending"}

                      {style === "Luxury" &&
                        "Premium experiences"}

                    </p>

                  </button>

                ))}

              </div>

            </div>


            {/* =================================================
                PACE
            ================================================= */}

            <div className="mt-10">

              <label className="block text-sm font-semibold text-slate-800">
                How do you like to travel?
              </label>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">

                {["Relaxed", "Moderate", "Packed"].map((pace) => (

                  <button
                    key={pace}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        pace: pace,
                      }))
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.pace === pace
                        ? "border-cyan-500 bg-cyan-50"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >

                    <p className="font-semibold text-slate-900">
                      {pace}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">

                      {pace === "Relaxed" &&
                        "More time to enjoy each place"}

                      {pace === "Moderate" &&
                        "A balanced daily schedule"}

                      {pace === "Packed" &&
                        "See as much as possible"}

                    </p>

                  </button>

                ))}

              </div>

            </div>


            {/* =================================================
                SUBMIT
            ================================================= */}

            <div className="mt-12 border-t border-slate-100 pt-8">

              <button
                type="submit"
                className="group mx-auto flex items-center justify-center gap-3 rounded-full bg-slate-900 px-8 py-4 font-semibold text-white transition hover:bg-slate-800"
              >

                Generate My Trip

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />

              </button>

            </div>

          </form>

        </div>

      </main>

    </div>
  );
}

export default CreateTrip;