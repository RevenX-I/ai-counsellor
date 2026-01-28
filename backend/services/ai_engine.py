import google.generativeai as genai
import os
import json
from models.university import University, UniversityCategory

# Configure Gemini
api_key = os.environ.get("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

class AIEngine:
    def __init__(self, db_session):
        self.db = db_session
        self.model = genai.GenerativeModel('gemini-pro')
        
    def shortlist_university(self, university_name: str):
        """Tool to add a university to the user's shortlist."""
        # Finds university and adds to shortlist (Mock logic for now)
        uni = self.db.query(University).filter(University.name.ilike(f"%{university_name}%")).first()
        if uni:
            # Check if already shortlisted (TODO: UserUniversity table)
            return {"status": "success", "message": f"Added {uni.name} to shortlist."}
        return {"status": "error", "message": f"University '{university_name}' not found."}

    def generate_response(self, user_context: dict, history: list, message: str):
        """
        Generates response using Gemini with function calling.
        For prototype without valid Key, returns scripted response.
        """
        if not api_key:
            return "I am the AI Counsellor (Mock). I see you are interested in " + message + ". (Set GEMINI_API_KEY to enable real AI)"

        # Construct prompt with context
        prompt = f"""
        You are an AI Study Abroad Counsellor.
        User Profile: {user_context}
        Current Stage: {user_context.get('stage')}
        
        Your goal is to guide the user. You can shortlist universities if the user asks and they fit the profile.
        """
        
        # Tools definition (Simulated for this prototype script)
        # In a real implementation we would pass `tools` to `generate_content`
        # and handle the `function_call` response.
        
        # For this prototype step, we will response with text logic
        # wrapping the "Action" in a special tag if needed, or simple text.
        
        try:
            chat = self.model.start_chat(history=[])
            response = chat.send_message(prompt + "\nUser: " + message)
            return response.text
        except Exception as e:
            return f"AI Error: {str(e)}"

