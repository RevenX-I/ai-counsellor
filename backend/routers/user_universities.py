from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.user_university import UserUniversity, ApplicationStatus
from models.user import User
# Authentication dependency (Mocked for now)

router = APIRouter(prefix="/applications", tags=["Applications"])

@router.post("/lock/{university_id}")
def lock_university(university_id: int, user_id: int = 1, db: Session = Depends(get_db)): # Mock user_id=1
    # Check if already locked another one? (Requirement: Lock at least one, but usually one lock implies commitment)
    # For now, allow multiple locks or just one. Let's say one for simplicity.
    
    # Check if exists
    application = db.query(UserUniversity).filter(
        UserUniversity.user_id == user_id, 
        UserUniversity.university_id == university_id
    ).first()
    
    if not application:
        # Create as locked directly? Or must be shortlisted first?
        # Let's create if not exists
        application = UserUniversity(
            user_id=user_id, 
            university_id=university_id, 
            status=ApplicationStatus.LOCKED
        )
        db.add(application)
    else:
        application.status = ApplicationStatus.LOCKED
        
    db.commit()
    return {"status": "success", "message": "University locked. Application guidance unlocked."}

@router.get("/")
def get_my_universities(user_id: int = 1, db: Session = Depends(get_db)):
    # Return list of user's universities
    apps = db.query(UserUniversity).filter(UserUniversity.user_id == user_id).all()
    return apps
