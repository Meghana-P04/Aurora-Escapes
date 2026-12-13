import { useState } from "react";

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
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

function Itinerary() {
  const location = useLocation();
  const navigate = useNavigate();

  // ---------------------------------------------------------
  // DATA FROM PREVIOUS PAGE
  // ---------------------------------------------------------

  const trip = location.state?.trip;
  const aiItinerary = location.state?.itinerary;
  const weather = location.state?.weather;

  // ---------------------------------------------------------
  // PARSE GEMINI ITINERARY
  // ---------------------------------------------------------

  let parsedItinerary = {};

  try {
    if (typeof aiItinerary === "string") {
      parsedItinerary = JSON.parse(aiItinerary);
    } else {
      parsedItinerary = aiItinerary || {};
    }
  } catch (error) {
    console.error("Error parsing Gemini itinerary:", error);
    parsedItinerary = {};
  }

  console.log("Gemini itinerary:", parsedItinerary);
  console.log("Weather data:", weather);

  // ---------------------------------------------------------
  // CURRENT ITINERARY
  // ---------------------------------------------------------
  // This is the itinerary actually displayed on screen.
  // Adapt My Trip will update this state.
  // ---------------------------------------------------------

  const [currentItinerary, setCurrentItinerary] = useState(
    parsedItinerary.days || []
  );

  const [isAdapting, setIsAdapting] = useState(false);
  const [adapted, setAdapted] = useState(false);

  // ---------------------------------------------------------
  // ADAPT TRIP
  // ---------------------------------------------------------

  const handleAdaptTrip = async () => {
    try {
      setIsAdapting(true);

      console.log("=================================");
      console.log("ADAPT MY TRIP CLICKED");
      console.log("OLD ITINERARY:", currentItinerary);
      console.log("WEATHER:", weather);
      console.log("=================================");

      const response = await fetch(
        "http://localhost:5000/api/trips/adapt",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            trip: trip,

            // IMPORTANT:
            // Send the itinerary currently displayed
            itinerary: {
              ...parsedItinerary,
              days: currentItinerary,
            },

            weather: weather,
          }),
        }
      );

      console.log(
        "Adapt response status:",
        response.status
      );

      const data = await response.json();

      console.log(
        "RAW ADAPT RESPONSE:",
        data
      );

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to adapt itinerary"
        );
      }

      // -----------------------------------------------------
      // PARSE GEMINI RESPONSE
      // -----------------------------------------------------

      let adaptedData = data.itinerary;

      if (typeof adaptedData === "string") {
        adaptedData = JSON.parse(adaptedData);
      }

      console.log(
        "NEW ITINERARY FROM GEMINI:",
        adaptedData
      );

      // -----------------------------------------------------
      // GET DAYS
      // -----------------------------------------------------

      const updatedDays = Array.isArray(adaptedData)
        ? adaptedData
        : adaptedData.days || [];

      console.log(
        "UPDATED DAYS:",
        updatedDays
      );

      if (updatedDays.length === 0) {
        throw new Error(
          "Gemini returned an empty itinerary."
        );
      }

      // -----------------------------------------------------
      // UPDATE SCREEN
      // -----------------------------------------------------

      setCurrentItinerary(updatedDays);

      setAdapted(true);

      console.log(
        "SCREEN UPDATED WITH NEW ITINERARY"
      );

    } catch (error) {
      console.error(
        "Adaptation error:",
        error
      );

      alert(
        error.message ||
          "Could not adapt the itinerary. Please try again."
      );

    } finally {
      setIsAdapting(false);
    }
  };

  // ---------------------------------------------------------
  // WEATHER DESCRIPTION
  // Open-Meteo WMO weather codes
  // ---------------------------------------------------------

  const getWeatherDescription = (code) => {
    if (code === 0) {
      return "Clear sky";
    }

    if (code === 1) {
      return "Mainly clear";
    }

    if (code === 2) {
      return "Partly cloudy";
    }

    if (code === 3) {
      return "Cloudy";
    }

    if (code >= 45 && code <= 48) {
      return "Foggy";
    }

    if (code >= 51 && code <= 57) {
      return "Drizzle";
    }

    if (code >= 61 && code <= 67) {
      return "Rain";
    }

    if (code >= 71 && code <= 77) {
      return "Snow";
    }

    if (code >= 80 && code <= 82) {
      return "Rain showers";
    }

    if (code >= 85 && code <= 86) {
      return "Snow showers";
    }

    if (code >= 95 && code <= 99) {
      return "Thunderstorm";
    }

    return "Weather information";
  };

  // ---------------------------------------------------------
  // GET WEATHER FOR PARTICULAR DATE
  // ---------------------------------------------------------

  const getWeatherForDate = (date) => {
  if (!weather?.daily?.time) {
    return null;
  }

  const normalizedDate = String(date).split("T")[0];

  const index = weather.daily.time.findIndex(
    (weatherDate) => weatherDate === normalizedDate
  );

  if (index === -1) {
    return null;
  }

  const weatherCode = weather.daily.weather_code?.[index];

  const maxTemp = weather.daily.temperature_2m_max?.[index];
  const minTemp = weather.daily.temperature_2m_min?.[index];

  const precipitation =
    weather.daily.precipitation_probability_max?.[index];

  const precipitationSum =
    weather.daily.precipitation_sum?.[index];

  return {
    description:
      weatherCode !== undefined && weatherCode !== null
        ? getWeatherDescription(weatherCode)
        : weather.type === "seasonal"
        ? "Long-range outlook"
        : "Weather outlook",

    maxTemp:
      maxTemp !== undefined && maxTemp !== null
        ? maxTemp
        : null,

    minTemp:
      minTemp !== undefined && minTemp !== null
        ? minTemp
        : null,

    precipitation:
      precipitation !== undefined && precipitation !== null
        ? precipitation
        : null,

    precipitationSum:
      precipitationSum !== undefined && precipitationSum !== null
        ? precipitationSum
        : null,

    type: weather.type || "unknown",
  };
};

  // ---------------------------------------------------------
  // NO TRIP
  // ---------------------------------------------------------

  if (!trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">

          <h1 className="font-serif text-3xl font-bold text-slate-900">
            No itinerary found
          </h1>

          <p className="mt-3 text-slate-500">
            Please create a trip first.
          </p>

          <button
            onClick={() =>
              navigate("/create-trip")
            }
            className="mt-6 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white"
          >
            Create a Trip
          </button>

        </div>
      </div>
    );
  }

  // ---------------------------------------------------------
  // CURRENT ITINERARY
  // ---------------------------------------------------------

  const itinerary = currentItinerary;

  // ---------------------------------------------------------
  // TOTAL ACTIVITIES
  // ---------------------------------------------------------

  const totalActivities = itinerary.reduce(
    (total, day) =>
      total +
      (day.activities?.length || 0),
    0
  );

  // ---------------------------------------------------------
  // TOTAL ESTIMATED COST
  // ---------------------------------------------------------

  const totalEstimatedCost = itinerary.reduce(
    (total, day) =>
      total +
      (day.activities || []).reduce(
        (dayTotal, activity) =>
          dayTotal +
          Number(
            activity.estimatedCost || 0
          ),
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

  // ---------------------------------------------------------
  // MAIN UI
  // ---------------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* BACK */}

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
            className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft size={18} />

            Back
          </button>

          {/* LOGO */}

          <div className="flex items-center gap-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900">

              <Navigation
                size={18}
                className="text-cyan-300"
              />

            </div>

            <span className="font-serif text-xl font-bold text-slate-900">
              Aurora Escapes
            </span>

          </div>

          {/* STATUS */}

          <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 md:flex">

            <CheckCircle2 size={16} />

            {adapted
              ? "Trip Adapted"
              : "AI Plan Ready"}

          </div>

        </div>

      </nav>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">
                Your smart itinerary
              </p>

              <h1 className="font-serif text-4xl font-bold text-slate-900 md:text-5xl">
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

            {/* STATS */}

            <div className="grid grid-cols-3 gap-3">

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center">

                <p className="text-2xl font-bold text-slate-900">
                  {itinerary.length}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Days
                </p>

              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center">

                <p className="text-2xl font-bold text-slate-900">
                  {totalActivities}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Activities
                </p>

              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center">

                <p className="text-2xl font-bold text-slate-900">
                  ₹
                  {totalEstimatedCost.toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Estimated
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

          {/* =================================================
              LEFT
          ================================================= */}

          <div>

            {/* ADAPT CARD */}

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

                {/* ADAPT BUTTON */}

                <button
                  onClick={handleAdaptTrip}
                  disabled={isAdapting}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  <RefreshCw
                    size={16}
                    className={
                      isAdapting
                        ? "animate-spin"
                        : ""
                    }
                  />

                  {isAdapting
                    ? "Adapting..."
                    : adapted
                    ? "Adapt Again"
                    : "Adapt My Trip"}

                </button>

              </div>

            </div>

            {/* =================================================
                ITINERARY DAYS
            ================================================= */}

            <div className="space-y-8">

              {itinerary.length === 0 ? (

                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">

                  <Sparkles
                    size={32}
                    className="mx-auto text-cyan-600"
                  />

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    No itinerary available
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Please generate your trip again.
                  </p>

                </div>

              ) : (

                itinerary.map(
                  (day, dayIndex) => {

                    const dayWeather =
                      getWeatherForDate(
                        day.date
                      );

                    return (

                      <div
                        key={
                          day.day ??
                          dayIndex
                        }
                        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                      >

                        {/* DAY HEADER */}

                        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center">

                          <div>

                            <p className="text-sm font-semibold text-cyan-600">
                              DAY{" "}
                              {day.day ??
                                dayIndex + 1}
                            </p>

                            <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900">

                              {day.title ||
                                `Day ${
                                  day.day ??
                                  dayIndex + 1
                                }`}

                            </h3>

                            <p className="mt-1 text-sm text-slate-500">

                              {day.date}

                            </p>

                          </div>

                          {/* WEATHER */}

                          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">

                            <CloudSun
                              size={20}
                              className="text-cyan-600"
                            />

                            <div>

                              <p className="text-sm font-semibold text-slate-800">

                                {dayWeather
                                  ? dayWeather.description
                                  : day.weather ||
                                    "Weather outlook"}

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
                            (
                              activity,
                              activityIndex
                            ) => (

                              <div
                                key={
                                  activityIndex
                                }
                                className="px-6 py-6 transition hover:bg-slate-50"
                              >

                                <div className="flex gap-5">

                                  {/* TIME */}

                                  <div className="w-16 shrink-0">

                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">

                                      <Clock3
                                        size={15}
                                        className="text-cyan-600"
                                      />

                                      {activity.time ||
                                        "--:--"}

                                    </div>

                                  </div>

                                  {/* ACTIVITY */}

                                  <div className="min-w-0 flex-1">

                                    <h4 className="font-semibold text-slate-900">

                                      {activity.title ||
                                        "Activity"}

                                    </h4>

                                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">

                                      {activity.location && (
                                        <div className="flex items-center gap-1.5">

                                          <MapPin
                                            size={14}
                                          />

                                          {
                                            activity.location
                                          }

                                        </div>
                                      )}

                                      {activity.duration && (
                                        <div className="flex items-center gap-1.5">

                                          <Clock3
                                            size={14}
                                          />

                                          {
                                            activity.duration
                                          }

                                        </div>
                                      )}

                                    </div>

                                  </div>

                                  {/* COST */}

                                  <div className="shrink-0 text-right">

                                    <p className="text-sm font-semibold text-slate-900">

                                      {Number(
                                        activity.estimatedCost ||
                                          0
                                      ) === 0
                                        ? "Free"
                                        : `₹${Number(
                                            activity.estimatedCost
                                          ).toLocaleString()}`}

                                    </p>

                                  </div>

                                </div>

                              </div>

                            )
                          )}

                        </div>

                      </div>

                    );
                  }
                )

              )}

            </div>

          </div>

          {/* =================================================
              RIGHT SIDEBAR
          ================================================= */}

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

                Activities are arranged to reduce unnecessary
                travel while matching your selected pace and
                interests.

              </p>

              <div className="mt-6 space-y-3 border-t border-slate-700 pt-5 text-sm">

                <div className="flex items-center justify-between">

                  <span className="text-slate-400">
                    Travel style
                  </span>

                  <span className="font-medium">
                    {trip.travelStyle ||
                      "Balanced"}
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <span className="text-slate-400">
                    Pace
                  </span>

                  <span className="font-medium">
                    {trip.pace ||
                      "Moderate"}
                  </span>

                </div>

              </div>

            </div>

            {/* WEATHER */}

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
                weather.daily?.time?.length >
                  0 && (

                  <div className="mt-5 space-y-3">

                    {weather.daily.time
                      .slice(0, 5)
                      .map(
                        (
                          date,
                          index
                        ) => {

                          const code =
                            weather.daily
                              .weather_code?.[
                              index
                            ];

                          return (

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
                                    code
                                  )}

                                </p>

                              </div>

                              <div className="text-right">

                                <p className="text-sm font-semibold text-slate-900">

                                  {Math.round(
                                    weather.daily
                                      .temperature_2m_max?.[
                                      index
                                    ] || 0
                                  )}
                                  °C

                                </p>

                                <p className="text-xs text-slate-500">

                                  {weather.daily
                                    .precipitation_probability_max?.[
                                    index
                                  ] ?? 0}
                                  % rain

                                </p>

                              </div>

                            </div>

                          );

                        }
                      )}

                  </div>

                )}

              {!weather?.success && (

                <p className="mt-5 text-sm leading-6 text-slate-600">

                  Weather forecasts become more reliable
                  closer to your travel dates. Aurora Escapes
                  will use available conditions when adapting
                  your plan.

                </p>

              )}

            </div>

  {/* BUDGET */}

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

    {/* ESTIMATED */}

    <div className="flex items-center justify-between">

      <span className="text-sm text-slate-500">
        Estimated Cost
      </span>

      <span className="text-lg font-bold text-slate-900">
        ₹{totalEstimatedCost.toLocaleString()}
      </span>

    </div>

    {/* BUDGET */}

    {tripBudget > 0 && (
      <>

        <div className="flex items-center justify-between">

          <span className="text-sm text-slate-500">
            Your Budget
          </span>

          <span className="text-sm font-semibold text-slate-700">
            ₹{tripBudget.toLocaleString()}
          </span>

        </div>

        {/* PROGRESS BAR */}

        <div>

          <div className="mb-2 flex items-center justify-between">

            <span className="text-xs text-slate-500">
              Budget usage
            </span>

            <span
              className={`text-xs font-semibold ${
                isOverBudget
                  ? "text-red-600"
                  : "text-cyan-700"
              }`}
            >
              {budgetPercentage}%
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">

            <div
              className={`h-full rounded-full transition-all ${
                isOverBudget
                  ? "bg-red-500"
                  : "bg-cyan-500"
              }`}
              style={{
                width: `${budgetPercentage}%`,
              }}
            />

          </div>

        </div>

        {/* REMAINING / OVER BUDGET */}

        <div
          className={`rounded-2xl p-4 ${
            isOverBudget
              ? "bg-red-50"
              : "bg-emerald-50"
          }`}
        >

          <div className="flex items-center justify-between">

            <span
              className={`text-sm font-medium ${
                isOverBudget
                  ? "text-red-700"
                  : "text-emerald-700"
              }`}
            >
              {isOverBudget
                ? "Over Budget"
                : "Remaining"}
            </span>

            <span
              className={`text-lg font-bold ${
                isOverBudget
                  ? "text-red-700"
                  : "text-emerald-700"
              }`}
            >
              ₹{Math.abs(budgetRemaining).toLocaleString()}
            </span>

          </div>

          <p
            className={`mt-1 text-xs ${
              isOverBudget
                ? "text-red-600"
                : "text-emerald-600"
            }`}
          >
            {isOverBudget
              ? "Consider reducing activities or choosing lower-cost options."
              : "You are currently within your planned budget."}
          </p>

        </div>

      </>
    )}

    {/* NO BUDGET */}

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

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Itinerary;