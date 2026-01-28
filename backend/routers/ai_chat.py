from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from pydantic import BaseModel
from services.ai_engine import AIEngine
from models.user import User

router = APIRouter(prefix="/ai", tags=["AI Counsellor"])

class ChatRequest(BaseModel):
    message: str
    history: list = []

@router.post("/chat")
def chat(request: ChatRequest, db: Session = Depends(get_db)):
    # Mock user context for now (Prototype simplicity)
    user_context = {
        "profile": {"gpa": 3.8, "major": "CS"},
        "stage": "University Discovery"
    }
    
    engine = AIEngine(db)
    response = engine.generate_response(user_context, request.history, request.message)
    
    return {"response": response}
