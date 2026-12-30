# import snscrape.modules.twitter as sntwitter  <-- Removed due to Python 3.13 incompatibility
import pandas as pd
from datetime import datetime, timedelta
import random

def get_live_opposition(clause: str = "C4A", hours: int = 6) -> dict:
    """
    Get live opposition stats.
    NOTE: Using PURE SIMULATION MODE for SIH Demo reliability.
    Real scraping is too unstable and incompatible with Python 3.13.
    """
    # SIMULATION MODE (Demo Safe)
    # Generates realistic-looking data based on clause controversy
    
    # Base controversy levels
    if clause in ["C4A", "C9C"]:
        base_opp = 65
    elif clause in ["C7B"]:
        base_opp = 45
    else:
        base_opp = 30
        
    # Add variance
    variance = random.uniform(-5, 15)
    opposition_pct = min(base_opp + variance, 95)
    
    volume = random.randint(120, 800)
    
    # Realistic sample tweets
    samples = [
        f"Totally against {clause}, this destroys gig economy!",
        f"Why is the govt pushing {clause}? It hurts drivers.",
        f"{clause} needs serious amendments before passing.",
        f"If {clause} passes, I'm quitting Swiggy.",
        f"Does the ministry even understand {clause} impact?"
    ]
    
    # Pick 3 random samples
    selected_samples = random.sample(samples, 3)

    trend = "spiking" if opposition_pct > 65 else "rising" if opposition_pct > 50 else "stable"
    
    return {
        "clause": clause,
        "opposition_pct": round(opposition_pct, 1),
        "volume_6h": volume,
        "trend": trend,
        "sample_negative": selected_samples
    }
