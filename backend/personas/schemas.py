"""
Pydantic schemas for persona clustering system.
"""
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class PersonaQuote(BaseModel):
    """A representative quote from a real comment."""
    text: str
    sentiment: str
    source: str  # anonymized stakeholder type


class ClusterResult(BaseModel):
    """Result of a single cluster from HDBSCAN."""
    cluster_id: int
    size: int  # number of comments in cluster
    size_percentage: float
    centroid_comment: str
    representative_quotes: List[str]
    avg_anger_level: float  # 0-100
    keywords: List[str]


class ClusterPoint(BaseModel):
    """A single point in the UMAP 2D projection."""
    x: float
    y: float
    cluster: str
    color: str
    snippet: str


class Persona(BaseModel):
    """A debate persona elected by clustering."""
    id: str
    name: str
    archetype: str
    color: str  # hex color
    cluster_size: int  # percentage of total comments
    anger_level: int  # 0-100
    top_quotes: List[str]
    elected_by: int  # number of comments that elected this persona
    characteristics: List[str]  # keywords that define this persona


class PersonaGenerationResponse(BaseModel):
    """Response from the persona regeneration endpoint."""
    personas: List[Persona]
    total_comments_analyzed: int
    clusters_found: int
    noise_percentage: float  # comments that didn't fit any cluster
    cluster_visualization: List[ClusterPoint] # NEW: UMAP points
    generated_at: datetime
    algorithm_version: str = "v1.0-demo"


class RegenerateRequest(BaseModel):
    """Request to regenerate personas."""
    comment_limit: Optional[int] = 2000  # last N comments to analyze
    min_cluster_size: Optional[int] = 10  # minimum comments per cluster
