# 🌌 Aurora Escapes
### Your Gateway to Unforgettable Journeys

<p align="center">
  <a href="https://aurora-escapes-fawn.vercel.app/">
    <strong>🌐 Visit Aurora Escapes – Live Website</strong>
  </a>
</p>

**Aurora Escapes** is an AI-powered smart tourism platform designed to make travel planning intelligent, personalized, and effortless. It leverages **Google Gemini AI** to generate customized travel itineraries based on users' destinations, budgets, interests, travel preferences, and trip duration.

Unlike traditional travel planners, Aurora Escapes combines AI-powered itinerary generation, weather-aware planning, dynamic itinerary adaptation, smart budget management, and user authentication into one integrated platform.

Users can explore destinations, create personalized travel plans, adapt their itineraries to changing weather conditions, monitor estimated expenses, and save their planned trips for future access.

**Plan once. Adapt automatically. Travel confidently.**

---

##  Live Deployment

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Aurora Escapes](https://aurora-escapes-fawn.vercel.app/) |
| Backend | Render | Deployed Node.js and Express API |
| Source Code | GitHub | [Aurora Escapes Repository](https://github.com/Meghana-P04/Aurora-Escapes) |

---

##  Table of Contents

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
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Project Status](#-project-status)
- [Contributing](#-contributing)
- [License](#-license)
- [Developed By](#-developed-by)

---

##  Project Overview

Planning a trip involves researching destinations, selecting attractions, managing expenses, checking weather conditions, and organizing activities efficiently.

Aurora Escapes simplifies this process through an integrated AI-powered travel planning experience.

Users provide their travel details, and the platform generates a personalized, day-wise itinerary with suggested activities, timings, locations, durations, and estimated costs.

The platform also integrates weather forecasting to help travelers understand expected conditions and dynamically adapt their itineraries when circumstances change.

With Firebase authentication and trip-saving functionality, users can also maintain their profiles and access their previously planned journeys.

---

##  Problem Statement

Traditional travel planning often requires users to switch between multiple applications and websites to:

- Research tourist destinations and attractions.
- Create day-wise travel schedules.
- Compare travel expenses against a budget.
- Check weather forecasts.
- Reorganize activities when unexpected conditions arise.
- Keep track of previously planned trips.

These disconnected processes make travel planning time-consuming and inconvenient.

**Aurora Escapes addresses these challenges by bringing intelligent itinerary generation, weather-aware planning, dynamic adaptation, destination exploration, and budget management into a unified platform.**

---

##  Objectives

- Automate personalized travel itinerary generation using AI.
- Provide organized day-wise travel schedules.
- Recommend activities based on individual interests and preferences.
- Integrate weather information into travel planning.
- Dynamically adapt itineraries to changing weather conditions.
- Help users monitor estimated travel expenses.
- Provide destination discovery and exploration features.
- Enable secure user registration and authentication.
- Allow users to save and manage their planned trips.
- Deliver a responsive and user-friendly travel planning experience.

---

##  Key Features

### 1.  AI-Powered Trip Planning

Powered by **Google Gemini AI**, the platform generates customized travel itineraries based on:

- Travel destination.
- Start and end dates.
- Number of travelers.
- Total trip budget.
- Preferred interests and activities.
- Travel style.
- Preferred travel pace.

The AI generates structured itinerary data in JSON format, which is dynamically processed and displayed in the application.

### 2.  Personalized Day-Wise Itinerary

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

The structured itinerary makes travel schedules easier to understand and follow.

### 3.  Weather-Aware Travel Planning

Integrates weather information through the **Open-Meteo API**.

Features include:

- Destination-based weather information.
- Weather forecasts for planned travel dates.
- Temperature and precipitation information.
- Support for standard forecasts and longer-range outlooks.

This helps travelers understand expected weather conditions before and during their trips.

### 4.  Dynamic AI Itinerary Adaptation

One of the major features of Aurora Escapes is its AI-based itinerary adaptation.

When weather conditions change, users can select **Adapt My Trip** to generate an updated itinerary.

The adaptation system:

- Evaluates available weather conditions.
- Identifies activities that may be affected.
- Suggests suitable alternatives for unfavorable weather.
- Reorganizes activity timings and sequences.
- Attempts to preserve the user's interests and travel preferences.
- Considers the planned budget while adapting activities.

The updated itinerary is displayed so users can review their modified travel plans.

### 5.  Smart Budget Management

Helps travelers monitor estimated activity expenses and manage their trip budget.

The Smart Budget feature provides:

- Total estimated activity cost.
- User-defined trip budget.
- Budget utilization percentage.
- Remaining budget.
- Over-budget alerts.

A visual progress indicator helps users understand how much of their planned budget is being utilized.

### 6.  Explore Destinations

Provides a dedicated destination exploration experience to help users discover places to visit.

The feature supports destination discovery based on:

- Indian states and destinations.
- Seasonal travel recommendations.
- Tourist attractions and popular places.
- Seasonal suitability and travel conditions.
- Famous local food and must-try experiences.
- Destination-related pictures and information.

It helps travelers discover interesting destinations before creating their itineraries.

### 7.  User Authentication with Firebase

Aurora Escapes integrates **Firebase Authentication** to provide user account functionality.

Features include:

- User registration and login.
- Email and password authentication.
- Account-based access.
- User profile management.
- Authenticated access to personal trip information.

### 8.  Save Trips and My Trips

Users can save their generated travel itineraries to their accounts.

Features include:

- Save planned trips.
- Access previously saved itineraries.
- View trips under the My Trips section.
- Manage personal travel plans.
- Maintain trip information associated with the authenticated user.

**Firebase Firestore** is used for storing and retrieving user-related application data.

### 9.  User Profile Management

Provides a personalized profile section where users can manage their account information and access their saved travel plans.

### 10.  Modern and Responsive User Interface

The application provides a clean and user-friendly interface with:

- Modern landing page.
- Intuitive trip creation form.
- Destination exploration interface.
- Structured itinerary presentation.
- Interactive budget dashboard.
- User authentication pages.
- Profile and saved trip sections.
- Lucide icons.
- Responsive styling using Tailwind CSS.

---

##  How It Works

1. **Explore Destinations:** Users can discover destinations, attractions, seasonal recommendations, and local experiences.

2. **Enter Trip Details:** The user provides the destination, dates, number of travelers, budget, interests, travel style, and preferred pace.

3. **AI Itinerary Generation:** The frontend sends trip details to the Node.js backend, which communicates with Google Gemini AI.

4. **Generate Travel Plan:** Gemini generates a structured, personalized, day-wise itinerary.

5. **Retrieve Weather Information:** The backend retrieves relevant weather information for the selected destination and travel dates.

6. **Display Itinerary:** The generated itinerary, weather outlook, and estimated expenses are displayed through the itinerary dashboard.

7. **Adapt the Trip:** When weather conditions require changes, users can request an updated itinerary through the AI adaptation feature.

8. **Track Budget:** The Smart Budget dashboard calculates estimated expenses and remaining budget.

9. **Authenticate and Save:** Users can log in, save their generated itineraries, and access their planned trips through their profiles.

---

##  Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| HTTP Requests | Axios, Fetch API |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| AI SDK | Google GenAI |
| Weather API | Open-Meteo |
| Authentication | Firebase Authentication |
| Database | Firebase Firestore |
| Deployment – Frontend | Vercel |
| Deployment – Backend | Render |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

---

## System Architecture

Aurora Escapes follows a client-server architecture with external AI and weather services and Firebase-backed authentication and data storage.

```text
                       USER
                         |
                         v
                  REACT FRONTEND
                       VITE
                         |
              +----------+----------+
              |                     |
              v                     v
        FIREBASE SERVICES      EXPRESS BACKEND
        Authentication               |
        Firestore                    |
                              +------+------+
                              |      |      |
                              v      v      v
                           GEMINI  WEATHER  PLACES
                             AI      API     API
                              |      |      |
                              +------+------+
                                     |
                                     v
                              PROCESSED DATA
                                     |
                                     v
                             ITINERARY DASHBOARD
                                     |
                         +-----------+-----------+
                         |           |           |
                         v           v           v
                     SMART       ADAPT MY     SAVE TRIPS
                     BUDGET        TRIP       AND PROFILE
```

### Deployment Architecture

```text
                    GITHUB REPOSITORY
                           |
                 +---------+---------+
                 |                   |
                 v                   v
              VERCEL               RENDER
             FRONTEND              BACKEND
                 |                   |
                 +---------+---------+
                           |
                      LIVE WEBSITE
                           |
              +------------+------------+
              |            |            |
              v            v            v
            GEMINI      OPEN-METEO    FIREBASE
              AI          WEATHER    AUTH & DATA
```

---

##  Project Structure

```text
Aurora-Escapes/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── firebase/
│   │   │   └── firebase.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── CreateTrip.jsx
│   │   │   ├── TripPreview.jsx
│   │   │   ├── Itinerary.jsx
│   │   │   ├── ExploreDestinations.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── ProfileSetup.jsx
│   │   │   ├── MyTrips.jsx
│   │   │   └── Auth.jsx
│   │   │
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │
│   ├── routes/
│   │
│   ├── services/
│   │   ├── aiService.js
│   │   ├── weatherService.js
│   │   ├── placesService.js
│   │   ├── profileService.js
│   │   └── tripService.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   └── .env.example
│
├── .gitignore
├── firestore.rules
└── README.md
```

---

##  Installation and Setup

Follow these steps to run Aurora Escapes locally.

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code
- Google Gemini API key
- Firebase project configuration

### 1. Clone the Repository

```bash
git clone https://github.com/Meghana-P04/Aurora-Escapes.git
```

Navigate to the project directory:

```bash
cd Aurora-Escapes
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will generally be available at:

```text
http://localhost:5173
```

### 3. Set Up the Backend

Open another terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

Start the backend development server:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

The backend port can be configured through the `PORT` environment variable.

---

##  Environment Configuration

### Backend Configuration

Create a `.env` file inside the `backend` directory.

Add the required environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Add any additional service-specific variables required by your backend configuration.

### Frontend Configuration

Create a `.env` file inside the `frontend` directory.

Configure the backend API base URL:

```env
VITE_API_URL=http://localhost:5000
```

For production, configure the Vercel environment variable with your deployed Render backend URL instead.

**Important:** The `VITE_API_URL` value should be the backend base URL without appending `/api` if the application already appends that path in its API configuration.

### Firebase Configuration

Configure your Firebase web application credentials in:

```text
frontend/src/firebase/firebase.js
```

Enable the required Firebase services, including Authentication and Firestore.

### Security Notes

- Never upload your backend `.env` file to GitHub.
- Never expose Gemini API credentials in frontend code.
- Store private API keys in backend environment variables.
- Configure Firebase Security Rules to protect user data.
- Keep environment files excluded through `.gitignore`.
- Use separate API keys for different Google services where applicable.
- Configure Firebase App Check and API restrictions for production security.

---

##  API Endpoints

The backend provides the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend server status |
| GET | `/api/test` | Test frontend-backend connectivity |
| POST | `/api/trips` | Generate an AI-powered trip itinerary |
| POST | `/api/trips/adapt` | Adapt an existing itinerary based on weather |
| GET | `/api/places` | Places-related endpoint |

### Generate Trip

**Endpoint:**

```http
POST /api/trips
```

Accepts trip details such as destination, dates, budget, travelers, interests, travel style, and preferred pace.

Returns a structured AI-generated itinerary.

### Adapt Trip

**Endpoint:**

```http
POST /api/trips/adapt
```

Accepts the existing itinerary and relevant weather information to generate an updated travel plan.

---

## ☁️ Deployment

Aurora Escapes is deployed using **Vercel for the frontend** and **Render for the backend**.

### Frontend Deployment – Vercel

1. Connect the GitHub repository to Vercel.
2. Select the `frontend` directory as the Root Directory.
3. Select Vite as the framework preset.
4. Configure the build command:

```bash
npm run build
```

5. Set the output directory:

```text
dist
```

6. Add the production environment variable:

```env
VITE_API_URL=your_render_backend_url
```

7. Deploy the project.

### Backend Deployment – Render

1. Connect the GitHub repository to Render.
2. Create a new Web Service.
3. Select the `backend` directory as the Root Directory.
4. Configure the build command:

```bash
npm install
```

5. Configure the start command:

```bash
npm start
```

6. Add the backend environment variables, including `GEMINI_API_KEY`.
7. Deploy the service.

Once deployed, configure the frontend to use the Render backend URL.

### Live Website

Visit the deployed application:

**[🌐 Aurora Escapes – Live Website](https://aurora-escapes-fawn.vercel.app/)**

---

##  Future Enhancements

Potential improvements for future versions include:

- **Advanced Google Places Integration:** Enhance discovery of nearby attractions, restaurants, and tourist destinations.
- **Google Maps Integration:** Display attractions and travel locations on interactive maps.
- **Route Optimization:** Calculate efficient routes and travel durations between activities.
- **Accommodation Recommendations:** Suggest hotels and stays based on destination and budget.
- **Transportation Suggestions:** Provide suitable transportation options.
- **Real-Time Travel Updates:** Extend itinerary adaptation to support traffic, attraction closures, and other real-world changes.
- **Booking Integration:** Explore accommodation and transportation booking capabilities.
- **Enhanced Personalization:** Improve recommendations using user preferences and travel history.

---

## Project Status

| Feature | Status |
|---|---|
| Landing Page | ✅ Completed |
| Trip Creation Form | ✅ Completed |
| Gemini AI Integration | ✅ Completed |
| AI Itinerary Generation | ✅ Completed |
| Personalized Day-Wise Itinerary | ✅ Completed |
| Open-Meteo Weather Integration | ✅ Completed |
| Weather-Based Itinerary Adaptation | ✅ Completed |
| Smart Budget Management | ✅ Completed |
| Explore Destinations | ✅ Completed |
| Firebase Authentication | ✅ Completed |
| User Profile Management | ✅ Completed |
| Save Trips / My Trips | ✅ Completed |
| Frontend Deployment | ✅ Completed |
| Backend Deployment | ✅ Completed |
| Live Website | ✅ Deployed and Working |
| Maps and Route Optimization | 🔮 Future Enhancement |
| Advanced Booking Integration | 🔮 Future Enhancement |

---

## Contributing

Contributions, suggestions, and improvements are welcome!

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Push your branch.
6. Submit a pull request.

---

##  License

This project is currently developed for educational and project demonstration purposes. A formal open-source license can be added when the repository's distribution terms are decided.

---

##  Developed By

**Meghana P.**

B.Tech – Computer Science and Engineering  
VIT-AP University

**Project:** Aurora Escapes – AI-Powered Smart Tourism Platform

Built with passion for AI, technology, and innovation.

---

<p align="center">
  ⭐ If you like this project, consider giving the repository a star!
</p>
