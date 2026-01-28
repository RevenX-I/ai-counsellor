from sqlalchemy import Column, Integer, String, Boolean, Enum as SAEnum
from database import Base
import enum

class JourneyStage(enum.Enum):
    ONBOARDING = 0
    DASHBOARD = 1
    UNIVERSITY_DISCOVERY = 2
    LOCKING = 3
    APPLICATION_PREP = 4

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    
    # Critical for flow enforcement
    is_onboarded = Column(Boolean, default=False)
    journey_stage = Column(SAEnum(JourneyStage), default=JourneyStage.ONBOARDING)
    
    # Relationships will be added later (Profile, Shortlist, etc.)
