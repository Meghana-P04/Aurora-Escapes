import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs, orderBy, query } from "firebase/firestore";
import { ArrowLeft, CalendarDays, Compass, LoaderCircle, MapPin, Trash2, Users, Wallet, LogOut } from "lucide-react";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function MyTrips() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/login", { replace: true, state: { from: { pathname: "/my-trips" } } });
      return;
    }

    let active = true;
    async function loadTrips() {
      setFetching(true);
      setError("");
      try {
        const tripsRef = collection(db, "users", user.uid, "trips");
        const snapshot = await getDocs(query(tripsRef, orderBy("updatedAt", "desc")));
        if (active) setTrips(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
      } catch (err) {
        console.error("Could not load saved trips:", err);
        if (active) setError("We couldn't load your trips. Check your Firestore rules and internet connection.");
      } finally {
        if (active) setFetching(false);
      }
    }
    loadTrips();
    return () => { active = false; };
  }, [user, loading, navigate]);

  const openTrip = (saved) => navigate("/itinerary", {
    state: {
      trip: saved.trip,
      itinerary: saved.itinerary,
      weather: saved.weather || null,
      tripId: saved.id,
    },
  });

  const removeTrip = async (tripId) => {
    if (!window.confirm("Delete this saved trip? This cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, "users", user.uid, "trips", tripId));
      setTrips((current) => current.filter((item) => item.id !== tripId));
    } catch (err) {
      console.error(err);
      setError("Unable to delete this trip. Please try again.");
    }
  };

  const dateLabel = (value) => {
    if (!value) return "Dates not available";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  if (loading || fetching) return <div className="flex min-h-screen items-center justify-center gap-3 text-slate-600"><LoaderCircle className="animate-spin"/> Loading your trips…</div>;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-950"><ArrowLeft size={18}/> Back to Aurora Escapes</Link>
          <button onClick={async()=>{await logout();navigate("/");}} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-white"><LogOut size={16}/> Sign out</button>
        </header>
        <section className="py-10">
          <p className="text-xs font-bold tracking-[0.25em] text-cyan-700">YOUR TRAVEL COLLECTION</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div><h1 className="font-serif text-4xl font-bold text-slate-950">My Trips</h1><p className="mt-2 text-slate-500">Welcome{user?.displayName ? `, ${user.displayName}` : " back"}. Your saved itineraries are all in one place.</p></div>
            <Link to="/create-trip" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-700">Plan a new trip</Link>
          </div>
        </section>
        {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {trips.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700"><Compass size={30}/></div>
            <h2 className="mt-5 font-serif text-2xl font-bold text-slate-900">Your next adventure starts here</h2>
            <p className="mx-auto mt-2 max-w-md text-slate-500">When you generate an itinerary while signed in, Aurora Escapes will save it here automatically.</p>
            <Link to="/create-trip" className="mt-6 inline-flex rounded-full bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-cyan-700">Create your first trip</Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((saved) => {
              const trip = saved.trip || {};
              const days = saved.itinerary?.days || [];
              return (
                <article key={saved.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="bg-gradient-to-br from-slate-950 to-cyan-900 p-6 text-white">
                    <div className="flex items-start justify-between gap-3"><span className="rounded-full bg-white/15 px-3 py-1 text-xs">Saved itinerary</span><button onClick={()=>removeTrip(saved.id)} title="Delete trip" className="rounded-full bg-white/10 p-2 text-white hover:bg-red-500"><Trash2 size={16}/></button></div>
                    <h2 className="mt-7 font-serif text-2xl font-bold">{trip.destination || "Untitled destination"}</h2>
                    <p className="mt-1 flex items-center gap-2 text-sm text-cyan-100"><MapPin size={14}/>{trip.destination || "Destination"}</p>
                  </div>
                  <div className="space-y-3 p-5 text-sm text-slate-600">
                    <p className="flex items-center gap-2"><CalendarDays size={16}/>{dateLabel(trip.startDate)} – {dateLabel(trip.endDate)}</p>
                    <p className="flex items-center gap-2"><Users size={16}/>{trip.travelers || 1} traveler(s)</p>
                    {trip.budget ? <p className="flex items-center gap-2"><Wallet size={16}/>₹{Number(trip.budget).toLocaleString("en-IN")} budget</p> : null}
                    <p>{days.length} itinerary day(s)</p>
                    <button onClick={()=>openTrip(saved)} className="mt-2 w-full rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-cyan-700">Open itinerary</button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyTrips;
