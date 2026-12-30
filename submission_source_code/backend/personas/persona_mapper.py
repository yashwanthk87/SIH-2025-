"""
Persona mapper - maps clusters to real-world archetypes.
Provides demo/mock generation for immediate presentation.
"""
import random
from datetime import datetime
from typing import List, Dict, Any
from .schemas import Persona, PersonaGenerationResponse


# Define the 7 persona archetypes with their detection rules
PERSONA_ARCHETYPES = {
    "union-leader": {
        "name": "Worker Union Leader",
        "archetype": "Highest anger + union/strike keywords",
        "color": "#f87171",  # red-400
        "keywords": ["strike", "union", "fight", "rights", "unfair", "protest", "workers"],
        "sample_quotes": [
            "This creates an impossible burden for small operators. We will be forced to consider legal remedies.",
            "The 90-day timeline completely disregards worker safety concerns.",
            "Draconian penalties will stifle any hope of fair wages for gig workers.",
            "We demand immediate rollback of Section 14(2) provisions."
        ]
    },
    "platform-ceo": {
        "name": "Platform CEO",
        "archetype": "Lowest anger + growth/innovation keywords",
        "color": "#60a5fa",  # blue-400
        "keywords": ["growth", "innovation", "disrupt", "scale", "opportunity", "investment"],
        "sample_quotes": [
            "We support the digital-first approach that will drive innovation.",
            "A phased implementation would allow sustainable growth for all stakeholders.",
            "The gig economy represents 2.3% of GDP and requires balanced regulation.",
            "We propose a collaborative framework that benefits workers and platforms alike."
        ]
    },
    "ministry-official": {
        "name": "Labour Ministry Official",
        "archetype": "Neutral + bureaucratic phrases",
        "color": "#94a3b8",  # slate-400
        "keywords": ["as per rules", "ministry", "procedure", "compliance", "notification", "gazette"],
        "sample_quotes": [
            "As per the existing rules and regulations, a phased approach is recommended.",
            "The Ministry has taken note of all stakeholder concerns.",
            "Standard procedure aligned with global norms will be followed.",
            "A gazette notification will be issued after due deliberation."
        ]
    },
    "urban-female-worker": {
        "name": "Urban Female Gig Worker",
        "archetype": "Women/safety/maternity keywords",
        "color": "#f472b6",  # pink-400
        "keywords": ["women", "safety", "maternity", "harassment", "childcare", "night shift"],
        "sample_quotes": [
            "Night shift provisions completely ignore women's safety concerns.",
            "Maternity benefits are not even mentioned in Section 14.",
            "Sexual harassment redressal mechanism is absent from the draft.",
            "Who will take care of our children if we work 12-hour shifts?"
        ]
    },
    "rural-male-worker": {
        "name": "Rural Gig Worker",
        "archetype": "Tier-3/4 pincodes + village keywords",
        "color": "#fbbf24",  # amber-400
        "keywords": ["gaav", "village", "rural", "किसान", "ग्रामीण", "internet", "connectivity"],
        "sample_quotes": [
            "इस नियम से गांव के लोगों को कोई फायदा नहीं होगा।",
            "Internet connectivity in villages makes digital compliance impossible.",
            "हमारे गाँव में कोई प्लेटफार्म कंपनी नहीं आती, फिर हम कैसे comply करें?",
            "Rural workers are completely ignored in this policy framework."
        ]
    },
    "economist": {
        "name": "Independent Economist",
        "archetype": "Highest data/numbers citations",
        "color": "#34d399",  # emerald-400
        "keywords": ["GDP", "percentage", "data shows", "research", "economic impact", "regression"],
        "sample_quotes": [
            "GDP impact analysis shows 0.3% contraction if penalties remain unchanged.",
            "Cost-benefit ratio of 1.7:1 suggests amendments are economically justified.",
            "Regression models indicate 23% compliance rate at current penalty levels.",
            "The fiscal multiplier effect will be negative without these changes."
        ]
    },
    "state-minister": {
        "name": "State Minister (Regional)",
        "archetype": "Regional political tone",
        "color": "#a78bfa",  # purple-400
        "keywords": ["Tamil", "Telugu", "state rights", "federalism", "regional", "DMK", "AAP"],
        "sample_quotes": [
            "தமிழ்நாட்டில் இது நடைமுறைப்படுத்த சாத்தியமில்லை.",
            "केंद्र सरकार राज्यों की आवाज़ नहीं सुन रही है।",
            "This is against the federal spirit of our Constitution.",
            "State governments must have implementation flexibility."
        ]
    }
}


