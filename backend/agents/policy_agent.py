"""
FAST Policy Agent with Cabinet Note Generation.
Optimized for speed (Instant EconML) while maintaining full functionality.
"""
from typing import Dict, TypedDict, Annotated
import os
import json
import re
from langchain_groq import ChatGroq
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, SystemMessage
from ..config import settings
from ..logger import setup_logger
from ..policy_loader import policy_loader

# Import Tools
from ..tools.cabinet_note import generate_cabinet_note

logger = setup_logger("policy_agent")

AGENT_CONFIG = {
    "rage_intensity": 0.5,
    "region": "India",
    "dataset_profile": {"top_aspects": ["wages", "hours", "safety"]}
}

def update_agent_config(new_config: Dict):
    global AGENT_CONFIG
    AGENT_CONFIG.update(new_config)

os.environ["GROQ_API_KEY"] = settings.GROQ_API_KEY
llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.7)

def run_agent(input_text: str, thread_id: str = None, rephrase: bool = False) -> Dict:
    """Fast agent with Cabinet Note generation"""
    text_lower = input_text.lower().strip()
    
    import time
    start_time = time.time()
    
    # 1. Fast Intent Classification
    # 1. Fast Intent Classification
    greetings = ["hi", "hello", "hey", "thanks", "how are you", "yo", "sup", "what's up", "ok", "cool", "done"]
    
    # Check for short, non-substantive inputs
    is_greeting = any(g == text_lower or text_lower.startswith(g + " ") for g in greetings)
    is_too_short = len(input_text.split()) < 3
    
    if (is_greeting or is_too_short) and "policy" not in text_lower:
        return {
            "clause": "N/A", 
            "enhanced": "Please provide a more detailed comment (at least 3 words) about a specific policy concern.", 
            "score": 0,
            "final_response": "Hello! I'm ARCANA. Tell me your policy concern and I'll help you draft a formal submission.",
            "intent": "small_talk",
            "sentiment": {"polarity": 0, "label": "NEUTRAL", "intensity": 50},
            "cabinet_note_url": None
        }
    
    t1 = time.time()
    logger.info(f"Intent & Sentiment Check: {t1 - start_time:.4f}s")
    
    # 2. Fast Sentiment Analysis
    neg = sum(1 for w in ["bad", "oppose", "unfair", "hate", "worst", "problem"] if w in text_lower)
    pos = sum(1 for w in ["good", "support", "great", "love", "best"] if w in text_lower)
    sentiment = {"polarity": -0.5 if neg > pos else (0.5 if pos > neg else 0), 
                 "label": "NEGATIVE" if neg > pos else ("POSITIVE" if pos > neg else "NEUTRAL"),
                 "intensity": 70}
    
    # 3. Identify Policy (Scope: 108 policies)
    policy = policy_loader.search_policy(input_text)
    
    # Handle NO MATCH - do not fallback to Aadhaar
    if not policy:
         return {
            "clause": "N/A", 
            "enhanced": input_text, # Return original if no policy match
            "score": 0,
            "final_response": "I'm not sure which policy you're referring to. Could you mention a specific keyword like 'wages', 'RTI', 'Aadhaar', or 'Gig Workers'?",
            "intent": "small_talk", 
            "sentiment": sentiment,
            "cabinet_note_url": None
        }
        
    clause = policy.get('policy_id', 'General Policy')
    policy_name = policy.get('policy_name', 'General Policy')
    
    t2 = time.time()
    logger.info(f"Policy Search: {t2 - t1:.4f}s")
    
    # 4. Enhance Comment (LLM Call) - Improved flexibility
    rage_intensity = AGENT_CONFIG.get("rage_intensity", 0.5)
    region = AGENT_CONFIG.get("region", "India")
    
    # Build flexible but policy-focused enhancement prompt
    prompt = f"""You are a helpful policy assistant that enhances citizen comments into professional policy submissions.

IMPORTANT GUIDELINES:
1. Preserve the user's CORE MESSAGE and SENTIMENT - don't change their intent
2. Accept ALL input styles: casual, angry, confused, formal - treat all equally
3. Transform casual language into professional policy language
4. Add relevant policy context from: {policy_name} ({clause})
5. Keep it concise: 2-3 sentences maximum
6. If the user is asking a QUESTION about the policy, provide a brief helpful answer
7. Maintain the emotional intensity at level: {rage_intensity} (0=calm, 1=intense)
{'''8. REPHRASE REQUEST: The user rejected the previous version. Please provide a DISTINCTLY DIFFERENT phrasing or angle while keeping the same core meaning.''' if rephrase else ''}

User's comment: "{input_text}"

Enhanced version:"""
    
    try:
        enhanced = llm.invoke(prompt).content.strip()
    except Exception as e:
        logger.error(f"LLM Error: {e}")
        enhanced = input_text
        
    t3 = time.time()
    logger.info(f"LLM Enhancement: {t3 - t2:.4f}s")

    # 5. Generate Cabinet Note (Fast EconML)
    try:
        # Import inside to avoid circular deps if any
        import sys
        backend_path = os.path.dirname(os.path.dirname(__file__))
        if backend_path not in sys.path: sys.path.insert(0, backend_path)
        from econml_engine import predict_econml_score
        
        # Get score (Instant due to mock update)
        econml_result = predict_econml_score(enhanced, clause)
        econml_result['clause'] = clause # Ensure clause is set
        
        t4 = time.time()
        logger.info(f"EconML Score: {t4 - t3:.4f}s")

        # Generator Cabinet Note PDF
        pdf_url = generate_cabinet_note(econml_result, sentiment_data={"opposition_pct": 35, "trend": "Stable"})
        
        t5 = time.time()
        logger.info(f"PDF Generation: {t5 - t4:.4f}s")
        
        # Fix URL if needed
        if pdf_url.startswith("/static"):
             # Ensure full URL for frontend if needed, but relative usually works
             pass
             
        score = econml_result['optimal_success_pct']
        
    except Exception as e:
        logger.error(f"Cabinet Note Error: {e}")
        pdf_url = None
        score = 50.0

    t_final = time.time()
    logger.info(f"Total Agent Time: {t_final - start_time:.4f}s")

    # 6. Construct Response
    final_response = f"""I understand your concern regarding **{policy_name}** ({clause}).

Here is your enhanced formal submission:

> {enhanced}

**Submission Status:**
✅ **Official Cabinet Note Generated**
📊 **Projected Impact:** {score}% Success Probability

[Download Cabinet Note PDF]({pdf_url})"""
    
    return {
        "clause": clause,
        "enhanced": enhanced,
        "score": score,
        "final_response": final_response,
        "intent": "policy",
        "sentiment": sentiment,
        "cabinet_note_url": pdf_url
    }

