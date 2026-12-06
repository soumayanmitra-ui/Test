import os
from typing import List, Optional
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="TravelMate API",
    description="Smart Travel Discovery & Local Assistance Platform Backend (West Bengal Focus)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class BookingRequestIn(BaseModel):
    guide_id: str
    traveller_name: str
    destination: str
    preferred_date: str
    people_count: int = Field(ge=1, le=25)
    message: Optional[str] = ""


class ReviewIn(BaseModel):
    target_type: str
    target_id: str
    author: str
    rating: int = Field(ge=1, le=5)
    title: Optional[str] = "Travel Experience"
    comment: str


DEMO_DESTINATIONS = [
    {
        "id": "dest-kolkata",
        "name": "Victoria Memorial & Heritage Precinct",
        "location": "Kolkata",
        "category": "Historical Places",
        "rating": 4.8,
        "coordinates": [22.5448, 88.3426],
    },
    {
        "id": "dest-darjeeling",
        "name": "Darjeeling Tea Estates & Tiger Hill",
        "location": "Darjeeling",
        "category": "Natural Attractions",
        "rating": 4.9,
        "coordinates": [27.041, 88.2663],
    },
    {
        "id": "dest-digha",
        "name": "Digha & Shankarpur Coastal Belt",
        "location": "Digha",
        "category": "Beaches",
        "rating": 4.5,
        "coordinates": [21.6266, 87.5074],
    },
    {
        "id": "dest-sundarbans",
        "name": "Sundarbans Mangrove Reserve",
        "location": "Sundarbans",
        "category": "Adventure",
        "rating": 4.9,
        "coordinates": [22.1267, 88.8312],
    },
    {
        "id": "dest-hooghly",
        "name": "Bandel Church & Hooghly Imambara",
        "location": "Hooghly",
        "category": "Historical Places",
        "rating": 4.7,
        "coordinates": [22.9182, 88.3965],
    },
]

DEMO_GUIDES = [
    {
        "id": "guide-anirban",
        "name": "Anirban Chatterjee",
        "location": "Kolkata",
        "languages": ["English", "Bengali", "Hindi"],
        "rating": 4.9,
    },
    {
        "id": "guide-tenzing",
        "name": "Tenzing Sherpa",
        "location": "Darjeeling",
        "languages": ["English", "Nepali", "Hindi", "Bengali"],
        "rating": 4.9,
    },
]

DEMO_BOOKINGS: List[dict] = []
DEMO_REVIEWS: List[dict] = []


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "TravelMate FastAPI",
        "supabase_configured": bool(os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_KEY")),
    }


@app.get("/api/destinations")
def list_destinations(
    location: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
):
    results = DEMO_DESTINATIONS
    if location:
        results = [d for d in results if d["location"].lower() == location.lower()]
    if category:
        results = [d for d in results if d["category"].lower() == category.lower()]
    return results


@app.get("/api/guides")
def list_guides(location: Optional[str] = Query(default=None)):
    if location:
        return [g for g in DEMO_GUIDES if g["location"].lower() == location.lower()]
    return DEMO_GUIDES


@app.post("/api/bookings")
def create_booking(payload: BookingRequestIn):
    record = {**payload.model_dump(), "status": "Request Submitted (Demo Simulation)"}
    DEMO_BOOKINGS.append(record)
    return {"message": "Booking request recorded (Demo)", "booking": record}


@app.post("/api/reviews")
def create_review(payload: ReviewIn):
    record = payload.model_dump()
    DEMO_REVIEWS.append(record)
    return {"message": "Review recorded (Demo)", "review": record}
