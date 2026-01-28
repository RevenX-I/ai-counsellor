from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from models.university import University, UniversityCategory

router = APIRouter(prefix="/universities", tags=["Universities"])

@router.get("/")
def get_universities(
    search: Optional[str] = None, 
    country: Optional[str] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(University)
    
    if search:
        query = query.filter(University.name.ilike(f"%{search}%"))
    if country:
        query = query.filter(University.country == country)
    if category:
        query = query.filter(University.category == category)
        
    return query.all()

