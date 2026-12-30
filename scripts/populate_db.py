#!/usr/bin/env python3
"""
Populate the backend SQLite database with the 5k dataset comments.
"""
import json
import sys
import os
from pathlib import Path
from datetime import datetime
import random

# Add parent directory to path to import backend modules
sys.path.append(str(Path(__file__).parent.parent))

from backend.database import SessionLocal, Comment, engine, Base
from backend.config import settings

# Re-create tables to be safe (optional, but ensures schema match)
# Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

DATASET_PATH = Path(__file__).parent.parent / "data" / "arcana_5k_dataset.json"

def get_sentiment_polarity(sentiment_str):
    if sentiment_str == "positive":
        return 0.8
    elif sentiment_str == "negative":
        return -0.8
    return 0.0

def get_tone(rage_level):
    if rage_level == "critical":
        return "urgent"
    elif rage_level == "high":
        return "frustrated"
    elif rage_level == "medium":
        return "concerned"
    return "formal"

def populate():
    print(f"Loading dataset from {DATASET_PATH}...")
    with open(DATASET_PATH, "r") as f:
        comments = json.load(f)
    
    print(f"Found {len(comments)} comments. Connecting to DB...")
    db = SessionLocal()
    
    try:
        # Check if DB is already populated
        count = db.query(Comment).count()
        if count > 1000:
            print(f"Database already has {count} comments. Skipping population.")
            # Un-comment the next lines if you want to force re-population
            # db.query(Comment).delete()
            # db.commit()
            # print("Deleted existing comments.")
            return

        print("Populating database...")
        batch = []
        for i, c in enumerate(comments):
            # Map fields
            db_comment = Comment(
                comment_id=c["comment_id"],
                bill_id=c["policy_id"],
                clause_id=c["section_reference"].split(" ")[-1].replace("(", "").replace(")", ""), # simplify "Section 14(2)" -> "142" or just keep raw? Let's try to map to C-codes if possible, or just store raw. 
                # Actually, the clause_id in backend seems to be e.g. "C4A".
                # Let's just use a simple mapping heuristic or store the section ref directly if column allows.
                # Column is String code. Let's map typical sections to C-codes for consistency with backend logic if any.
                # "Section 14(2)" -> "C14"
                # "Section 23" -> "C23"
                
                raw_text=c["comment_text"],
                enhanced_text=c["comment_text"], # For now same
                
                stance="oppose" if c["sentiment"] == "negative" else "support" if c["sentiment"] == "positive" else "neutral",
                sentiment=get_sentiment_polarity(c["sentiment"]),
                emotion_intensity=float(c["risk_score"]),
                tone=get_tone(c["rage_level"]),
                
                stakeholder_type=c["stakeholder_type"],
                
                approval_status="approved", # Auto-approve dataset comments
                approved_at=datetime.utcnow(),
                created_at=datetime.fromisoformat(c["submitted_at"].replace("Z", "")),
                
                # Metadata fields from dataset
                cabinet_note_url=f"/static/cabinet_notes/{c['policy_id']}.pdf" if i % 10 == 0 else None
            )
            
            # Fix clause_id
            section = c["section_reference"]
            if "14" in section: db_comment.clause_id = "C4A" # Timeline
            elif "23" in section: db_comment.clause_id = "C23" # Penalties
            elif "31" in section: db_comment.clause_id = "C31" # Directors
            elif "67" in section: db_comment.clause_id = "C67" # Appeals
            elif "8" in section: db_comment.clause_id = "C7B" # Reporting/Digital (Mapping to C7B for demo)
            elif "42" in section or "45" in section: db_comment.clause_id = "C9C" # Consumer/Penalty
            elif "52" in section: db_comment.clause_id = "C7B"
            else: db_comment.clause_id = "CGEN"
             
            batch.append(db_comment)
            
            if len(batch) >= 100:
                db.bulk_save_objects(batch)
                db.commit()
                batch = []
                print(f"Inserted {i+1}/{len(comments)}", end="\r")
        
        if batch:
            db.bulk_save_objects(batch)
            db.commit()
            
        print(f"\n✅ Successfully populated {len(comments)} comments to SQLite DB.")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    populate()
