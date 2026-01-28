# seed.py
# Script to populate the database with dummy universities
# This will be expanded once models are defined.

UNIVERSITIES = [
    {
        "name": "Stanford University",
        "country": "USA",
        "tuition_fee": 60000,
        "ranking": 3,
        "acceptance_rate": 0.04,
        "category": "Dream",
        "description": "Top-tier private research university in Stanford, California."
    },
    {
        "name": "Arizona State University",
        "country": "USA",
        "tuition_fee": 30000,
        "ranking": 150,
        "acceptance_rate": 0.88,
        "category": "Safe",
        "description": "Public research university in the Phoenix metropolitan area."
    },
    {
        "name": "University of Toronto",
        "country": "Canada",
        "tuition_fee": 45000,
        "ranking": 21,
        "acceptance_rate": 0.43,
        "category": "Target",
        "description": "Public research university in Toronto, Ontario."
    }
]

from database import SessionLocal, engine, Base
from models.university import University, UniversityCategory

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if data exists
    if db.query(University).first():
        print("Universities already seeded.")
        db.close()
        return

    print(f"Seeding {len(UNIVERSITIES)} universities...")
    
    for uni_data in UNIVERSITIES:
        # Convert string category to Enum
        cat_str = uni_data.pop("category")
        category = UniversityCategory(cat_str) if cat_str else None
        
        uni = University(**uni_data, category=category)
        db.add(uni)
    
    db.commit()
    db.close()
    print("Done.")

if __name__ == "__main__":
    seed_db()
