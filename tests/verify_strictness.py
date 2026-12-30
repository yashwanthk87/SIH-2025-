import sys
import os

# Add project root to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

try:
    from backend.agents.policy_agent import run_agent
except ImportError as e:
    print(f"Import Error: {e}")
    sys.exit(1)

def test_strictness():
    print("Testing Strictness...")
    
    # Test 1: Off-topic
    off_topic = "Who won the cricket match yesterday?"
    print(f"\nUser: {off_topic}")
    try:
        response = run_agent(off_topic)
        print(f"Agent: {response['final_response']}")
    except Exception as e:
        print(f"Execution Error: {e}")

    # Test 2: Greeting
    greeting = "Hello"
    print(f"\nUser: {greeting}")
    try:
        response = run_agent(greeting)
        print(f"Agent: {response['final_response']}")
    except Exception as e:
        print(f"Execution Error: {e}")

    # Test 3: Policy
    policy_q = "I think the wages are too low"
    print(f"\nUser: {policy_q}")
    try:
        response = run_agent(policy_q)
        print(f"Agent: {response['final_response']}")
    except Exception as e:
        print(f"Execution Error: {e}")

if __name__ == "__main__":
    test_strictness()
