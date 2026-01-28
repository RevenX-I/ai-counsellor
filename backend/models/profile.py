from sqlalchemy import Column, Integer, String, ForeignKey, Float
from sqlalchemy.orm import relationship
from database import Base

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    
    # Academic
    education_level = Column(String) # High School, Undergrad
    major = Column(String)
    gpa = Column(Float)
    
    # Goal
    target_degree = Column(String)
    preferred_country = Column(String)
    
    # Budget
    budget_range = Column(String)
    
    # Readiness
    ielts_score = Column(Float, nullable=True)
    gre_score = Column(Integer, nullable=True)
    
    user = relationship("models.user.User", backref="profile")
