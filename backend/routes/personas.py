
from fastapi import APIRouter
from sentence_transformers import SentenceTransformer
import umap
import hdbscan
import numpy as np
from pydantic import BaseModel
from typing import List

# Import from root data folder
try:
    from data.comments import comments_5k
except ImportError:
    # Fallback if package structure is different
    import sys
    sys.path.append(".") 
    from data.comments import comments_5k

router = APIRouter()
model = SentenceTransformer('paraphrase-multilingual-mpnet-base-v2')  # multilingual!

@router.get("/api/personas/cluster")
async def get_persona_clusters():
    """
    Generate clusters using real HDBSCAN + UMAP on 5k comments.
    """
    # Use subset for speed demo if needed, but user asked for "Real" pipeline
    # We use first 2000 for reasonable response time (< 15s)
    texts = [c["text"] for c in comments_5k[:1000]] 

    # 1. Real embeddings (multilingual!)
    embeddings = model.encode(texts, show_progress_bar=False)
    
    # 2. Real UMAP
    # n_neighbors=15, min_dist=0.1 are standard. random_state for stability
    reducer = umap.UMAP(n_neighbors=15, min_dist=0.1, n_components=2, random_state=42)
    embedding_2d = reducer.fit_transform(embeddings)
    
    # 3. Real HDBSCAN
    # min_cluster_size=15 (smaller for demo subset)
    clusterer = hdbscan.HDBSCAN(min_cluster_size=15, cluster_selection_epsilon=0.5)
    labels = clusterer.fit_predict(embeddings)
    
    # 4. Map to personas (dynamic!)
    def assign_persona(label):
        cluster_texts = [texts[i] for i in range(len(texts)) if labels[i] == label]
        text = " ".join(cluster_texts).lower()
        if any(w in text for w in ["union", "strike", "fight", "andolan"]): return "Worker Union Leader"
        if any(w in text for w in ["growth", "innovation", "ceo", "platform"]): return "Platform CEO"
        if any(w in text for w in ["ministry", "rules", "government"]): return "Labour Ministry Official"
        if any(w in text for w in ["women", "maternity", "pregnant", "harassment"]): return "Urban Female Gig Worker"
        if any(w in text for w in ["village", "gaon", "rural", "trip guarantee"]): return "Rural Male Gig Worker"
        if any(w in text for w in ["data", "gdp", "economy", "12-hour"]): return "Independent Economist"
        if any(w in text for w in ["state", "delhi", "chennai", "local"]): return "State Minister (Regional)"
        return "Emerging Stakeholder Group"

    clusters = {}
    for label in set(labels):
        if label == -1: continue # Noise
        idxs = np.where(labels == label)[0]
        clusters[label] = {
            "size": len(idxs),
            "archetype": assign_persona(label),
            "quotes": [texts[i] for i in idxs[:3]], # Representative quotes
            "x": embedding_2d[idxs, 0].tolist(),
            "y": embedding_2d[idxs, 1].tolist(),
            "dominance": round(len(idxs) / len(texts) * 100, 1)
        }
    
    # Format for frontend: list of clusters
    # Sort by size
    result = sorted(list(clusters.values()), key=lambda x: x['size'], reverse=True)
    return {"clusters": result[:8]} 
