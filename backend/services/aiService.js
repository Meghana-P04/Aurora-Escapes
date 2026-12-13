const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// =====================================================
// GENERATE INITIAL ITINERARY
// =====================================================

async function generateItinerary(trip) {
  const prompt = `
You are an AI travel planner for Aurora Escapes.

Create a practical day-by-day travel itinerary.

Trip details:
${JSON.stringify(trip, null, 2)}

Return ONLY valid JSON.
Do not use markdown.
Do not use code blocks.

Return this exact structure:

{
  "tripSummary": {
    "destination": "string",
    "days": 0,
    "estimatedCost": 0
  },
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "title": "string",
      "weather": "string",
      "activities": [
        {
          "time": "HH:MM",
          "title": "string",
          "location": "string",
          "duration": "string",
          "estimatedCost": 0
        }
      ]
    }
  ]
}

Rules:
- Create one day for each travel day.
- Respect the user's budget.
- Consider interests, travel style and pace.
- Keep activities realistic.
- Group nearby locations together.
- Estimated costs must be in Indian Rupees.
- Avoid unrealistic travel times.
- Make the itinerary practical and enjoyable.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return response.text;
}


// =====================================================
// ADAPT EXISTING ITINERARY
// =====================================================

async function adaptItinerary(trip, itinerary, weather) {

  const prompt = `
You are the intelligent itinerary adaptation system for Aurora Escapes.

Your job is to take the EXISTING itinerary and create a NEW, IMPROVED itinerary based on the current weather information.

This is NOT a request to simply return the original itinerary.

You MUST make visible changes to the itinerary.

--------------------------------------------------
TRIP
--------------------------------------------------

${JSON.stringify(trip, null, 2)}

--------------------------------------------------
CURRENT ITINERARY
--------------------------------------------------

${JSON.stringify(itinerary, null, 2)}

--------------------------------------------------
WEATHER INFORMATION
--------------------------------------------------

${JSON.stringify(weather, null, 2)}

--------------------------------------------------
ADAPTATION RULES
--------------------------------------------------

1. Keep the same destination.

2. Keep the same number of travel days.

3. Keep the same dates.

4. Keep the user's interests, travel style, pace and budget.

5. Analyze the weather for EACH day.

6. If a day has:
   - heavy rain
   - thunderstorms
   - high precipitation
   - extreme temperature
   - unsafe outdoor conditions

   then replace affected outdoor activities with suitable indoor
   or weather-safe alternatives.

7. If weather is good, optimize the itinerary by:
   - changing the order of activities,
   - improving the timing,
   - grouping nearby places,
   - replacing at least one activity when a better option exists.

8. DO NOT simply copy the original activities.

9. The adapted itinerary must be visibly different from the original.

10. Change AT LEAST TWO activities across the entire trip whenever
    the itinerary contains enough activities to do so.

11. If bad weather affects a particular day, prioritize indoor
    attractions such as:
    - museums
    - galleries
    - shopping areas
    - cultural centers
    - cafes
    - restaurants
    - indoor entertainment
    - aquariums
    - covered markets
    - historical indoor attractions

12. Do not recommend dangerous outdoor activities during bad weather.

13. Keep activity times realistic.

14. Keep locations relevant to the destination.

15. Keep estimated costs reasonable and in Indian Rupees.

16. Preserve the same JSON structure.

--------------------------------------------------
IMPORTANT
--------------------------------------------------

The user clicked "Adapt My Trip" because they want the plan to change.

Therefore:

DO NOT return the original itinerary unchanged.

Even if weather conditions are mostly good, make useful optimization changes such as:
- changing activity order,
- changing activity times,
- replacing at least two activities with better alternatives,
- improving location grouping.

The result must be a NEW adapted itinerary.

--------------------------------------------------
RETURN FORMAT
--------------------------------------------------

Return ONLY valid JSON.

Do not use markdown.
Do not use code blocks.

Use this exact structure:

{
  "changed": true,
  "reason": "Explain briefly what was changed and why.",
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "title": "string",
      "weather": "string",
      "activities": [
        {
          "time": "HH:MM",
          "title": "string",
          "location": "string",
          "duration": "string",
          "estimatedCost": 0
        }
      ]
    }
  ]
}

Remember:

The returned itinerary MUST be different from the existing itinerary.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return response.text;
}


// =====================================================
// EXPORT FUNCTIONS
// =====================================================

module.exports = {
  generateItinerary,
  adaptItinerary,
};