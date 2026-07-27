from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="HYT + SAFOP Kiosk API")
api_router = APIRouter(prefix="/api")


# ---------------- Models ----------------
class LeadCreate(BaseModel):
    name: str
    company: Optional[str] = None
    country: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    requirement: Optional[str] = None
    source: Optional[str] = "kiosk"
    language: Optional[str] = "en"


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = None
    country: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    requirement: Optional[str] = None
    source: str = "kiosk"
    language: str = "en"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class FeedbackCreate(BaseModel):
    rating: int = Field(ge=1, le=5)
    comment: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    language: Optional[str] = "en"


class Feedback(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    rating: int
    comment: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    language: str = "en"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class InteractionEvent(BaseModel):
    event: str
    payload: Optional[dict] = None


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "HYT + SAFOP Kiosk API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "healthy", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(limit: int = 200):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


@api_router.post("/feedback", response_model=Feedback)
async def create_feedback(payload: FeedbackCreate):
    fb = Feedback(**payload.model_dump())
    doc = fb.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.feedback.insert_one(doc)
    return fb


@api_router.get("/feedback", response_model=List[Feedback])
async def list_feedback(limit: int = 200):
    docs = await db.feedback.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


@api_router.post("/interactions")
async def log_interaction(evt: InteractionEvent):
    doc = {
        "id": str(uuid.uuid4()),
        "event": evt.event,
        "payload": evt.payload or {},
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.interactions.insert_one(doc)
    return {"ok": True, "id": doc["id"]}


@api_router.get("/stats")
async def stats():
    leads = await db.leads.count_documents({})
    feedback = await db.feedback.count_documents({})
    interactions = await db.interactions.count_documents({})
    return {"leads": leads, "feedback": feedback, "interactions": interactions}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
