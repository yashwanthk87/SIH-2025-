from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Text, Boolean, JSON
from sqlalchemy.orm import sessionmaker, declarative_base
from datetime import datetime
import os

from .config import settings

# Ensure data directory exists for SQLite
if settings.DATABASE_URL.startswith("sqlite"):
    os.makedirs("./data", exist_ok=True)

# Create engine with appropriate settings
connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(settings.DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)
    comment_id = Column(String, unique=True, index=True)
    bill_id = Column(String, index=True)
    clause_id = Column(String, index=True)  # C4A, etc.

    # Raw vs Enhanced
    raw_text = Column(Text)
    enhanced_text = Column(Text)

    # Core Analysis
    stance = Column(String)  # support/oppose/clarify/amendment
    sentiment = Column(Float)  # -1 to +1
    emotion_intensity = Column(Float)  # 0-100
    tone = Column(String)  # formal/informal/urgent

    # Stakeholder
    stakeholder_type = Column(String, default="citizen")

    # Amendment Intelligence
    suggested_amendment = Column(Text, nullable=True)
    amendment_score = Column(Float, nullable=True)  # 0-100

    # Intent & Clustering
    intent = Column(String)  # small_talk/policy/mixed
    intent_scores = Column(Text)  # JSON string
    cluster_label = Column(Integer, nullable=True)
    cluster_prob = Column(Float, nullable=True)

    # Metadata
    actionable = Column(Boolean, default=False)
    ambiguity_score = Column(Float, default=0.0)
    cabinet_note_url = Column(Text, nullable=True)
    
    # Approval Workflow
    approval_status = Column(String, default="approved")  # pending/approved/rejected
    approved_at = Column(DateTime, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    processed_at = Column(DateTime, nullable=True)

# Create tables
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def insert_comment(db, data: dict):
    """Insert comment with all analysis data"""
    comment = Comment(**data)
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment

def get_approved_comments(db, clause_id: str = None, limit: int = 100):
    """Fetch approved comments, optionally filtered by clause"""
    query = db.query(Comment).filter(Comment.approval_status == "approved")
    if clause_id:
        query = query.filter(Comment.clause_id == clause_id)
    return query.order_by(Comment.created_at.desc()).limit(limit).all()
