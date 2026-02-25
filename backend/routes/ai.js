import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";


dotenv.config();

const router = express.Router();

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/generate-itinerary", async (req, res) => {
  try {
    const { destination, duration, people, budget } = req.body;

    // Validation
    if (!destination || !duration || !people || !budget) {
      return res.status(400).json({ error: "All fields are required" });
    }
    // Prompt
    const prompt = `
You are an expert travel planner AI. Generate a detailed and realistic travel itinerary.

TRIP DETAILS:
- Destination: ${destination}
- Duration: ${duration} days
- Number of People: ${people}
- Budget Category: ${budget}

BUDGET GUIDELINES:
If budget is "low":
- Accommodation: Budget hotels or hostels (₹500–₹1000 per night)
- Transport: Public transport, buses, metro (₹100–₹500 per day)
- Food: Local eateries, street food (₹300–₹500 per day per person)
- Activities: Low-cost attractions (₹100–₹500 per activity)

If budget is "moderate":
- Accommodation: 3–4 star hotels (₹2000–₹5000 per night)
- Transport: Mix of public transport and taxis (₹1000–₹3000 per day)
- Food: Casual and mid-range restaurants (₹1000–₹3000 per day per person)
- Activities: Standard tours and entry tickets (₹1000–₹3000 per activity)

If budget is "luxury":
- Accommodation: 5-star hotels or resorts (₹20000–₹50000 per night)
- Transport: Private transfers or rental car (₹5000–₹15000 per day)
- Food: Fine dining and premium restaurants (₹8000–₹20000 per day per person)
- Activities: Private tours and premium experiences (₹10000–₹40000 per activity)

INSTRUCTIONS:
1. Create a realistic, day-by-day itinerary for ${duration} days.
2. Include 3 real hotel recommendations with actual names in ${destination}.
3. Adjust pricing according to ${budget} category.
4. Multiply food and activity costs properly for ${people} people.
5. Provide a realistic total budget breakdown in INR (₹).
6. Include Google Maps search links for each hotel.
7. Include transport suggestions for reaching the destination and local travel.
8. All costs must be in INR (₹).
9. Ensure totalEstimatedBudget reflects the full trip cost for ${people} people.

Respond ONLY with valid JSON in EXACTLY this format (no markdown, no code blocks, no extra text):

{
  "destination": "${destination}",
  "duration": ${duration},
  "budgetCategory": "${budget}",
  "totalEstimatedBudget": "₹X,XXX - ₹X,XXX",
  "budgetBreakdown": {
    "stay": "₹X,XXX",
    "transport": "₹X,XXX",
    "food": "₹X,XXX",
    "activities": "₹X,XXX"
  },
  "transportSuggestions": {
    "reachingDestination": "How to reach (flight/train/bus details with approximate costs)",
    "localTransport": "Local transport options and tips"
  },
  "hotels": [
    {
      "name": "Real Hotel Name",
      "priceRange": "₹XX - ₹XX per night",
      "rating": 4.5,
      "mapsLink": "https://www.google.com/maps/search/Hotel+Name+${destination}",
      "description": "Brief description of the hotel"
    }
  ],
  "itinerary": [
    {
      "day": 1,
      "title": "Descriptive Day Title",
      "activities": [
        {
          "time": "Morning",
          "activity": "Activity description",
          "estimatedCost": "₹XX"
        }
      ],
      "meals": {
        "breakfast": "Restaurant/place name — ₹XX",
        "lunch": "Restaurant/place name — ₹XX",
        "dinner": "Restaurant/place name — ₹XX"
      },
      "estimatedDayCost": "₹XXX"
    }
  ],
  "tips": [
    "Useful tip 1",
    "Useful tip 2",
    "Useful tip 3"
  ]
}
`;

    // ✅ Use Gemini Pro (stable)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiText = response.text();

    if (!aiText) {
      return res
        .status(500)
        .json({ error: "AI failed to generate itinerary" });
    }

    // Strip markdown code fences if Gemini wraps the JSON
    const cleanedText = aiText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
    const parsed = JSON.parse(cleanedText);

    res.json(parsed);
  } catch (error) {
    console.error("AI Error:", error.message);

    // Handle rate limit cleanly
    if (error.message?.includes("429")) {
      return res.status(429).json({
        error: "AI rate limit reached. Please try again in a few seconds.",
      });
    }

    res.status(500).json({
      error: "Something went wrong while generating itinerary",
    });
  }
});

export default router;





