from sqlalchemy import Column, Integer, String, Float, Enum as SAEnum
from database import Base
import enum

class UniversityCategory(enum.Enum):
    DREAM = "Dream"
    TARGET = "Target"
    SAFE = "Safe"

class University(Base):
    __tablename__ = "universities"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    country = Column(String, index=True)
    tuition_fee = Column(Integer)
    ranking = Column(Integer)
    acceptance_rate = Column(Float) # 0.0 to 1.0
    
    # Pre-calculated category for simple prototype logic
    # In real app, this is relative to user profile
    category = Column(SAEnum(UniversityCategory), nullable=True) 
    
    description = Column(String)