def generate_mock_cluster_sizes() -> Dict[str, int]:
    """Generate random cluster sizes that sum to 100%."""
    sizes = {}
    remaining = 100
    
    archetypes = list(PERSONA_ARCHETYPES.keys())
    random.shuffle(archetypes)
    
    for i, archetype in enumerate(archetypes):
        if i == len(archetypes) - 1:
            sizes[archetype] = remaining
        else:
            max_size = min(35, remaining - (len(archetypes) - i - 1) * 3)
            min_size = max(3, remaining // (len(archetypes) - i) - 10)
            sizes[archetype] = random.randint(min_size, max_size)
            remaining -= sizes[archetype]
    
    return sizes


def generate_personas(total_comments: int = 2000) -> PersonaGenerationResponse:
    """
    Generate personas with mock clustering data.
    In production, this would run actual ML clustering.
    """
    cluster_sizes = generate_mock_cluster_sizes()
    personas: List[Persona] = []
    
    for archetype_id, config in PERSONA_ARCHETYPES.items():
        cluster_pct = cluster_sizes.get(archetype_id, 10)
        elected_by = int((cluster_pct / 100) * total_comments)
        
        # Anger level based on archetype
        if archetype_id == "union-leader":
            anger = random.randint(80, 100)
        elif archetype_id == "platform-ceo":
            anger = random.randint(10, 30)
        elif archetype_id == "ministry-official":
            anger = random.randint(20, 40)
        elif archetype_id == "urban-female-worker":
            anger = random.randint(55, 85)
        elif archetype_id == "rural-male-worker":
            anger = random.randint(50, 80)
        elif archetype_id == "economist":
            anger = random.randint(15, 35)
        else:  # state-minister
            anger = random.randint(40, 70)
        
        # Select random quotes
        quotes = random.sample(config["sample_quotes"], min(3, len(config["sample_quotes"])))
        
        personas.append(Persona(
            id=archetype_id,
            name=config["name"],
            archetype=config["archetype"],
            color=config["color"],
            cluster_size=cluster_pct,
            anger_level=anger,
            top_quotes=quotes,
            elected_by=elected_by,
            characteristics=config["keywords"][:5]
        ))
    
    # Sort by cluster size descending
    personas.sort(key=lambda p: p.cluster_size, reverse=True)
    
    # Generate mock UMAP visualization points
    visualization_points = []
    
    # Define approximate centroid positions for visual separation
    centroids = {
        "union-leader": (20, 80),     # Top Left
        "platform-ceo": (80, 20),     # Bottom Right
        "ministry-official": (50, 50), # Center
        "urban-female-worker": (30, 60),
        "rural-male-worker": (20, 30),
        "economist": (70, 70),
        "state-minister": (60, 30)
    }
    
    from .schemas import ClusterPoint
    
    # Generate points around centroids
    for persona in personas:
        centroid_x, centroid_y = centroids.get(persona.id, (50, 50))
        
        # Determine number of points to show (downsample large clusters for performant UI)
        num_points = min(persona.elected_by, 50)  # Cap at 50 points per cluster for demo
        
        for _ in range(num_points):
            # Gaussian blur around centroid
            x = max(0, min(100, random.gauss(centroid_x, 8)))
            y = max(0, min(100, random.gauss(centroid_y, 8)))
            
            visualization_points.append(ClusterPoint(
                x=x,
                y=y,
                cluster=persona.name,
                color=persona.color,
                snippet=random.choice(persona.top_quotes) if persona.top_quotes else "..."
            ))
            
    # Add some noise points (grey)
    for _ in range(20):
        visualization_points.append(ClusterPoint(
            x=random.uniform(0, 100),
            y=random.uniform(0, 100),
            cluster="Unclassified Noise",
            color="#e5e7eb", # gray-200
            snippet="Outlier comment..."
        ))
    
    return PersonaGenerationResponse(
        personas=personas,
        total_comments_analyzed=total_comments,
        clusters_found=7,
        noise_percentage=random.uniform(3, 8),
        cluster_visualization=visualization_points,
        generated_at=datetime.now(),
        algorithm_version="v1.0-demo"
    )
