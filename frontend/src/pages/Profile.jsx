
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "../firebase/firebase";

import {
  Compass,
  Home,
  MapPin,
  UserRound,
  CalendarDays,
  Wallet,
  Clock3,
  LogOut,
  Pencil,
  ArrowRight,
  Plane,
  Bookmark,
  Save,
  X,
  Mail,
  Phone,
  Cake
} from "lucide-react";

export default function Profile() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    phoneNumber: "",
    email: "",
    currentLocation: ""
  });

  const [savedTrips, setSavedTrips] = useState([]);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load profile and saved trips
  useEffect(() => {
    if (loading) return;

    if (!user) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      try {
        setPageLoading(true);
        setError("");

        // Fetch profile
        const profileRef = doc(db, "users", user.uid);
        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          const data = profileSnap.data();

          setProfile({
            name: data.name || "",
            age: data.age || "",
            phoneNumber: data.phoneNumber || "",
            email: data.email || user.email || "",
            currentLocation: data.currentLocation || ""
          });

          // Ask users with incomplete profiles to edit
          if (
            !data.name ||
            !data.age ||
            !data.phoneNumber ||
            !data.currentLocation
          ) {
            setEditing(true);
          }
        } else {
          setProfile(prev => ({
            ...prev,
            email: user.email || ""
          }));

          setEditing(true);
        }

        // Fetch saved trips
        const tripsRef = collection(
          db,
          "users",
          user.uid,
          "savedTrips"
        );

        const tripsSnapshot = await getDocs(tripsRef);

        const trips = tripsSnapshot.docs.map(item => ({
          id: item.id,
          ...item.data()
        }));

        // Latest saved trips first
        trips.sort((a, b) => {
          const getTime = value => {
            if (value?.toDate) return value.toDate().getTime();
            return new Date(value || 0).getTime() || 0;
          };

          return getTime(b.createdAt) - getTime(a.createdAt);
        });

        setSavedTrips(trips);

      } catch (err) {
        console.error("Profile loading error:", err);
        setError(err.message || "Unable to load your profile.");
      } finally {
        setPageLoading(false);
      }
    };

    loadData();
  }, [user, loading, navigate]);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Save profile
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!profile.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (
      !profile.age ||
      Number(profile.age) < 1 ||
      Number(profile.age) > 120
    ) {
      setError("Please enter a valid age.");
      return;
    }

    if (!/^[0-9]{10}$/.test(profile.phoneNumber.trim())) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (!profile.currentLocation.trim()) {
      setError("Please enter your current location.");
      return;
    }

    try {
      setSaving(true);

      const profileData = {
        name: profile.name.trim(),
        age: Number(profile.age),
        phoneNumber: profile.phoneNumber.trim(),
        email: user.email || "",
        currentLocation: profile.currentLocation.trim(),
        updatedAt: new Date().toISOString()
      };

      await setDoc(
        doc(db, "users", user.uid),
        profileData,
        { merge: true }
      );

      setProfile(prev => ({
        ...prev,
        ...profileData
      }));

      setEditing(false);
      setSuccess("Your profile has been updated successfully!");

    } catch (err) {
      console.error("Firebase save error:", err);

      setError(
        `Unable to save profile: ${err.code || err.message}`
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = async () => {
    setError("");
    setSuccess("");

    try {
      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const data = snap.data();

        setProfile({
          name: data.name || "",
          age: data.age || "",
          phoneNumber: data.phoneNumber || "",
          email: data.email || user.email || "",
          currentLocation: data.currentLocation || ""
        });

        setEditing(false);
      } else {
        setEditing(true);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      setError("Unable to log out. Please try again.");
    }
  };

  // Format saved date
  const formatDate = (date) => {
    if (!date) return "Recently saved";

    const parsedDate = date.toDate
      ? date.toDate()
      : new Date(date);

    if (isNaN(parsedDate.getTime())) return "Saved trip";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen bg-[#080D1B] flex items-center justify-center">
        <div className="text-center">
          <Compass className="w-10 h-10 text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Preparing your travel dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const initial = profile.name
    ? profile.name.charAt(0).toUpperCase()
    : "T";

  return (
    <div className="min-h-screen bg-[#080D1B] text-white">

      {/* NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#0B1020]/95 backdrop-blur-xl border-b border-white/10">

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 min-h-16 sm:min-h-20 flex items-center justify-between gap-3 py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-full border-2 border-cyan-300 flex items-center justify-center">
              <Compass className="w-6 h-6 text-cyan-300" />
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-serif font-bold tracking-wide">
                Aurora Escapes
              </h1>

              <p className="text-[9px] tracking-[3px] text-cyan-300 uppercase">
                Travel smarter · Go further
              </p>
            </div>

          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">

            <Link to="/" className="hover:text-cyan-300 transition">
              Home
            </Link>

            <Link to="/#features" className="hover:text-cyan-300 transition">
              Features
            </Link>

            <Link to="/#how-it-works" className="hover:text-cyan-300 transition">
              How It Works
            </Link>

            <Link to="/explore" className="hover:text-cyan-300 transition">
              Explore Destinations
            </Link>

          </nav>

          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-2 text-cyan-300 text-sm">
              <UserRound size={17} />
              My Profile
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border border-red-400/40 text-red-300 hover:bg-red-500/10 px-4 py-2 rounded-full transition text-sm"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-8 sm:py-12">

        {/* PAGE INTRO */}
        <section className="mb-10">

          <div className="flex items-center gap-2 text-cyan-300 text-xs tracking-[3px] uppercase mb-4">
            <Compass size={16} />
            Your travel space
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-3 leading-tight">
                Welcome back,{" "}
                <span className="text-cyan-300">
                  {profile.name ? profile.name.split(" ")[0] : "Traveler"}
                </span>
              </h2>

              <p className="text-gray-400 text-base md:text-lg">
                Your journeys, memories and travel plans all in one place.
              </p>
            </div>

            <button
              onClick={() => navigate("/create-trip")}
              className="flex items-center justify-center gap-2 bg-cyan-300 hover:bg-cyan-200 text-[#080D1B] font-semibold px-6 py-3 rounded-full transition"
            >
              <Plane size={18} />
              Plan a New Trip
              <ArrowRight size={17} />
            </button>

          </div>

        </section>

        {/* NOTIFICATIONS */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-400/30 text-red-300 rounded-xl p-4 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 bg-cyan-400/10 border border-cyan-300/30 text-cyan-200 rounded-xl p-4 text-sm">
            {success}
          </div>
        )}

        {/* PROFILE AND DETAILS */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:p-7 mb-16">

          {/* LEFT PROFILE CARD */}
          <div className="lg:col-span-1">

            <div className="relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-[#17243B] to-[#10182B] p-7 h-full">

              <div className="absolute -right-16 -top-16 w-48 h-48 bg-cyan-400/10 rounded-full blur-3xl" />

              <div className="relative">

                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-300 to-blue-500 flex items-center justify-center text-[#08101F] text-4xl font-bold mb-6 shadow-lg shadow-cyan-500/20">
                  {initial}
                </div>

                <h3 className="text-2xl font-semibold mb-2">
                  {profile.name || "Traveler"}
                </h3>

                <p className="text-gray-400 text-sm break-all mb-6">
                  {user.email}
                </p>

                <div className="border-t border-white/10 pt-5 space-y-4">

                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <MapPin className="text-cyan-300" size={18} />
                    {profile.currentLocation || "Location not added"}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Bookmark className="text-cyan-300" size={18} />
                    {savedTrips.length} Saved Trips
                  </div>

                </div>

                <button
                  onClick={() => {
                    setError("");
                    setSuccess("");
                    setEditing(true);
                  }}
                  className="w-full mt-8 flex justify-center items-center gap-2 border border-cyan-300/40 hover:bg-cyan-300/10 text-cyan-300 py-3 rounded-xl transition"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>

              </div>
            </div>

          </div>

          {/* RIGHT PERSONAL INFORMATION */}
          <div className="lg:col-span-2">

            <div className="rounded-2xl border border-white/10 bg-[#111A2D] p-6 md:p-8 h-full">

              <div className="flex justify-between items-center mb-8">

                <div>
                  <h3 className="text-2xl font-semibold">
                    Personal Information
                  </h3>

                  <p className="text-gray-400 text-sm mt-2">
                    Your personal details and account information.
                  </p>
                </div>

                {!editing && (
                  <button
                    onClick={() => setEditing(true)}
                    className="p-3 rounded-xl bg-cyan-300/10 text-cyan-300 hover:bg-cyan-300/20 transition"
                    title="Edit profile"
                  >
                    <Pencil size={18} />
                  </button>
                )}

              </div>

              {editing ? (

                <form onSubmit={handleSaveProfile} className="space-y-6">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <InputField
                      label="Full Name"
                      name="name"
                      value={profile.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      icon={<UserRound size={17} />}
                    />

                    <InputField
                      label="Age"
                      name="age"
                      type="number"
                      value={profile.age}
                      onChange={handleChange}
                      placeholder="Enter your age"
                      icon={<Cake size={17} />}
                    />

                    <InputField
                      label="Phone Number"
                      name="phoneNumber"
                      type="tel"
                      value={profile.phoneNumber}
                      onChange={handleChange}
                      placeholder="10-digit phone number"
                      icon={<Phone size={17} />}
                    />

                    <InputField
                      label="Email Address"
                      value={profile.email || user.email || ""}
                      readOnly
                      icon={<Mail size={17} />}
                    />

                    <div className="md:col-span-2">
                      <InputField
                        label="Current Location"
                        name="currentLocation"
                        value={profile.currentLocation}
                        onChange={handleChange}
                        placeholder="Enter your city or location"
                        icon={<MapPin size={17} />}
                      />
                    </div>

                  </div>

                  <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap">

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full sm:w-auto justify-center flex items-center gap-2 bg-cyan-300 hover:bg-cyan-200 disabled:opacity-50 text-[#08101F] font-semibold px-7 py-3 rounded-full transition"
                    >
                      <Save size={17} />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      className="w-full sm:w-auto justify-center flex items-center gap-2 border border-white/20 hover:bg-white/5 px-7 py-3 rounded-full transition"
                    >
                      <X size={17} />
                      Cancel
                    </button>

                  </div>

                </form>

              ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <InfoField
                    label="Full Name"
                    value={profile.name}
                    icon={<UserRound size={19} />}
                  />

                  <InfoField
                    label="Age"
                    value={profile.age ? `${profile.age} years` : ""}
                    icon={<Cake size={19} />}
                  />

                  <InfoField
                    label="Phone Number"
                    value={profile.phoneNumber}
                    icon={<Phone size={19} />}
                  />

                  <InfoField
                    label="Email Address"
                    value={profile.email || user.email}
                    icon={<Mail size={19} />}
                  />

                  <InfoField
                    label="Current Location"
                    value={profile.currentLocation}
                    icon={<MapPin size={19} />}
                  />

                </div>

              )}

            </div>

          </div>

        </section>

        {/* SAVED TRIPS */}
        <section id="saved-trips">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">

            <div>
              <div className="flex items-center gap-2 text-cyan-300 text-xs tracking-[3px] uppercase mb-3">
                <Bookmark size={16} />
                Your travel collection
              </div>

              <h2 className="text-3xl md:text-4xl font-serif font-bold">
                My Saved Trips
              </h2>

              <p className="text-gray-400 mt-2">
                Your planned adventures, saved for whenever you're ready.
              </p>
            </div>

            <span className="text-sm text-cyan-300 border border-cyan-300/30 bg-cyan-300/5 px-4 py-2 rounded-full w-fit">
              {savedTrips.length} Trips Saved
            </span>

          </div>

          {savedTrips.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-cyan-300/30 bg-[#111A2D] p-6 sm:p-12 text-center">

              <div className="w-20 h-20 rounded-full bg-cyan-300/10 flex items-center justify-center mx-auto mb-6">
                <Plane size={34} className="text-cyan-300" />
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                Your next adventure starts here
              </h3>

              <p className="text-gray-400 max-w-md mx-auto mb-7">
                You haven't saved any trips yet. Create a personalized
                itinerary and save it here to access it anytime.
              </p>

              <button
                onClick={() => navigate("/create-trip")}
                className="inline-flex items-center gap-2 bg-cyan-300 hover:bg-cyan-200 text-[#08101F] px-7 py-3 rounded-full font-semibold transition"
              >
                Start Planning
                <ArrowRight size={18} />
              </button>

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {savedTrips.map((trip) => (

                <div
                  key={trip.id}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-[#111A2D] hover:border-cyan-300/50 hover:-translate-y-1 transition duration-300"
                >

                  {/* Trip visual */}
                  <div className="h-36 relative bg-gradient-to-br from-[#173B54] via-[#172B43] to-[#10182B] flex items-center justify-center overflow-hidden">

                    <Compass
                      size={85}
                      strokeWidth={0.8}
                      className="text-cyan-300/30 group-hover:scale-110 transition duration-500"
                    />

                    <div className="absolute top-4 left-4 bg-[#080D1B]/70 backdrop-blur px-3 py-1 rounded-full text-xs text-cyan-200">
                      <Bookmark size={12} className="inline mr-1" />
                      Saved Trip
                    </div>

                  </div>

                  <div className="p-4 sm:p-6">

                    <h3 className="text-xl font-semibold text-white mb-4">
                      {trip.destination || trip.location || "My Travel Plan"}
                    </h3>

                    <div className="space-y-3 text-sm text-gray-400">

                      <div className="flex items-center gap-3">
                        <CalendarDays size={17} className="text-cyan-300" />
                        <span>
                          {trip.duration || trip.days || "Duration not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Wallet size={17} className="text-cyan-300" />
                        <span>
                          {trip.budget || "Budget not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock3 size={17} className="text-cyan-300" />
                        <span>
                          Saved on {formatDate(trip.createdAt)}
                        </span>
                      </div>

                    </div>

                    <button
                      onClick={() => navigate("/itinerary", {
                        state: {
                          itinerary: trip.itinerary,
                          trip: trip
                        }
                      })}
                      className="w-full mt-6 flex justify-center items-center gap-2 bg-cyan-300/10 hover:bg-cyan-300 text-cyan-300 hover:text-[#08101F] border border-cyan-300/30 py-3 rounded-xl font-semibold transition"
                    >
                      View Itinerary
                      <ArrowRight size={17} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

        {/* FOOTER */}
        <footer className="mt-20 pt-8 border-t border-white/10 text-center">

          <Link to="/" className="inline-flex items-center gap-2 text-cyan-300 font-serif text-xl font-bold">
            <Compass size={22} />
            Aurora Escapes
          </Link>

          <p className="text-gray-500 text-sm mt-3">
            Travel smarter. Go further. Create unforgettable memories.
          </p>

          <p className="text-gray-600 text-xs mt-5">
            © {new Date().getFullYear()} Aurora Escapes. All rights reserved.
          </p>

        </footer>

      </main>

    </div>
  );
}

// Reusable input component
function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon,
  readOnly = false
}) {
  return (
    <div>
      <label className="block text-sm text-gray-300 font-medium mb-2">
        {label}
      </label>

      <div className="relative">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300">
          {icon}
        </span>

        <input
          type={type}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder}
          readOnly={readOnly}
          required={!readOnly}
          min={type === "number" ? "1" : undefined}
          max={type === "number" ? "120" : undefined}
          className={`w-full pl-12 pr-4 py-3.5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/10 transition ${
            readOnly
              ? "bg-[#0B1222] opacity-70 cursor-not-allowed"
              : "bg-[#0B1222]"
          }`}
        />

      </div>
    </div>
  );
}

// Reusable information component
function InfoField({ label, value, icon }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0B1222] border border-white/5">

      <div className="p-3 rounded-lg bg-cyan-300/10 text-cyan-300">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500 mb-1">
          {label}
        </p>

        <p className="text-white font-medium break-words">
          {value || "Not provided"}
        </p>
      </div>

    </div>
  );
}
