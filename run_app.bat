@echo off
echo Starting AI Counsellor Prototype...

start "Backend Server" cmd /k "cd backend && python -m uvicorn main:app --reload --port 8000"
timeout /t 5
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo Servers are launching in separate windows.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
pause
