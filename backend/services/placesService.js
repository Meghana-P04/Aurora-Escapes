const GOOGLE_PLACES_URL =
  "https://places.googleapis.com/v1/places:searchText";

async function searchPlaces(query, destination) {
  try {
    const response = await fetch(GOOGLE_PLACES_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": process.env.GOOGLE_MAPS_API_KEY,

        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.location,places.types,places.rating,places.userRatingCount",
      },

      body: JSON.stringify({
        textQuery: `${query} in ${destination}`,
        pageSize: 10,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Google Places API error:", errorText);

      throw new Error("Failed to search places");
    }

    const data = await response.json();

    const places = (data.places || []).map((place) => ({
      id: place.id,

      name:
        place.displayName?.text ||
        "Unknown place",

      address:
        place.formattedAddress ||
        "Address unavailable",

      latitude:
        place.location?.latitude ?? null,

      longitude:
        place.location?.longitude ?? null,

      types:
        place.types || [],

      rating:
        place.rating ?? null,

      ratingCount:
        place.userRatingCount ?? null,
    }));

    return {
      success: true,
      places,
    };

  } catch (error) {

    console.error(
      "Places service error:",
      error.message
    );

    return {
      success: false,
      places: [],
      message: error.message,
    };
  }
}

module.exports = {
  searchPlaces,
};