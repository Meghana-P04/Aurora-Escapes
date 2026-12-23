
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import CreateTrip from "./pages/CreateTrip";
import TripPreview from "./pages/TripPreview";
import Itinerary from "./pages/Itinerary";
import ExploreDestinations from "./pages/ExploreDestinations";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Existing Pages */}
          <Route path="/" element={<Home />} />

          <Route
            path="/create-trip"
            element={<CreateTrip />}
          />

          <Route
            path="/trip-preview"
            element={<TripPreview />}
          />

          <Route
            path="/itinerary"
            element={<Itinerary />}
          />

          <Route
            path="/explore"
            element={<ExploreDestinations />}
          />

          {/* Authentication Pages */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />
          <Route
            path="/profile"
            element={<Profile />}
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
