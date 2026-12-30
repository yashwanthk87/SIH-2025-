"""
Database initialization and migration utilities
"""
from backend.database import Base, engine
from backend.logger import setup_logger

logger = setup_logger("db_init")

def init_db():
    """Initialize database - create all tables"""
    try:
        logger.info("Creating database tables...")
        Base.metadata.create_all(bind=engine)
        logger.info("✅ Database tables created successfully!")
        return True
    except Exception as e:
        logger.error(f"❌ Failed to create tables: {e}")
        return False

def drop_all_tables():
    """Drop all tables - USE WITH CAUTION!"""
    try:
        logger.warning("Dropping all database tables...")
        Base.metadata.drop_all(bind=engine)
        logger.info("✅ All tables dropped")
        return True
    except Exception as e:
        logger.error(f"❌ Failed to drop tables: {e}")
        return False

def reset_db():
    """Reset database - drop and recreate all tables"""
    logger.warning("Resetting database...")
    drop_all_tables()
    init_db()

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        command = sys.argv[1]
        if command == "init":
            init_db()
        elif command == "reset":
            response = input("⚠️  This will DELETE all data. Are you sure? (yes/no): ")
            if response.lower() == "yes":
                reset_db()
            else:
                print("Cancelled.")
        elif command == "drop":
            response = input("⚠️  This will DROP all tables. Are you sure? (yes/no): ")
            if response.lower() == "yes":
                drop_all_tables()
            else:
                print("Cancelled.")
        else:
            print(f"Unknown command: {command}")
            print("Usage: python3 -m backend.init_db [init|reset|drop]")
    else:
        # Default: just initialize (safe operation)
        init_db()
