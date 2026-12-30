import os
import sys

# Ensure backend path is in sys.path
backend_path = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, backend_path)

from backend.agents.policy_agent import run_agent

print("\n--- TEST 1: 'yo' ---")
# Reset logging config to avoid spam if needed or just let it print
result1 = run_agent("yo")
print(f"Final Response: {result1['final_response']}")
print(f"Clause: {result1['clause']}")
print(f"URL: {result1['cabinet_note_url']}")

print("\n--- TEST 2: 'random gibberish' ---")
result2 = run_agent("I want a burger from McDonalds")
print(f"Final Response: {result2['final_response']}")
print(f"Clause: {result2['clause']}")
print(f"URL: {result2['cabinet_note_url']}")

print("\n--- TEST 3: 'Aadhaar policy is broken' ---")
result3 = run_agent("Aadhaar policy is broken")
print(f"Clause: {result3['clause']}")
print(f"URL: {result3['cabinet_note_url']}")
