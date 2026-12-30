import requests
import json
import time

BASE_URL = "http://localhost:8000/api"
DATASET_PATH = "/Users/krishnapriyakoppolu/Desktop/AGENT/data/policy_dataset/comments.csv"

def print_response(title, response):
    print(f"\n=== {title} ===")
    if response.status_code == 200:
        try:
            print(json.dumps(response.json(), indent=2))
        except:
            print(response.text)
    else:
        print(f"Error {response.status_code}: {response.text}")

def run_verification():
    print("Starting Verification...")

    # 1. Ingest Dataset
    print(f"\n[1] Ingesting Dataset: {DATASET_PATH}")
    resp = requests.post(f"{BASE_URL}/ingest_dataset", json={"file_path": DATASET_PATH})
    print_response("Ingest Result", resp)
    
    if resp.status_code != 200:
        print("Ingestion failed. Aborting.")
        return

    # 2. Test Default Response (Should be India-focused based on dataset)
    print("\n[2] Testing Default Response (India Context)")
    resp = requests.post(f"{BASE_URL}/analyze", json={"text": "I am worried about the new rules."})
    print_response("Default Agent Response", resp)

    # 3. Configure Nuclear Option (Rage=0.95)
    print("\n[3] Configuring Nuclear Option (Rage=0.95)")
    resp = requests.post(f"{BASE_URL}/configure_agent", json={"rage_intensity": 0.95})
    print_response("Config Result", resp)

    # 4. Test Nuclear Response
    print("\n[4] Testing Nuclear Response (Expect 'Visceral Metaphors')")
    resp = requests.post(f"{BASE_URL}/analyze", json={"text": "The policy is unfair to workers."})
    print_response("Nuclear Agent Response", resp)

    # 5. Switch Region to USA
    print("\n[5] Switching Region to USA (Rage=0.8)")
    resp = requests.post(f"{BASE_URL}/configure_agent", json={"region": "USA", "rage_intensity": 0.8})
    print_response("Config Result", resp)

    # 6. Test USA Response
    print("\n[6] Testing USA Response (Expect 'OSHA', 'Corporate' references)")
    resp = requests.post(f"{BASE_URL}/analyze", json={"text": "This hurts small businesses."})
    print_response("USA Agent Response", resp)

if __name__ == "__main__":
    # Ensure server is running first!
    try:
        run_verification()
    except Exception as e:
        print(f"Verification failed: {e}")
        print("Make sure the backend server is running on port 8000.")
