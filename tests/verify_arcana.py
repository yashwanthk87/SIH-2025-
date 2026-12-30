import sys
import os

# Add backend to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

from agents.policy_agent import run_agent

def test_arcana():
    test_cases = [
        ("list all clauses", "Menu Card"),
        ("hello", "Menu Card"),
        ("weather", "Deflection + Menu Card"),
        ("threshold too high", "3-Part Response"),
    ]

    print("=== STARTING ARCANA VERIFICATION ===\n")

    for input_text, expected_type in test_cases:
        print(f"Input: '{input_text}'")
        print(f"Expected: {expected_type}")
        
        try:
            result = run_agent(input_text)
            response = result["final_response"]
            print(f"Actual Response:\n{response}\n")
            
            if expected_type == "Menu Card":
                if "Clause C4A" in response and "Clause C9C" in response:
                    print("✅ PASS: Menu Card detected.")
                else:
                    print("❌ FAIL: Menu Card NOT detected.")
            
            elif expected_type == "Deflection + Menu Card":
                if "I am ARCANA" in response and "Clause C4A" in response:
                    print("✅ PASS: Deflection + Menu Card detected.")
                else:
                    print("❌ FAIL: Deflection + Menu Card NOT detected.")

            elif expected_type == "3-Part Response":
                # Check for the 3 parts roughly
                lines = response.split('\n')
                if len(lines) >= 3:
                     print("✅ PASS: Response has multiple lines (likely 3-part).")
                else:
                     print("⚠️ WARNING: Response might not be 3-part. Check manually.")

        except Exception as e:
            print(f"❌ ERROR: {e}")
        
        print("-" * 30)

if __name__ == "__main__":
    test_arcana()
