"""
SSE (Server-Sent Events) module for real-time broadcasting.
Manages active client connections and broadcasts new comments to all dashboards.
"""
import asyncio
import json
from typing import List
from asyncio import Queue

# List of active SSE client queues
active_clients: List[Queue] = []


async def broadcast_new_comment(comment_data: dict):
    """
    Broadcast a new comment to all connected dashboard clients.
    
    Args:
        comment_data: Dictionary containing comment details to broadcast
    """
    # Iterate over a copy of the list to safely modify during iteration
    for queue in active_clients[:]:
        try:
            await queue.put(json.dumps(comment_data))
        except Exception:
            # Client disconnected, will be removed when their event loop ends
            pass
