const express = require("express");
const cors = require("cors");
require("dotenv").config();

const {
  generateItinerary,
  adaptItinerary,
} = require("./services/aiService");

const { getWeather } = require("./services/weatherService");
const { searchPlaces } = require("./services/placesService");

const app = express();

app.use(cors());
app.use(express.json());


// =====================================================
// TEST ROUTES
// =====================================================

app.get("/", (req, res) => {
  res.json({
    message: "Aurora Escapes backend is running",
  });
});


app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Frontend can connect to backend",
  });
});


// =====================================================
// GENERATE NEW TRIP
// =====================================================

app.post("/api/trips", async (req, res) => {
  try {
    const trip = req.body;

    console.log("=================================");
    console.log("Trip received:");
    console.log(trip);
    console.log("=================================");


    // Generate itinerary using Gemini
    const itinerary = await generateItinerary(trip);

    console.log("AI itinerary generated");


    // Get weather information
    const weather = await getWeather(
      trip.destination,
      trip.startDate,
      trip.endDate
    );


    if (weather.success) {
      console.log("Weather response received");
    } else {
      console.log("Weather unavailable:", weather.message);
    }


    res.json({
      success: true,
      message: "AI itinerary generated successfully",
      trip: trip,
      itinerary: itinerary,
      weather: weather,
    });

  } catch (error) {

    console.error("AI Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate itinerary",
      error: error.message,
    });
  }
});


// =====================================================
// ADAPT EXISTING ITINERARY
// =====================================================

app.post("/api/trips/adapt", async (req, res) => {

  try {

    const {
      trip,
      itinerary,
      weather,
    } = req.body;


    console.log("=================================");
    console.log("ADAPT TRIP REQUEST");
    console.log("=================================");

    console.log("Trip:");
    console.log(trip);

    console.log("Current itinerary:");
    console.log(itinerary);

    console.log("Weather:");
    console.log(weather);

    console.log("=================================");


    // Ask Gemini to create a NEW adapted itinerary
    const adaptedItinerary = await adaptItinerary(
      trip,
      itinerary,
      weather
    );


    console.log("=================================");
    console.log("ADAPTED ITINERARY RECEIVED");
    console.log("=================================");

    console.log(adaptedItinerary);

    console.log("=================================");


    res.json({
      success: true,
      message: "Itinerary adapted successfully",
      itinerary: adaptedItinerary,
    });


  } catch (error) {

    console.error("Adaptation Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to adapt itinerary",
      error: error.message,
    });
  }
});


// =====================================================
// START SERVER
// =====================================================

const PORT = process.env.PORT || 5000;
app.get("/api/places", async (req, res) => {
  try {
    const { query, destination } = req.query;

    if (!query || !destination) {
      return res.status(400).json({
        success: false,
        message: "Query and destination are required",
      });
    }

    console.log(
      `Searching places: ${query} in ${destination}`
    );

    const result = await searchPlaces(
      query,
      destination
    );

    res.json(result);

  } catch (error) {

    console.error(
      "Places route error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to search places",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );

});