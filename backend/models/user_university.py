from sqlalchemy import Column, Integer, String, ForeignKey, Enum as SAEnum
from sqlalchemy.orm import relationship
from database import Base
import enum

class ApplicationStatus(enum.Enum):
    SHORTLISTED = "Shortlisted"
    LOCKED = "Locked"
    APPLIED = "Applied"
    ACCEPTED = "Accepted"
    REJECTED = "Rejected"

class UserUniversity(Base):
    __tablename__ = "user_universities"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    university_id = Column(Integer, ForeignKey("universities.id"))
    status = Column(SAEnum(ApplicationStatus), default=ApplicationStatus.SHORTLISTED)
    
    # Relationships
    user = relationship("models.user.User", backref="applications")
    university = relationship("models.university.University")
