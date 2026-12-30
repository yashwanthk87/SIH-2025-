import pytest
import sys
import os

# Add backend to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

from agents.policy_agent import run_agent

def test_menu_card_detection():
    """Test that menu card is shown for list requests"""
    test_cases = [
        "list all clauses",
        "hello",
        "what are the options"
    ]
    
    for input_text in test_cases:
        result = run_agent(input_text)
        response = result["final_response"]
        
        # Menu card should contain clause references
        assert "C4A" in response or "C7B" in response or "C9C" in response, \
            f"Menu card not detected for input: '{input_text}'"
        print(f"✅ PASS: Menu card detected for '{input_text}'")

def test_deflection_logic():
    """Test that off-topic queries are deflected"""
    result = run_agent("weather")
    response = result["final_response"]
    
    # Should contain policy redirection
    assert any(keyword in response.lower() for keyword in ["policy", "clause", "c4a", "c7b", "c9c"]), \
        "Deflection to policy topics not detected"
    print("✅ PASS: Deflection logic works")

def test_policy_response():
    """Test that policy-related inputs get proper analysis"""
    result = run_agent("threshold too high")
    
    assert result["intent"] in ["policy", "mixed"], \
        f"Intent should be policy or mixed, got: {result['intent']}"
    assert result["clause"] != "N/A", "Clause should be extracted"
    
    # Should have multiple lines in response (3-part format)
    response = result["final_response"]
    lines = response.split('\n')
    assert len(lines) >= 3, "Response should have multiple lines (3-part format)"
    print("✅ PASS: Policy response has proper structure")

def test_sentiment_analysis():
    """Test sentiment analysis"""
    result = run_agent("The policy is unfair and terrible")
    
    assert "sentiment" in result
    assert result["sentiment"]["label"] == "NEGATIVE"
    print("✅ PASS: Sentiment analysis works")

if __name__ == "__main__":
    pytest.main([__file__, "-v"])
