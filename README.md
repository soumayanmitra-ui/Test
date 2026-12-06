# TravelMate — Smart Travel Discovery & Local Assistance Platform

**Tagline:** Explore More. Connect Locally. Travel Safely.

TravelMate is a modern, responsive web application designed as a unified travel discovery, local connection, and healthcare/emergency information platform initially focused on **West Bengal, India** (covering Kolkata, Darjeeling, Digha, Sundarbans, Hooghly, Shantiniketan, Bishnupur, Kalimpong, Sandakphu, Murshidabad, Mandarmani, and Henry's Island).

## Core Modules

1. **Module 1: Explore**
   - Destination discovery across 6 categories (Historical Places, Natural Attractions, Adventure, Beaches, Cultural Destinations, Hidden Places)
   - Search, location filter, category pills, and rating sort
   - Destination Details with history/culture, activities, best time to visit, nearby hospitals/pharmacies, local guides, embedded Leaflet map, and reviews
   - Full-screen Interactive Map powered by Leaflet & OpenStreetMap with toggleable category markers (Destinations, Hotels, Restaurants, Hospitals, Pharmacies, Local Services)

2. **Module 2: Connect**
   - Local Tour Guide Finder with location, language, speciality, and rating filters
   - Guide Details with simulated booking request form (persisted in local demo state)
   - Travel Community feed with photo upload preview, story composer, likes, and comments
   - Star ratings and written reviews on destinations and guides

3. **Module 3: Get Assistance**
   - Dedicated Healthcare & Emergency Assistance hub
   - Hospital Finder, Doctor Finder, and Pharmacy Finder with search, location filters, and Map focus links
   - National emergency helplines (`112`, `108 / 102`, `100`) and nearby emergency facilities map
   - *Note: All healthcare, guide, and destination records in the prototype are clearly labelled demonstration data. TravelMate is an informational discovery tool, not a medical diagnosis or live emergency dispatch system.*

## Technology Stack

- **Frontend:** React 18, Vite, JavaScript, Tailwind CSS v4, React Router v6, Lucide React, Leaflet + OpenStreetMap
- **Backend (Ready for Integration):** Python FastAPI (`backend/main.py`)
- **Database Schema (Ready for Supabase/PostgreSQL):** `backend/schema.sql`

## Running Locally

### Frontend (React + Vite)

```bash
npm install
npm run dev
```

Build for production (Vercel-ready via `vercel.json`):

```bash
npm run build
```

### Backend (Optional Python FastAPI)

Requires Python 3.10+:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

To connect the frontend to the FastAPI backend or Supabase, configure environment variables in `.env`:

```env
VITE_API_URL=http://localhost:8000
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
