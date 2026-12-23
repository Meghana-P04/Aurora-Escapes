
import React, { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CloudSun,
  MapPin,
  Navigation,
  Sparkles,
  WalletCards,
  RefreshCw,
  Bookmark,
  UserRound,
  Check,
  Plane,
} from "lucide-react";

import { useLocation, useNavigate, Link } from "react-router-dom";

import { auth, db } from "../firebase/firebase";

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

function Itinerary() {
  const location = useLocation();
  const navigate = useNavigate();

  // ------------------------------------------
  // DATA FROM PREVIOUS PAGE
  // ------------------------------------------

  const trip = location.state?.trip;
  const aiItinerary = location.state?.itinerary;
  const weather = location.state?.weather;

  // ------------------------------------------
  // PARSE GEMINI RESPONSE
  // ------------------------------------------

  let parsedItinerary = {};

  try {
    if (typeof aiItinerary === "string") {
      parsedItinerary = JSON.parse(aiItinerary);
    } else {
      parsedItinerary = aiItinerary || {};
    }
  } catch (error) {
    console.error("Itinerary parsing error:", error);
  }

  // ------------------------------------------
  // STATES
  // ------------------------------------------

  const [currentItinerary, setCurrentItinerary] = useState(
    Array.isArray(parsedItinerary)
      ? parsedItinerary
      : parsedItinerary.days || []
  );

  const [isAdapting, setIsAdapting] = useState(false);
  const [adapted, setAdapted] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  // ------------------------------------------
  // SAVE TRIP TO FIRESTORE
  // ------------------------------------------

  const handleSaveTrip = async () => {
    setSaveMessage("");
    setSaveError("");

    const user = auth.currentUser;

    if (!user) {
      navigate("/login", {
        state: {
          from: "/itinerary",
          trip,
          itinerary: {
            ...parsedItinerary,
            days: currentItinerary,
          },
          weather,
        },
      });

      return;
    }

    if (!currentItinerary.length) {
      setSaveError("There is no itinerary available to save.");
      return;
    }

    try {
      setIsSaving(true);

      const tripData = {
        destination: trip.destination || "Unknown destination",

        startDate: trip.startDate || "",
        endDate: trip.endDate || "",

        travelers: Number(trip.travelers || 1),
        budget: Number(trip.budget || 0),

        travelStyle: trip.travelStyle || "Balanced",
        pace: trip.pace || "Moderate",

        itinerary: {
          ...parsedItinerary,
          days: currentItinerary,
        },

        weather: weather || null,

        totalDays: currentItinerary.length,

        totalActivities: currentItinerary.reduce(
          (total, day) =>
            total + (day.activities?.length || 0),
          0
        ),

        estimatedCost: currentItinerary.reduce(
          (total, day) =>
            total +
            (day.activities || []).reduce(
              (sum, activity) =>
                sum + Number(activity.estimatedCost || 0),
              0
            ),
          0
        ),

        adapted,
        userId: user.uid,
        userEmail: user.email,
        savedAt: serverTimestamp(),
      };

      // Each user's trips are stored in their own collection.
      const savedTripRef = await addDoc(
        collection(db, "users", user.uid, "savedTrips"),
        tripData
      );

      setIsSaved(true);

      setSaveMessage("Your trip has been saved successfully!");

      console.log("Saved trip ID:", savedTripRef.id);

    } catch (error) {
      console.error("Save trip error:", error);

      if (error.code === "permission-denied") {
        setSaveError(
          "Permission denied. Please check your Firestore security rules."
        );
      } else {
        setSaveError(
          error.message || "Unable to save your trip. Please try again."
        );
      }

    } finally {
      setIsSaving(false);
    }
  };

  // ------------------------------------------
  // ADAPT TRIP
  // ------------------------------------------

  const handleAdaptTrip = async () => {
    try {
      setIsAdapting(true);

      const response = await fetch(
        "http://localhost:5000/api/trips/adapt",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            trip,

            itinerary: {
              ...parsedItinerary,
              days: currentItinerary,
            },

            weather,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          data.error ||
          "Failed to adapt itinerary"
        );
      }

      let adaptedData = data.itinerary;

      if (typeof adaptedData === "string") {
        adaptedData = JSON.parse(adaptedData);
      }

      const updatedDays = Array.isArray(adaptedData)
        ? adaptedData
        : adaptedData.days || [];

      if (!updatedDays.length) {
        throw new Error("Gemini returned an empty itinerary.");
      }

      setCurrentItinerary(updatedDays);
      setAdapted(true);

      // The modified itinerary needs to be saved again.
      setIsSaved(false);
      setSaveMessage("");
      setSaveError("");

    } catch (error) {
      console.error("Adaptation error:", error);

      alert(
        error.message ||
        "Could not adapt your itinerary."
      );

    } finally {
      setIsAdapting(false);
    }
  };

  // ------------------------------------------
  // WEATHER DESCRIPTION
  // ------------------------------------------

  const getWeatherDescription = (code) => {
    if (code === 0) return "Clear sky";
    if (code === 1) return "Mainly clear";
    if (code === 2) return "Partly cloudy";
    if (code === 3) return "Cloudy";

    if (code >= 45 && code <= 48) return "Foggy";
    if (code >= 51 && code <= 57) return "Drizzle";
    if (code >= 61 && code <= 67) return "Rain";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 80 && code <= 82) return "Rain showers";
    if (code >= 85 && code <= 86) return "Snow showers";
    if (code >= 95 && code <= 99) return "Thunderstorm";

    return "Weather information";
  };

  // ------------------------------------------
  // WEATHER FOR EACH DATE
  // ------------------------------------------

  const getWeatherForDate = (date) => {
    if (!weather?.daily?.time || !date) {
      return null;
    }

    const normalizedDate = String(date).split("T")[0];

    const index = weather.daily.time.findIndex(
      (weatherDate) => weatherDate === normalizedDate
    );

    if (index === -1) return null;

    return {
      description: getWeatherDescription(
        weather.daily.weather_code?.[index]
      ),

      maxTemp:
        weather.daily.temperature_2m_max?.[index] ?? null,

      minTemp:
        weather.daily.temperature_2m_min?.[index] ?? null,

      precipitation:
        weather.daily.precipitation_probability_max?.[index] ?? null,

      precipitationSum:
        weather.daily.precipitation_sum?.[index] ?? null,
    };
  };

  // ------------------------------------------
  // NO TRIP
  // ------------------------------------------

  if (!trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
        <div className="text-center">

          <Sparkles className="mx-auto text-cyan-300" size={42} />

          <h1 className="mt-5 font-serif text-3xl font-bold text-white">
            No itinerary found
          </h1>

          <p className="mt-3 text-slate-400">
            Please create a trip first.
          </p>

          <button
            onClick={() => navigate("/create-trip")}
            className="mt-6 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950"
          >
            Create a Trip
          </button>

        </div>
      </div>
    );
  }

  // ------------------------------------------
  // TOTALS
  // ------------------------------------------

  const itinerary = currentItinerary;

  const totalActivities = itinerary.reduce(
    (total, day) =>
      total + (day.activities?.length || 0),
    0
  );

  const totalEstimatedCost = itinerary.reduce(
    (total, day) =>
      total +
      (day.activities || []).reduce(
        (sum, activity) =>
          sum + Number(activity.estimatedCost || 0),
        0
      ),
    0
  );

  const tripBudget = Number(trip.budget || 0);

  const budgetRemaining = tripBudget - totalEstimatedCost;

  const budgetPercentage =
    tripBudget > 0
      ? Math.min(
          100,
          Math.round((totalEstimatedCost / tripBudget) * 100)
        )
      : 0;

  const isOverBudget = budgetRemaining < 0;

  // ------------------------------------------
  // MAIN UI
  // ------------------------------------------

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4">

          <button
            onClick={() =>
              navigate("/trip-preview", {
                state: {
                  trip,
                  itinerary: {
                    ...parsedItinerary,
                    days: currentItinerary,
                  },
                  weather,
                },
              })
            }
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <Link to="/" className="flex items-center gap-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900">
              <Navigation size={19} className="text-cyan-300" />
            </div>

            <span className="hidden font-serif text-lg font-bold text-slate-900 sm:inline sm:text-xl">
              Aurora Escapes
            </span>

          </Link>

          <div className="flex items-center gap-3">

            <Link
              to="/profile"
              className="hidden items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-cyan-600 sm:flex"
            >
              <UserRound size={18} />
              My Profile
            </Link>

            <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 md:flex">
              <CheckCircle2 size={15} />
              {adapted ? "Trip Adapted" : "AI Plan Ready"}
            </div>

          </div>

        </div>

      </nav>

      {/* HEADER */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">
                Your smart itinerary
              </p>

              <h1 className="break-words font-serif text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">
                {trip.destination}
              </h1>

              <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500">

                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {trip.startDate} → {trip.endDate}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  {trip.travelers || 1} traveler(s)
                </div>

              </div>

            </div>

            {/* TRIP STATISTICS */}

            <div className="grid grid-cols-3 gap-3">

              <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="text-2xl font-bold text-slate-900">
                  {itinerary.length}
                </p>
                <p className="mt-1 text-xs text-slate-500">Days</p>
              </div>

              <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="text-2xl font-bold text-slate-900">
                  {totalActivities}
                </p>
                <p className="mt-1 text-xs text-slate-500">Activities</p>
              </div>

              <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="text-xl font-bold text-slate-900">
                  ₹{totalEstimatedCost.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-xs text-slate-500">Estimated</p>
              </div>

            </div>

          </div>

          {/* SAVE TRIP ACTION */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">

            <button
              onClick={handleSaveTrip}
              disabled={isSaving || isSaved || !itinerary.length}
              className={`flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition disabled:cursor-not-allowed ${
                isSaved
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-cyan-300 text-slate-950 hover:bg-cyan-200"
              }`}
            >

              {isSaving ? (
                <>
                  <RefreshCw size={17} className="animate-spin" />
                  Saving Trip...
                </>
              ) : isSaved ? (
                <>
                  <Check size={18} />
                  Trip Saved
                </>
              ) : (
                <>
                  <Bookmark size={18} />
                  Save Planned Trip
                </>
              )}

            </button>

            <Link
              to="/profile"
              className="flex items-center justify-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700"
            >
              <UserRound size={17} />
              View My Saved Trips
            </Link>

          </div>

          {saveMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              <CheckCircle2 size={18} />
              {saveMessage}
              <Link
                to="/profile"
                className="ml-auto font-bold underline"
              >
                View Profile
              </Link>
            </div>
          )}

          {saveError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {saveError}
            </div>
          )}

        </div>

      </section>

      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6">

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

          {/* LEFT SECTION */}

          <div>

            {/* ADAPT TRIP */}

            <div className="mb-8 rounded-3xl border border-cyan-100 bg-cyan-50 p-6">

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-cyan-700">
                      <Sparkles size={19} />
                    </div>

                    <h3 className="font-semibold text-slate-900">
                      {adapted
                        ? "Your plans were updated"
                        : "Plans changed?"}
                    </h3>

                  </div>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                    {adapted
                      ? "Aurora Escapes adjusted your itinerary using the latest available conditions."
                      : "Let Aurora Escapes use the latest conditions to adjust your itinerary."}
                  </p>

                </div>

                <button
                  onClick={handleAdaptTrip}
                  disabled={isAdapting}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                >

                  <RefreshCw
                    size={16}
                    className={isAdapting ? "animate-spin" : ""}
                  />

                  {isAdapting
                    ? "Adapting..."
                    : adapted
                    ? "Adapt Again"
                    : "Adapt My Trip"}

                </button>

              </div>

            </div>

            {/* DAY-WISE ITINERARY */}

            <div className="space-y-8">

              {itinerary.length === 0 ? (

                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
                  <Sparkles size={32} className="mx-auto text-cyan-600" />
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    No itinerary available
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Please generate your trip again.
                  </p>
                </div>

              ) : (

                itinerary.map((day, dayIndex) => {

                  const dayWeather = getWeatherForDate(day.date);

                  return (

                    <div
                      key={day.day ?? dayIndex}
                      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                    >

                      {/* DAY HEADER */}

                      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6 sm:py-5 sm:flex-row sm:items-center">

                        <div>

                          <p className="text-sm font-semibold text-cyan-600">
                            DAY {day.day ?? dayIndex + 1}
                          </p>

                          <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                            {day.title || `Day ${dayIndex + 1}`}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {day.date}
                          </p>

                        </div>

                        {/* WEATHER */}

                        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">

                          <CloudSun size={20} className="text-cyan-600" />

                          <div>

                            <p className="text-sm font-semibold text-slate-800">
                              {dayWeather
                                ? dayWeather.description
                                : day.weather || "Weather outlook"}
                            </p>

                            {dayWeather && (
                              <p className="text-xs text-slate-500">

                                {dayWeather.minTemp !== null &&
                                  `${Math.round(dayWeather.minTemp)}°C`}

                                {dayWeather.minTemp !== null &&
                                  dayWeather.maxTemp !== null &&
                                  " – "}

                                {dayWeather.maxTemp !== null &&
                                  `${Math.round(dayWeather.maxTemp)}°C`}

                                {dayWeather.precipitation !== null &&
                                  ` · ${dayWeather.precipitation}% rain`}

                                {dayWeather.precipitation === null &&
                                  dayWeather.precipitationSum !== null &&
                                  ` · ${dayWeather.precipitationSum} mm precipitation`}

                              </p>
                            )}

                          </div>

                        </div>

                      </div>

                      {/* ACTIVITIES */}

                      <div className="divide-y divide-slate-100">

                        {(day.activities || []).map(
                          (activity, activityIndex) => (

                            <div
                              key={activityIndex}
                              className="px-6 py-6 transition hover:bg-slate-50"
                            >

                              <div className="flex gap-5">

                                {/* TIME */}

                                <div className="w-16 shrink-0">

                                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">

                                    <Clock3 size={15} className="text-cyan-600" />

                                    {activity.time || "--:--"}

                                  </div>

                                </div>

                                {/* ACTIVITY DETAILS */}

                                <div className="min-w-0 flex-1">

                                  <h4 className="font-semibold text-slate-900">
                                    {activity.title || "Activity"}
                                  </h4>

                                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">

                                    {activity.location && (
                                      <div className="flex items-center gap-1.5">
                                        <MapPin size={14} />
                                        {activity.location}
                                      </div>
                                    )}

                                    {activity.duration && (
                                      <div className="flex items-center gap-1.5">
                                        <Clock3 size={14} />
                                        {activity.duration}
                                      </div>
                                    )}

                                  </div>

                                </div>

                                {/* COST */}

                                <div className="shrink-0 text-right">

                                  <p className="text-sm font-semibold text-slate-900">
                                    {Number(activity.estimatedCost || 0) === 0
                                      ? "Free"
                                      : `₹${Number(
                                          activity.estimatedCost
                                        ).toLocaleString("en-IN")}`}
                                  </p>

                                </div>

                              </div>

                            </div>

                          )
                        )}

                      </div>

                    </div>

                  );
                })

              )}

            </div>

          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="space-y-6">

            {/* AI OPTIMIZED */}

            <div className="rounded-3xl bg-slate-900 p-6 text-white">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300 text-slate-950">
                <Sparkles size={21} />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-bold">
                {adapted
                  ? "Trip re-optimized"
                  : "Your trip is optimized"}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Activities are arranged to reduce unnecessary travel while matching your selected pace and interests.
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-700 pt-5 text-sm">

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Travel style</span>
                  <span className="font-medium">
                    {trip.travelStyle || "Balanced"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Pace</span>
                  <span className="font-medium">
                    {trip.pace || "Moderate"}
                  </span>
                </div>

              </div>

            </div>

            {/* WEATHER CARD */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <CloudSun size={19} />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Weather-aware
                  </h3>

                  <p className="text-xs text-slate-500">
                    {weather?.success
                      ? weather.type === "detailed"
                        ? "Detailed forecast available"
                        : "Long-range outlook"
                      : "Forecast will update closer to travel"}
                  </p>

                </div>

              </div>

              {weather?.success &&
                weather.daily?.time?.length > 0 && (

                  <div className="mt-5 space-y-3">

                    {weather.daily.time.slice(0, 5).map(
                      (date, index) => (

                        <div
                          key={date}
                          className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3"
                        >

                          <div>

                            <p className="text-sm font-medium text-slate-800">
                              {date}
                            </p>

                            <p className="text-xs text-slate-500">
                              {getWeatherDescription(
                                weather.daily.weather_code?.[index]
                              )}
                            </p>

                          </div>

                          <div className="text-right">

                            <p className="text-sm font-semibold text-slate-900">
                              {weather.daily.temperature_2m_max?.[index] != null
                                ? `${Math.round(
                                    weather.daily.temperature_2m_max[index]
                                  )}°C`
                                : "--"}
                            </p>

                            <p className="text-xs text-slate-500">
                              {weather.daily.precipitation_probability_max?.[index] ?? 0}% rain
                            </p>

                          </div>

                        </div>

                      )
                    )}

                  </div>

                )}

              {!weather?.success && (
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Weather forecasts become more reliable closer to your travel dates. Aurora Escapes will use available conditions when adapting your plan.
                </p>
              )}

            </div>

            {/* SMART BUDGET */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <WalletCards size={19} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Smart Budget
                  </h3>
                  <p className="text-xs text-slate-500">
                    Track your estimated spending
                  </p>
                </div>

              </div>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between">

                  <span className="text-sm text-slate-500">
                    Estimated Cost
                  </span>

                  <span className="text-lg font-bold text-slate-900">
                    ₹{totalEstimatedCost.toLocaleString("en-IN")}
                  </span>

                </div>

                {tripBudget > 0 && (
                  <>

                    <div className="flex items-center justify-between">

                      <span className="text-sm text-slate-500">
                        Your Budget
                      </span>

                      <span className="text-sm font-semibold text-slate-700">
                        ₹{tripBudget.toLocaleString("en-IN")}
                      </span>

                    </div>

                    <div>

                      <div className="mb-2 flex items-center justify-between">

                        <span className="text-xs text-slate-500">
                          Budget usage
                        </span>

                        <span className={`text-xs font-semibold ${
                          isOverBudget ? "text-red-600" : "text-cyan-700"
                        }`}>
                          {budgetPercentage}%
                        </span>

                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                        <div
                          className={`h-full rounded-full transition-all ${
                            isOverBudget ? "bg-red-500" : "bg-cyan-500"
                          }`}
                          style={{ width: `${budgetPercentage}%` }}
                        />

                      </div>

                    </div>

                    <div className={`rounded-2xl p-4 ${
                      isOverBudget ? "bg-red-50" : "bg-emerald-50"
                    }`}>

                      <div className="flex items-center justify-between">

                        <span className={`text-sm font-medium ${
                          isOverBudget ? "text-red-700" : "text-emerald-700"
                        }`}>
                          {isOverBudget ? "Over Budget" : "Remaining"}
                        </span>

                        <span className={`text-lg font-bold ${
                          isOverBudget ? "text-red-700" : "text-emerald-700"
                        }`}>
                          ₹{Math.abs(budgetRemaining).toLocaleString("en-IN")}
                        </span>

                      </div>

                      <p className={`mt-1 text-xs ${
                        isOverBudget ? "text-red-600" : "text-emerald-600"
                      }`}>
                        {isOverBudget
                          ? "Consider choosing lower-cost activities."
                          : "You are currently within your planned budget."}
                      </p>

                    </div>

                  </>
                )}

                {tripBudget <= 0 && (
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-medium text-slate-700">
                      No budget set
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Set a trip budget to track your spending and remaining balance.
                    </p>
                  </div>
                )}

              </div>

            </div>

            {/* SAVE REMINDER */}

            <div className="rounded-3xl border border-cyan-100 bg-cyan-50 p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-cyan-700">
                  <Bookmark size={19} />
                </div>

                <h3 className="font-semibold text-slate-900">
                  Keep your journey
                </h3>

              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Save this itinerary to your profile and access your travel plans whenever you need them.
              </p>

              <button
                onClick={handleSaveTrip}
                disabled={isSaving || isSaved || !itinerary.length}
                className="mt-5 w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                {isSaved ? "Already Saved" : "Save This Trip"}
              </button>

              <Link
                to="/profile"
                className="mt-4 block text-center text-sm font-semibold text-cyan-700 hover:underline"
              >
                Open My Profile →
              </Link>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Itinerary;
