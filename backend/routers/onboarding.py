from fastapi import APIRouter, Depends
from pydantic import BaseModel
# from sqlalchemy.orm import Session
# from database import get_db

router = APIRouter(prefix="/onboarding", tags=["Onboarding"])

class ProfileData(BaseModel):
    education_level: str
    gpa: str
    target_degree: str
    country: str
    budget: str
    ielts_status: str

@router.post("/")
def submit_onboarding(data: ProfileData):
    # TODO: Save to DB
    return {"status": "success", "message": "Profile created", "next_stage": 1}

@router.get("/")
def get_onboarding_status():
    return {"status": "pending"}