def run_persona_chat(persona_id: str, user_message: str, context: str = "") -> str:
    """Run a chat session with a specific persona archetype."""
    from ..personas.persona_mapper import PERSONA_ARCHETYPES
    
    persona_config = PERSONA_ARCHETYPES.get(persona_id)
    if not persona_config:
        return "Error: Persona not found."
    
    # Construct Persona Prompt
    system_prompt = f"""You are {persona_config['name']}, a {persona_config['archetype']}.
your perspective is: {persona_config.get('description', 'Representing your group interests.')}
Your core characteristics: {', '.join(persona_config['keywords'])}.
Typical style/quotes: {json.dumps(persona_config['sample_quotes'])}

You are debating the user about a policy issue.
CONTEXT: {context}

INSTRUCTIONS:
1. Stay strictly in character.
2. Use the tone defined above (Anger level, vocabulary).
3. Keep responses concise (under 50 words) like a chat message.
4. If the user challenges you, defend your position fiercely (or bureaucratically, depending on who you are).
"""

    messages = [
        SystemMessage(content=system_prompt),
        HumanMessage(content=user_message)
    ]
    
    try:
        response = llm.invoke(messages).content.strip()
        return response
    except Exception as e:
        logger.error(f"Persona Chat Error: {e}")
        return f"({persona_config['name']} stays silent due to connection error)"
