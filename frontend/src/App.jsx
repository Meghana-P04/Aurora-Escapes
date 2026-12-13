import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CreateTrip from "./pages/CreateTrip";
import TripPreview from "./pages/TripPreview";
import Itinerary from "./pages/Itinerary";
import ExploreDestinations from "./pages/ExploreDestinations";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/trip-preview" element={<TripPreview />} />
        <Route path="/itinerary" element={<Itinerary />} />
        <Route path="/explore" element={<ExploreDestinations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;