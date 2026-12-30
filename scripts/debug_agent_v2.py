
import sys
import os

# Add project root to path
sys.path.append(os.getcwd())

from backend.agents.policy_agent import run_agent
import logging

# Configure logging to show info
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')

def test_agent():
    input_text = "The platform is not paying us enough for petrol prices are too high."
    print(f"\n--- Testing Agent with Input: '{input_text}' ---")
    
    try:
        result = run_agent(input_text)
        print("\n--- Result ---")
        print(f"Clause: {result.get('clause')}")
        print(f"Enhanced Text: {result.get('enhanced')}")
        print(f"Score: {result.get('score')}")
        
        if result.get('enhanced') == input_text:
             print("\n[FAILURE] Enhanced text matches input text. Enhancement failed (Fallback triggered).")
        else:
             print("\n[SUCCESS] Comment was enhanced.")
             
    except Exception as e:
        print(f"\n[CRITICAL ERROR] Agent crashed: {e}")

if __name__ == "__main__":
    test_agent()
