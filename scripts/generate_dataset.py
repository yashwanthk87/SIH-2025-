#!/usr/bin/env python3
"""
Generate 5000+ multilingual structured comments for 108 policies.
Output: data/arcana_5k_dataset.json
"""

import json
import random
import uuid
from datetime import datetime, timedelta
from pathlib import Path

# Load existing policies
POLICIES_PATH = Path(__file__).parent.parent / "data" / "policy_dataset" / "policies.json"
OUTPUT_PATH = Path(__file__).parent.parent / "data" / "arcana_5k_dataset.json"

# Stakeholder types
STAKEHOLDER_TYPES = [
    "Industry Body", "Individual Citizen", "NGO / Civil Society", 
    "Small Business", "Healthcare Provider", "Legal Professional",
    "Academic Institution", "Trade Union", "Government Official",
    "Consumer Group", "Environmental Activist", "Tech Company"
]

# Sentiments with weights
SENTIMENTS = [("positive", 0.25), ("negative", 0.45), ("neutral", 0.30)]

# Rage levels with weights
RAGE_LEVELS = [("low", 0.35), ("medium", 0.35), ("high", 0.20), ("critical", 0.10)]

# Languages with weights (focus on Indian languages + English)
LANGUAGES = [("en", 0.50), ("hi", 0.30), ("ta", 0.10), ("te", 0.10)]

# Indian states/regions
REGIONS = [
    "Maharashtra", "Karnataka", "Tamil Nadu", "Delhi", "Gujarat", 
    "Uttar Pradesh", "West Bengal", "Telangana", "Kerala", "Rajasthan",
    "Madhya Pradesh", "Punjab", "Haryana", "Bihar", "Andhra Pradesh"
]

# Policy sections/aspects
ASPECTS = [
    "Compliance Timeline", "Penalty Provisions", "Reporting Requirements",
    "Consumer Protection", "Data Privacy", "Digital Infrastructure",
    "Appeals Process", "Exemptions", "Implementation", "Enforcement",
    "Director Liability", "Grievance Redressal", "Transparency"
]

# Template comments by sentiment and language
COMMENT_TEMPLATES = {
    "en": {
        "positive": [
            "I strongly support {policy_name} as it addresses long-standing issues in {aspect}. This is a much-needed reform.",
            "The provisions regarding {aspect} in {policy_name} are well-designed and will benefit stakeholders.",
            "As a {stakeholder}, I welcome the {aspect} framework. Clear and practical implementation guidelines.",
            "Excellent policy direction. The {aspect} provisions strike the right balance between regulation and growth.",
            "{policy_name} is a landmark reform. The {aspect} clauses are particularly progressive.",
        ],
        "negative": [
            "The {aspect} provisions in {policy_name} are fundamentally unworkable. We need immediate revision.",
            "As a {stakeholder}, I am deeply concerned about {aspect}. This will devastate our sector.",
            "The timeline for {aspect} compliance is completely unrealistic. {policy_name} needs major amendments.",
            "{policy_name} fails to address ground realities. The {aspect} requirements are excessive.",
            "We strongly oppose the {aspect} framework. It creates undue burden without clear benefits.",
        ],
        "neutral": [
            "The {aspect} provisions in {policy_name} require clarification. More guidance is needed.",
            "While {policy_name} has merit, the {aspect} section needs refinement before implementation.",
            "As a {stakeholder}, I have mixed views on {aspect}. Some provisions are good, others need work.",
            "The intent behind {aspect} is good, but practical implementation details are missing.",
            "{policy_name} takes a reasonable approach to {aspect}, though certain ambiguities remain.",
        ],
    },
    "hi": {
        "positive": [
            "{policy_name} में {aspect} के प्रावधान बहुत अच्छे हैं। यह सुधार जरूरी था।",
            "मैं {aspect} नीति का पूर्ण समर्थन करता हूं। यह जनता के हित में है।",
            "एक {stakeholder} के रूप में, {aspect} फ्रेमवर्क स्वागत योग्य है।",
            "{policy_name} एक ऐतिहासिक सुधार है। {aspect} धाराएं प्रगतिशील हैं।",
        ],
        "negative": [
            "{aspect} के प्रावधान व्यावहारिक नहीं हैं। तुरंत संशोधन की जरूरत है।",
            "मैं {aspect} से गहरी चिंता में हूं। यह हमारे क्षेत्र को नष्ट कर देगा।",
            "{policy_name} जमीनी हकीकत से दूर है। {aspect} आवश्यकताएं अत्यधिक हैं।",
            "हम {aspect} फ्रेमवर्क का कड़ा विरोध करते हैं। यह अनुचित बोझ डालता है।",
        ],
        "neutral": [
            "{aspect} प्रावधानों को स्पष्टीकरण की जरूरत है। अधिक मार्गदर्शन चाहिए।",
            "{policy_name} में योग्यता है, लेकिन {aspect} अनुभाग को परिष्कृत करना होगा।",
            "{aspect} का इरादा अच्छा है, लेकिन व्यावहारिक विवरण गायब हैं।",
        ],
    },
    "ta": {
        "positive": [
            "{policy_name} இல் {aspect} விதிகள் மிகவும் நல்லது. இந்த சீர்திருத்தம் அவசியமானது.",
            "ஒரு {stakeholder} ஆக, {aspect} கட்டமைப்பை வரவேற்கிறேன்.",
            "{policy_name} ஒரு மைல்கல் சீர்திருத்தம். {aspect} பிரிவுகள் முற்போக்கானவை.",
        ],
        "negative": [
            "{aspect} விதிகள் நடைமுறையில் சாத்தியமில்லை. உடனடி திருத்தம் தேவை.",
            "{policy_name} நிலஅதிகாரத்தை புறக்கணிக்கிறது. {aspect} தேவைகள் அதிகமானவை.",
            "நாங்கள் {aspect} கட்டமைப்பை கடுமையாக எதிர்க்கிறோம்.",
        ],
        "neutral": [
            "{aspect} விதிகளுக்கு தெளிவுபடுத்தல் தேவை. கூடுதல் வழிகாட்டுதல் வேண்டும்.",
            "{policy_name} தகுதியானது, ஆனால் {aspect} பிரிவு மேம்படுத்தப்பட வேண்டும்.",
        ],
    },
    "te": {
        "positive": [
            "{policy_name}లో {aspect} నిబంధనలు చాలా మంచివి. ఈ సంస్కరణ అవసరం.",
            "ఒక {stakeholder}గా, {aspect} ఫ్రేమ్‌వర్క్‌ను స్వాగతిస్తున్నాను.",
            "{policy_name} ఒక మైలురాయి సంస్కరణ. {aspect} సెక్షన్లు ప్రగతిశీలమైనవి.",
        ],
        "negative": [
            "{aspect} నిబంధనలు ఆచరణీయం కాదు. తక్షణ సవరణ అవసరం.",
            "{policy_name} నేల వాస్తవాలను పట్టించుకోలేదు. {aspect} అవసరాలు అధికం.",
            "మేము {aspect} ఫ్రేమ్‌వర్క్‌ను తీవ్రంగా వ్యతిరేకిస్తున్నాము.",
        ],
        "neutral": [
            "{aspect} నిబంధనలకు వివరణ అవసరం. మరిన్ని మార్గదర్శకాలు కావాలి.",
            "{policy_name} అర్హత కలిగి ఉంది, కానీ {aspect} విభాగం మెరుగుపరచాలి.",
        ],
    },
}

