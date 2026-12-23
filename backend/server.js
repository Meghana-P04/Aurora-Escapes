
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
app.use(express.json({ limit: "10mb" }));

// =====================================================
// RETRY HELPER FOR GEMINI API
// =====================================================

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function executeWithRetry(apiFunction, maxRetries = 3) {

  for (let attempt = 0; attempt <= maxRetries; attempt++) {

    try {

      return await apiFunction();

    } catch (error) {

      console.error("Gemini API Error:", error.message);

      const status = Number(
        error.status ||
        error.statusCode ||
        error.code ||
        error.error?.code
      );

      const message = error.message || "";

      const retryable =
        [429, 500, 502, 503, 504].includes(status) ||
        /UNAVAILABLE|high demand|overloaded|temporarily unavailable/i.test(message);

      // Do not retry permanent errors
      if (!retryable || attempt === maxRetries) {
        throw error;
      }

      const waitTime = 1000 * Math.pow(2, attempt);

      console.log(
        `Gemini temporarily unavailable. Retry ${attempt + 1}/${maxRetries} in ${waitTime / 1000} seconds...`
      );

      await delay(waitTime);
    }
  }
}


// =====================================================
// HELPER: DETERMINE ERROR STATUS
// =====================================================

function getErrorStatus(error) {

  const status = Number(
    error.status ||
    error.statusCode ||
    error.code ||
    error.error?.code
  );

  if ([429, 500, 502, 503, 504].includes(status)) {
    return status;
  }

  if (/UNAVAILABLE|high demand|overloaded/i.test(error.message || "")) {
    return 503;
  }

  return 500;
}


// =====================================================
// TEST ROUTES
// =====================================================

app.get("/", (req, res) => {

  res.json({
    success: true,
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
    console.log("NEW TRIP REQUEST RECEIVED");
    console.log("=================================");

    console.log(trip);

    // Generate itinerary with automatic retry
    const itinerary = await executeWithRetry(
      () => generateItinerary(trip)
    );

    console.log("AI itinerary generated successfully");

    // Get weather information
    let weather;

    try {

      weather = await getWeather(
        trip.destination,
        trip.startDate,
        trip.endDate
      );

      if (weather.success) {
        console.log("Weather response received");
      } else {
        console.log("Weather unavailable:", weather.message);
      }

    } catch (weatherError) {

      console.error("Weather Error:", weatherError.message);

      // Continue even if weather API fails
      weather = {
        success: false,
        message: "Weather information is temporarily unavailable",
      };

    }

    // Send successful response
    return res.status(200).json({

      success: true,

      message: "AI itinerary generated successfully",

      trip: trip,

      itinerary: itinerary,

      weather: weather,

    });

  } catch (error) {

    console.error("=================================");
    console.error("ITINERARY GENERATION FAILED");
    console.error(error);
    console.error("=================================");

    const statusCode = getErrorStatus(error);

    let message = "Failed to generate itinerary.";

    if (statusCode === 503) {
      message = "Our AI travel planner is temporarily busy. Please try again in a few moments.";
    } else if (statusCode === 429) {
      message = "Too many AI requests. Please wait before trying again.";
    } else if (statusCode === 500) {
      message = "Something went wrong while generating your itinerary.";
    }

    return res.status(statusCode).json({

      success: false,

      message: message,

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

    console.log("Trip:", trip);
    console.log("Weather:", weather);

    // Adapt itinerary with automatic retry
    const adaptedItinerary = await executeWithRetry(
      () => adaptItinerary(
        trip,
        itinerary,
        weather
      )
    );

    console.log("=================================");
    console.log("ADAPTED ITINERARY RECEIVED");
    console.log("=================================");

    console.log(adaptedItinerary);

    return res.status(200).json({

      success: true,

      message: "Itinerary adapted successfully",

      itinerary: adaptedItinerary,

    });

  } catch (error) {

    console.error("Adaptation Error:", error);

    const statusCode = getErrorStatus(error);

    let message = "Failed to adapt itinerary.";

    if (statusCode === 503) {
      message = "Our AI travel planner is temporarily busy. Please try again shortly.";
    } else if (statusCode === 429) {
      message = "Too many AI requests. Please wait before trying again.";
    }

    return res.status(statusCode).json({

      success: false,

      message: message,

      error: error.message,

    });

  }

});


// =====================================================
// SEARCH PLACES
// =====================================================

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

    return res.json(result);

  } catch (error) {

    console.error(
      "Places route error:",
      error.message
    );

    return res.status(500).json({

      success: false,

      message: "Failed to search places",

      error: error.message,

    });

  }

});


// =====================================================
// START SERVER
// =====================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log("=================================");
  console.log("AURORA ESCAPES BACKEND");
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("Gemini retry mechanism enabled");
  console.log("=================================");

});
