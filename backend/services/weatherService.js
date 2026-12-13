async function getWeather(destination, startDate, endDate) {
  try {
    // -----------------------------------------
    // 1. Find destination coordinates
    // -----------------------------------------
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        destination
      )}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) {
      throw new Error("Failed to find destination");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`Could not find location: ${destination}`);
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // -----------------------------------------
    // 2. Calculate how many days from today
    // -----------------------------------------
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tripStart = new Date(startDate);
    tripStart.setHours(0, 0, 0, 0);

    const daysUntilTrip = Math.ceil(
      (tripStart - today) / (1000 * 60 * 60 * 24)
    );

    console.log("Days until trip:", daysUntilTrip);

    // -----------------------------------------
    // 3. Short-term forecast: 0–16 days
    // -----------------------------------------
    const tripEnd = new Date(endDate);
tripEnd.setHours(0, 0, 0, 0);

const daysUntilEnd = Math.ceil(
  (tripEnd - today) / (1000 * 60 * 60 * 24)
);

console.log("Days until trip starts:", daysUntilTrip);
console.log("Days until trip ends:", daysUntilEnd);

if (
  daysUntilTrip >= 0 &&
  daysUntilTrip <= 16 &&
  daysUntilEnd >= 0 &&
  daysUntilEnd <= 16
) {
      console.log("Using detailed weather forecast");

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
          `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum` +
          `&timezone=auto&start_date=${startDate}&end_date=${endDate}`
      );

      if (!weatherResponse.ok) {
        const errorText = await weatherResponse.text();
        console.error("Open-Meteo error:", errorText);

        throw new Error("Detailed weather forecast unavailable");
      }

      const weatherData = await weatherResponse.json();

      return {
        success: true,
        type: "detailed",
        message: "Detailed weather forecast available",
        location: name,
        country,
        latitude,
        longitude,
        daily: weatherData.daily,
      };
    }

    // -----------------------------------------
    // 4. Long-range / seasonal forecast
    //    Supports trips months in advance
    // -----------------------------------------
    console.log("Using long-range seasonal forecast");

    const seasonalResponse = await fetch(
  `https://seasonal-api.open-meteo.com/v1/seasonal?latitude=${latitude}&longitude=${longitude}` +
    `&daily=temperature_2m_mean,temperature_2m_max,temperature_2m_min,precipitation_sum` +
    `&timezone=auto&start_date=${startDate}&end_date=${endDate}`
    );

    if (!seasonalResponse.ok) {
      const errorText = await seasonalResponse.text();
      console.error("Seasonal Open-Meteo error:", errorText);

      throw new Error("Long-range weather forecast unavailable");
    }

    const seasonalData = await seasonalResponse.json();

    return {
      success: true,
      type: "seasonal",
      message:
        "Long-range weather outlook. Detailed forecast will become available closer to the trip.",
      location: name,
      country,
      latitude,
      longitude,
      daily: seasonalData.daily,
    };
  } catch (error) {
    console.error("Weather service error:", error.message);

    return {
      success: false,
      type: "unavailable",
      message: error.message,
    };
  }
}

module.exports = {
  getWeather,
};