from fastapi import FastAPI
from database import engine, Base
from routers import auth, onboarding, universities

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Counsellor API")

app.include_router(auth.router)
app.include_router(onboarding.router)
app.include_router(universities.router)
from routers import ai_chat, user_universities
app.include_router(ai_chat.router)
app.include_router(user_universities.router)



