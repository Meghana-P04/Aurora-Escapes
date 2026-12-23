import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Sparkles,
  Users,
  WalletCards,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

function TripPreview() {
  const location = useLocation();
  const navigate = useNavigate();

  const trip = location.state?.trip;
  const itinerary = location.state?.itinerary;
  const weather = location.state?.weather;

  // If someone directly opens this page without creating a trip
  if (!trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

        <div className="text-center">

          <h1 className="font-serif text-3xl font-bold text-slate-900">
            No trip found
          </h1>

          <p className="mt-3 text-slate-500">
            Please create a trip first.
          </p>

          <button
           onClick={() =>
  navigate("/itinerary", {
    state: {
      trip,
      itinerary,
      weather,
    },
  })
}

            className="mt-6 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white"
          >
            Create a Trip
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">

          <button
            onClick={() => navigate("/create-trip")}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={18} />
            Edit Trip
          </button>

          <div className="flex items-center gap-2">

            <Sparkles
              size={22}
              className="text-cyan-500"
            />

            <span className="font-serif text-xl font-bold">
              Aurora Escapes
            </span>

          </div>

          <div className="w-20" />

        </div>

      </nav>


      {/* Main */}
      <main className="px-4 py-8 sm:px-6 sm:py-12">

        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-50">

              <CheckCircle2
                size={32}
                className="text-cyan-600"
              />

            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
              Trip preferences saved
            </p>

            <h1 className="mt-3 break-words font-serif text-3xl font-bold text-slate-900 sm:text-5xl">
              Your {trip.destination} adventure
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              We've captured your preferences. Aurora AI is ready to
              build your personalized itinerary.
            </p>

          </div>


          {/* Trip Summary */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <SummaryCard
              icon={<MapPin />}
              title="Destination"
              value={trip.destination}
            />

            <SummaryCard
              icon={<CalendarDays />}
              title="Travel Dates"
              value={`${trip.startDate} → ${trip.endDate}`}
            />

            <SummaryCard
              icon={<Users />}
              title="Travelers"
              value={`${trip.travelers} ${
                Number(trip.travelers) === 1
                  ? "Traveler"
                  : "Travelers"
              }`}
            />

            <SummaryCard
              icon={<WalletCards />}
              title="Budget"
              value={`₹${Number(trip.budget).toLocaleString("en-IN")}`}
            />

          </div>


          {/* Preferences */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Your travel preferences
            </h2>


            {/* Interests */}
            <div className="mt-6">

              <p className="text-sm font-semibold text-slate-700">
                Interests
              </p>

              <div className="mt-3 flex flex-wrap gap-2">

                {trip.interests?.length > 0 ? (

                  trip.interests.map((interest) => (

                    <span
                      key={interest}
                      className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700"
                    >
                      {interest}
                    </span>

                  ))

                ) : (

                  <span className="text-sm text-slate-500">
                    No interests selected
                  </span>

                )}

              </div>

            </div>


            {/* Style + Pace */}
            <div className="mt-7 grid gap-6 sm:grid-cols-2">

              <div>

                <p className="text-sm font-semibold text-slate-700">
                  Travel Style
                </p>

                <p className="mt-2 text-slate-600">
                  {trip.travelStyle || "Not selected"}
                </p>

              </div>


              <div>

                <p className="text-sm font-semibold text-slate-700">
                  Travel Pace
                </p>

                <p className="mt-2 text-slate-600">
                  {trip.pace || "Not selected"}
                </p>

              </div>

            </div>

          </div>


          {/* AI Generation Card */}
          <div className="mt-8 overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-xl">

            <div className="flex flex-col items-center text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-300 text-slate-950">

                <Sparkles size={30} />

              </div>


              <h2 className="mt-6 font-serif text-3xl font-bold">
                Ready to build your itinerary?
              </h2>


              <p className="mt-3 max-w-xl leading-7 text-slate-300">
                Aurora AI will combine your preferences with destinations,
                activities, travel times, weather and your budget to create
                an optimized day-by-day journey.
              </p>


              <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-slate-300">

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <MapPin size={15} />
                  Personalized locations
                </span>

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <Clock3 size={15} />
                  Smart scheduling
                </span>

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <WalletCards size={15} />
                  Budget aware
                </span>

              </div>


              <button
                onClick={() =>
                 navigate("/itinerary", {
                       state: {
                       trip,
                       itinerary,
                    },
               })
             }
                className="group mt-8 flex items-center gap-3 rounded-full bg-cyan-300 px-8 py-4 font-semibold text-slate-950 transition hover:bg-cyan-200"
              >

                <Sparkles size={20} />

                Generate My Itinerary

              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}


/* Summary Card */

function SummaryCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
        {icon}
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </p>

      <p className="mt-1 font-semibold text-slate-900">
        {value}
      </p>

    </div>
  );
}

export default TripPreview;