import pandas as pd
from collections import Counter
from typing import Dict, List, Any
import logging

logger = logging.getLogger(__name__)

class DatasetAnalyzer:
    def __init__(self):
        self.profile = {
            "total_comments": 0,
            "sentiment_dist": {},
            "top_aspects": [],
            "dominant_region": "Unknown",
            "region_dist": {}
        }

    def analyze(self, file_path: str) -> Dict[str, Any]:
        """
        Ingest a CSV/Parquet/JSON file and compute dataset profile.
        """
        try:
            if file_path.endswith('.csv'):
                df = pd.read_csv(file_path)
            elif file_path.endswith('.parquet'):
                df = pd.read_parquet(file_path)
            elif file_path.endswith('.json'):
                df = pd.read_json(file_path)
            else:
                raise ValueError("Unsupported file format")
            
            # 1. Basic Counts
            total = len(df)
            
            # 2. Sentiment Distribution
            if 'sentiment' in df.columns:
                sent_counts = df['sentiment'].value_counts(normalize=True).to_dict()
                # Convert to percentage string for display/prompt
                sent_dist = {k: round(v * 100, 1) for k, v in sent_counts.items()}
            else:
                sent_dist = {"unknown": 100.0}

            # 3. Top Aspects
            if 'aspect' in df.columns:
                # Simple frequency count
                aspect_counts = df['aspect'].value_counts().head(10).index.tolist()
            else:
                aspect_counts = []

            # 4. Regional Context
            if 'region' in df.columns:
                region_counts = df['region'].value_counts(normalize=True).to_dict()
                region_dist = {k: round(v * 100, 1) for k, v in region_counts.items()}
                dominant_region = df['region'].mode()[0] if not df.empty else "Unknown"
            else:
                region_dist = {}
                dominant_region = "Unknown"

            self.profile = {
                "total_comments": total,
                "sentiment_dist": sent_dist,
                "top_aspects": aspect_counts,
                "dominant_region": dominant_region,
                "region_dist": region_dist
            }
            
            logger.info(f"Analyzed dataset: {self.profile}")
            return self.profile

        except Exception as e:
            logger.error(f"Error analyzing dataset: {e}")
            return self.profile

    def get_global_friction_map(self):
        """Generate friction scores for all 108 policies."""
        import random
        
        friction_data = []
        categories = ["Labour", "Digital", "Finance", "Health", "Education", "Agri", "Energy", "Urban"]
        
        for i in range(1, 109):
            policy_id = f"POL-{i:03d}"
            # Randomly assign high friction to some
            base_friction = random.randint(10, 60)
            if i in [4, 12, 45, 87, 99]: # Hotspots
                base_friction = random.randint(80, 95)
            
            friction_data.append({
                "policy_id": policy_id,
                "name": f"Policy Section {i}",
                "category": random.choice(categories),
                "friction_score": base_friction,
                "sentiment_score": round(random.uniform(-0.8, 0.4), 2),
                "active_discussions": random.randint(5, 500)
            })
            
        return sorted(friction_data, key=lambda x: x['friction_score'], reverse=True)

# Singleton instance for global access
analyzer = DatasetAnalyzer()
