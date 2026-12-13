# 🌌 Aurora Escapes
### Your Gateway to Unforgettable Journeys

**Aurora Escapes** is an AI-powered smart tourism platform designed to make travel planning intelligent, personalized, and effortless. It uses Google Gemini AI to generate customized travel itineraries based on users' destinations, budgets, interests, travel preferences, and trip duration.

Unlike traditional travel planners, Aurora Escapes incorporates weather information, intelligent itinerary adaptation, and smart budget tracking to help travelers make informed decisions throughout their journey.

**Plan once. Adapt automatically. Travel confidently.**

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Objectives](#-objectives)
- [Key Features](#-key-features)
- [How It Works](#-how-it-works)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [API Endpoints](#-api-endpoints)
- [Future Enhancements](#-future-enhancements)
- [Project Status](#-project-status)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌍 Project Overview

Planning a trip involves researching destinations, selecting attractions, managing expenses, checking weather conditions, and organizing activities efficiently.

Aurora Escapes simplifies this process through an integrated AI-powered travel planning experience.

Users provide their travel details, and the platform generates a personalized, day-wise itinerary with suggested activities, timings, locations, durations, and estimated costs.

The platform also integrates weather forecasting to help travelers understand expected conditions and dynamically adapt their itineraries when circumstances change.

---

## ❗ Problem Statement

Traditional travel planning often requires users to switch between multiple applications and websites to:

- Research tourist destinations and attractions.
- Create day-wise travel schedules.
- Compare travel expenses against a budget.
- Check weather forecasts.
- Reorganize activities when unexpected conditions arise.

These disconnected processes make travel planning time-consuming and inconvenient.

**Aurora Escapes addresses these challenges by bringing intelligent itinerary generation, weather-aware planning, dynamic adaptation, and budget management into a unified platform.**

---

## 🎯 Objectives

- Automate personalized travel itinerary generation using AI.
- Provide organized day-wise travel schedules.
- Recommend activities based on individual interests and preferences.
- Integrate weather information into travel planning.
- Dynamically adapt itineraries to changing weather conditions.
- Help users monitor estimated travel expenses.
- Improve travel convenience through an integrated planning experience.

---

## ✨ Key Features

### 1. 🧠 AI-Powered Trip Planning

Powered by Google Gemini AI, the platform generates customized travel itineraries based on:

- Travel destination.
- Start and end dates.
- Number of travelers.
- Total trip budget.
- Preferred interests and activities.
- Travel style.
- Preferred travel pace.

The AI generates structured itinerary data in JSON format for dynamic display in the application.

### 2. 📅 Personalized Day-Wise Itinerary

Automatically organizes the trip into individual days.

Each day's itinerary includes:

- Day number and date.
- Daily travel title.
- Weather information.
- Activity names.
- Suggested activity timings.
- Activity locations.
- Estimated activity durations.
- Estimated activity costs.

The itinerary is designed to make trip schedules easier to understand and follow.

### 3. 🌦️ Weather-Aware Travel Planning

Integrates weather information through the Open-Meteo API.

Features include:

- Destination-based weather information.
- Weather forecasts for planned travel dates.
- Temperature and precipitation information.
- Support for standard forecasts and longer-range seasonal outlooks.

This helps travelers understand expected weather conditions before and during their trips.

### 4. 🔄 Dynamic Itinerary Adaptation

One of the major features of Aurora Escapes is its AI-based itinerary adaptation.

When weather conditions change, users can select **Adapt My Trip** to generate an updated itinerary.

The adaptation system:

- Evaluates weather conditions.
- Identifies activities that may be affected.
- Suggests suitable alternatives for unfavorable weather.
- Reorganizes activity timings and sequences.
- Attempts to preserve the user's interests and travel preferences.
- Considers the planned budget while adapting activities.

The updated itinerary is displayed so users can review the changes.

### 5. 💰 Smart Budget Management

Helps travelers monitor estimated activity expenses.

The Smart Budget feature provides:

- Total estimated activity cost.
- User-defined trip budget.
- Budget utilization percentage.
- Remaining budget.
- Over-budget alerts.

A visual progress indicator helps users understand how much of their planned budget is being utilized.

### 6. 🎨 Modern and Responsive User Interface

The application provides a clean and user-friendly interface with:

- Modern landing page.
- Intuitive trip creation form.
- Structured itinerary presentation.
- Professional icons.
- Interactive travel planning elements.
- Responsive styling using Tailwind CSS.

---

## ⚙️ How It Works

1. **Enter Trip Details:** The user provides the destination, dates, travelers, budget, interests, travel style, and preferred pace.

2. **AI Itinerary Generation:** The frontend sends trip details to the Node.js backend, which communicates with Google Gemini AI.

3. **Generate Travel Plan:** Gemini generates a structured, personalized, day-wise itinerary.

4. **Retrieve Weather Information:** The backend retrieves weather information for the selected destination and travel dates.

5. **Display Itinerary:** The generated itinerary, weather outlook, and estimated expenses are displayed through the itinerary dashboard.

6. **Adapt the Trip:** When weather conditions require changes, users can request an updated itinerary through the AI adaptation feature.

7. **Track Budget:** The Smart Budget dashboard calculates estimated expenses and remaining budget.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| HTTP Requests | Axios |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| AI SDK | Google GenAI |
| Weather API | Open-Meteo |
| External Places API | Google Places API (New) – integration in progress |
| Development Tools | VS Code, npm, Git, GitHub |

---

## 🏗️ System Architecture

Aurora Escapes follows a client-server architecture.

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               v
        EXPRESS BACKEND
               |
       +-------+-------+
       |       |       |
       v       v       v
    GEMINI   WEATHER  PLACES
      AI      API      API
       |       |       |
       +-------+-------+
               |
               v
      PROCESSED DATA
               |
               v
       ITINERARY DASHBOARD
               |
       +-------+-------+
       |               |
       v               v
   SMART BUDGET   ADAPT MY TRIP
```

---

## 📂 Project Structure

```text
Aurora-Escapes/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── CreateTrip.jsx
│   │   │   ├── TripPreview.jsx
│   │   │   └── Itinerary.jsx
│   │   │
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── services/
│   │   ├── aiService.js
│   │   ├── weatherService.js
│   │   └── placesService.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation and Setup

Follow these steps to run Aurora Escapes locally.

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/aurora-escapes.git
```

Navigate to the project directory:

```bash
cd aurora-escapes
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
npm install react-router-dom lucide-react axios
```

Start the development server:

```bash
npm run dev
```

The frontend will generally be available at:

```text
http://localhost:5173
```

### 3. Set Up the Backend

Open another terminal:

```bash
cd backend
npm install
```

If the development script is configured with nodemon:

```bash
npm run dev
```

Otherwise, start the server using:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

---

## 🔑 Environment Configuration

Create a `.env` file inside the backend directory.

Add the following environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
PORT=5000
```

Replace the placeholder values with your own API keys.

**Important Security Notes:**

- Never upload your `.env` file to GitHub.
- Never expose API keys in frontend code.
- Keep API credentials on the backend.
- Use `.gitignore` to exclude environment files and dependencies.

---

## 🔌 API Endpoints

The backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend server status |
| GET | `/api/test` | Test frontend-backend connectivity |
| POST | `/api/trips` | Generate an AI-powered trip itinerary |
| POST | `/api/trips/adapt` | Adapt an existing itinerary |
| GET | `/api/places` | Search for places using Google Places API (integration in progress) |

### Example: Generate Trip

**Endpoint:**

```text
POST /api/trips
```

Accepts trip details such as destination, dates, budget, travelers, interests, travel style, and pace.

Returns a structured AI-generated itinerary.

### Example: Adapt Trip

**Endpoint:**

```text
POST /api/trips/adapt
```

Accepts the existing itinerary and weather information to generate an updated travel plan.

---

## 🔮 Future Enhancements

The following features are planned for upcoming development:

- **Google Places Integration:** Complete integration for discovering nearby attractions, restaurants, and tourist destinations.
- **Google Maps Integration:** Display attractions and travel locations on interactive maps.
- **Route Optimization:** Calculate efficient routes and travel durations between activities.
- **Accommodation Recommendations:** Suggest hotels and stays based on destination and budget.
- **Transportation Suggestions:** Provide suitable transportation options.
- **User Authentication:** Implement secure registration and login.
- **Save Trips / My Trips:** Allow users to save, access, and manage previously generated itineraries.
- **Dynamic Travel Updates:** Extend itinerary adaptation to support traffic, attraction closures, and other real-world changes.
- **Booking Integration:** Explore accommodation and transportation booking capabilities.
- **Deployment:** Make the application accessible through a publicly hosted platform.

---

## 📊 Project Status

| Feature | Status |
|---|---|
| Landing Page | Completed |
| Trip Creation Form | Completed |
| Gemini AI Integration | Completed |
| AI Itinerary Generation | Completed |
| Weather API Integration | Completed |
| Weather-Based Adaptation | Completed |
| Smart Budget Management | Completed |
| Google Places Integration | In Progress |
| Maps and Route Optimization | Planned |
| User Authentication | Planned |
| Save Trips / My Trips | Planned |
| Deployment | Planned |

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## 📄 License

This project is currently developed for educational and project demonstration purposes. A formal open-source license can be added when the repository's distribution terms are decided.

---

## 👩‍💻 Developed By

**Aurora Escapes – AI-Powered Smart Tourism Platform**

Built with the vision of making travel planning smarter, simpler, and more personalized.

**Plan once. Adapt automatically. Travel confidently.**