# Rage phrases by level
RAGE_PHRASES = {
    "low": [],
    "medium": [
        "needs improvement", "should reconsider", "creating challenges",
        "causing concern", "requires attention"
    ],
    "high": [
        "completely unworkable", "devastating impact", "strongly oppose",
        "fundamentally flawed", "immediate revision needed", "unacceptable burden"
    ],
    "critical": [
        "legal challenge imminent", "will shut down operations", "existential threat",
        "constitutional concerns", "criminal liability risk", "mass protests expected",
        "non-compliance inevitable", "sector will collapse"
    ],
}

# Section references based on aspect
SECTION_REFS = {
    "Compliance Timeline": ["Section 14(2)", "Section 14(3)", "Section 15"],
    "Penalty Provisions": ["Section 23", "Section 23(1)", "Section 24"],
    "Reporting Requirements": ["Section 8", "Section 8(1)", "Section 9"],
    "Consumer Protection": ["Sections 42-47", "Section 42", "Section 45"],
    "Data Privacy": ["Section 52", "Section 52(1)", "Section 53"],
    "Digital Infrastructure": ["Section 52", "Section 55", "Section 56"],
    "Appeals Process": ["Section 67", "Section 67(1)", "Section 68"],
    "Exemptions": ["Section 12", "Section 12(a)", "Section 13"],
    "Implementation": ["Section 14", "Section 14(1)", "Section 16"],
    "Enforcement": ["Section 23", "Section 25", "Section 26"],
    "Director Liability": ["Section 31(4)", "Section 31", "Section 32"],
    "Grievance Redressal": ["Section 45", "Section 46", "Section 47"],
    "Transparency": ["Section 7", "Section 7(b)", "Section 8"],
}


def weighted_choice(options):
    """Select from weighted options list of (value, weight) tuples."""
    values, weights = zip(*options)
    return random.choices(values, weights=weights, k=1)[0]


