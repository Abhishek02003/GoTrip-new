import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Complaint } from "./models/complaints.js";
import { SignupData } from "./models/signupdata.js";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const app = express();

app.use(express.json());
app.use(cookieParser());

// --- MongoDB Connection with Caching (for serverless) ---
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.log("❌ MongoDB Error:", err);
    throw err;
  }
}

// Middleware to ensure DB is connected before handling requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ error: "Database connection failed" });
  }
});

// --- Cookie options ---
const isProduction = process.env.NODE_ENV === "production";
const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  ...(isProduction && { maxAge: 3600000 }),
};

// --- Auth Routes ---

app.post("/api/signup", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const checkmail = await SignupData.findOne({ email });
    if (checkmail) {
      return res.status(400).json({ message: "Email already exists!" });
    }
    const newuser = new SignupData({ fullname, email, password: hash });
    await newuser.save();
    let token = jwt.sign({ id: newuser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("token", token, cookieOptions);

    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await SignupData.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) {
      return res.status(400).json({ message: "Invalid password" });
    }

    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("token", token, cookieOptions);

    res.json({
      message: "login successful",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  res.json({ message: "Logged out successfully" });
});

// --- Complaint Route ---

app.post("/api/complaint", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newComplaint = new Complaint({ name, email, subject, message });
    await newComplaint.save();

    res.status(201).json({ message: "Complaint submitted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- AI Itinerary Route ---

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/generate-itinerary", async (req, res) => {
  try {
    const { destination, duration, people, budget } = req.body;

    if (!destination || !duration || !people || !budget) {
      return res.status(400).json({ error: "All fields are required" });
    }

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

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiText = response.text();

    if (!aiText) {
      return res
        .status(500)
        .json({ error: "AI failed to generate itinerary" });
    }

    const cleanedText = aiText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
    const parsed = JSON.parse(cleanedText);

    res.json(parsed);
  } catch (error) {
    console.error("AI Error:", error.message);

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

// --- Health check ---
app.get("/api", (req, res) => {
  res.json({ status: "GoTrip API is running ✅" });
});

// --- Local development server ---
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
}

// --- Vercel serverless export ---
export default app;
