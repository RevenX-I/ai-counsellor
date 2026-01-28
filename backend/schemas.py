from pydantic import BaseModel, EmailStr
from typing import Optional, List
from enum import Enum

class JourneyStageEnum(int, Enum):
    ONBOARDING = 0
    DASHBOARD = 1
    UNIVERSITY_DISCOVERY = 2
    LOCKING = 3
    APPLICATION_PREP = 4

class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    is_onboarded: bool
    journey_stage: JourneyStageEnum

    class Config:
        from_attributes = True