def generate_comment(policy: dict, comment_num: int) -> dict:
    """Generate a single structured comment for a policy."""
    
    language = weighted_choice(LANGUAGES)
    sentiment = weighted_choice(SENTIMENTS)
    rage_level = weighted_choice(RAGE_LEVELS)
    stakeholder_type = random.choice(STAKEHOLDER_TYPES)
    aspect = random.choice(ASPECTS)
    region = random.choice(REGIONS)
    
    # Get template
    lang_templates = COMMENT_TEMPLATES.get(language, COMMENT_TEMPLATES["en"])
    templates = lang_templates.get(sentiment, lang_templates["neutral"])
    template = random.choice(templates)
    
    # Generate comment text
    comment_text = template.format(
        policy_name=policy["policy_name"],
        aspect=aspect,
        stakeholder=stakeholder_type.lower()
    )
    
    # Add extra sentences for longer comments
    if random.random() > 0.4:
        extras = {
            "en": ["Immediate attention is required.", "We hope for a positive response.", 
                   "Stakeholder consultations are essential.", "Phased implementation would help."],
            "hi": ["तत्काल ध्यान देने की जरूरत है।", "सकारात्मक प्रतिक्रिया की आशा है।"],
            "ta": ["உடனடி கவனம் தேவை.", "நேர்மறையான பதிலை எதிர்பார்க்கிறோம்."],
            "te": ["తక్షణ శ్రద్ధ అవసరం.", "సానుకూల ప్రతిస్పందన ఆశిస్తున్నాము."],
        }
        comment_text += " " + random.choice(extras.get(language, extras["en"]))
    
    # Calculate risk score based on sentiment and rage
    base_risk = {"positive": 15, "neutral": 40, "negative": 70}[sentiment]
    rage_modifier = {"low": 0, "medium": 10, "high": 20, "critical": 25}[rage_level]
    risk_score = min(100, base_risk + rage_modifier + random.randint(-10, 10))
    
    # Generate submission date in last 90 days
    days_ago = random.randint(0, 90)
    submitted_at = (datetime.now() - timedelta(days=days_ago)).isoformat() + "Z"
    
    # Get rage phrases
    rage_phrases = random.sample(
        RAGE_PHRASES[rage_level], 
        min(len(RAGE_PHRASES[rage_level]), random.randint(0, 3))
    ) if rage_level in ["high", "critical"] else []
    
    # Section reference
    section_ref = random.choice(SECTION_REFS.get(aspect, ["Section 14(2)"]))
    
    return {
        "comment_id": f"C-{comment_num:05d}",
        "policy_id": policy["policy_id"],
        "policy_name": policy["policy_name"],
        "region": region,
        "year": policy["year"],
        "section_reference": section_ref,
        "comment_text": comment_text,
        "stakeholder_type": stakeholder_type,
        "sentiment": sentiment,
        "rage_level": rage_level,
        "rage_phrases": rage_phrases,
        "risk_score": risk_score,
        "aspect": aspect,
        "language": language,
        "submitted_at": submitted_at,
        "word_count": len(comment_text.split()),
        "synthetic": True,
    }


def main():
    # Load policies
    with open(POLICIES_PATH, "r", encoding="utf-8") as f:
        policies = json.load(f)
    
    print(f"Loaded {len(policies)} policies")
    
    # Generate comments
    comments = []
    comment_num = 1
    target_count = 5200  # Generate 5200 comments
    
    # Distribute comments - some policies get more comments
    high_priority_policies = ["P0026", "P0001", "P0057", "P0007", "P0018", "P0019"]  # Labour, Aadhaar, GDPR, Consumer, NEP, RTE
    
    for policy in policies:
        # More comments for high-priority policies
        if policy["policy_id"] in high_priority_policies:
            num_comments = random.randint(80, 120)
        else:
            num_comments = random.randint(35, 55)
        
        for _ in range(num_comments):
            if comment_num > target_count:
                break
            comment = generate_comment(policy, comment_num)
            comments.append(comment)
            comment_num += 1
        
        if comment_num > target_count:
            break
    
    # If we need more comments, add to random policies
    while len(comments) < target_count:
        policy = random.choice(policies)
        comment = generate_comment(policy, comment_num)
        comments.append(comment)
        comment_num += 1
    
    # Shuffle to mix policies
    random.shuffle(comments)
    
    # Re-number comments after shuffle
    for i, comment in enumerate(comments, 1):
        comment["comment_id"] = f"C-{i:05d}"
    
    # Save dataset
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(comments, f, ensure_ascii=False, indent=2)
    
    # Print stats
    print(f"\n✅ Generated {len(comments)} comments")
    print(f"📁 Saved to: {OUTPUT_PATH}")
    
    # Language distribution
    lang_counts = {}
    for c in comments:
        lang_counts[c["language"]] = lang_counts.get(c["language"], 0) + 1
    print(f"\n📊 Language distribution: {lang_counts}")
    
    # Sentiment distribution
    sent_counts = {}
    for c in comments:
        sent_counts[c["sentiment"]] = sent_counts.get(c["sentiment"], 0) + 1
    print(f"📊 Sentiment distribution: {sent_counts}")
    
    # Rage level distribution
    rage_counts = {}
    for c in comments:
        rage_counts[c["rage_level"]] = rage_counts.get(c["rage_level"], 0) + 1
    print(f"📊 Rage level distribution: {rage_counts}")


if __name__ == "__main__":
    main()
