# verify_debate.py
import requests
import json
import time

def test_debate():
    url = "http://127.0.0.1:8000/api/simulate_debate"
    payload = {
        "clause": "C4A",
        "proposal": "Reduce threshold from 20 to 12 hours"
    }
    
    print(f"Sending request to {url}...")
    start_time = time.time()
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        
        print(f"\n✅ Success! Response received in {time.time() - start_time:.2f}s")
        print("\n--- Recommendation ---")
        print(data["recommendation"])
        
        print("\n--- Debate Log (First 3 rounds) ---")
        for log in data["log"][:3]:
            print(f"[{log['speaker']}]: {log['message'][:100]}...")
            
    except Exception as e:
        print(f"❌ Error: {e}")
        if hasattr(e, 'response') and e.response:
            print(f"Response text: {e.response.text}")

if __name__ == "__main__":
    test_debate()
