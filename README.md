ARCANA: AI Policy Assistant - Complete Setup Guide

This document walks you through building and running the ARCANA policy analysis system from scratch. Each step explains not just what to do, but why we're doing it and how it connects to produce the final working application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ QUICK START (TL;DR)

1. **Terminal 1 - Backend**:
   ```bash
   cd /Users/krishnapriyakoppolu/Desktop/AGENT\ 3
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env
   python3 -m backend.init_db init
   python3 -m uvicorn backend.main:app --reload --port 8000
   ```

2. **Terminal 2 - Frontend**:
   ```bash
   cd /Users/krishnapriya/Desktop/AGENT\ 3/arcana-frontend\ MAIN
   npm install
   npm run dev
   ```

3. **Access App**: Open [http://localhost:3000](http://localhost:3000)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1: Understanding What You're Building

Before installing anything, let's understand the complete architecture and data flow.

When a user sends "The 20-hour threshold is unfair" to your webserver:

1. FastAPI receives the HTTP POST request at /api/analyze
2. The request goes to policy_agent.py's run_agent() function
3. LangGraph orchestrates a 5-node workflow
4. Node 1 (Intent Classifier) uses Groq's Llama 3.3 70B to classify intent as "policy"
5. Node 2 (Sentiment Analyzer) scores emotional intensity and polarity
6. Node 3 (Clause Extractor) searches policy_loader's 108 policies, finds Aadhaar Act
7. Node 4 (Comment Enhancer) transforms raw text into professional policy language
8. Node 5 (Amendment Scorer) runs EconML causal inference on 29 historical precedents
9. The EconML engine evaluates 16 intervention combinations using Causal Forest
10. It finds the optimal package: phased implementation + MSME exemptions = 82% success rate
11. ReportLab generates a 3-page PDF cabinet note with all the analysis
12. SQLAlchemy stores everything in the database (SQLite or PostgreSQL)
13. FastAPI returns JSON with enhanced comment, scores, and PDF link
14. Frontend JavaScript renders the response in the browser

That entire pipeline requires 28 Python packages working together. Let's build it step by step.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 2: System Requirements and Prerequisites

Before starting, verify you have the right foundation.

Your system needs:
- Python 3.10 or higher (we're tested on 3.13)
- At least 4GB RAM (EconML models are memory-intensive)
- 2GB free disk space (mainly for PyTorch and Transformers)
- macOS, Linux, or WSL2 on Windows

Check your Python version:
```
python3 --version
```

You should see something like "Python 3.13.0". If you have 3.9 or lower, upgrade first. The async features and type hints we use require modern Python.

Optional but recommended:
- PostgreSQL 14+ (for production deployment)
- Groq API account (for fast LLM inference)

For now, SQLite and local Ollama models work perfectly for development.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 3: Creating an Isolated Environment

Navigate to the project directory:
```
cd /Users/krishnapriyakoppolu/Desktop/AGENT
```

Create a Python virtual environment:
```
python3 -m venv .venv
```

This creates a .venv directory containing an isolated Python installation. Why is this critical?

Without a virtual environment, pip installs packages globally. If you have multiple Python projects, they might need different versions of the same package. Project A needs pandas 2.0, Project B needs pandas 1.5. Global installation creates conflicts.

The virtual environment gives this project its own separate package space. The .venv directory becomes a complete Python environment with its own pip, its own site-packages, everything isolated.

Activate the virtual environment:
```
source .venv/bin/activate
```

Your terminal prompt changes to show (.venv). From this point forward, any pip install goes into .venv/lib/python3.13/site-packages, not your system Python.

When you're done working on this project later, deactivate with:
```
deactivate
```

But for now, keep it activated. Everything we install next goes into this isolated environment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 4: Installing the Technology Stack (Understanding Each Component)

The requirements.txt file lists 28 packages. Let's understand what each one does and how it contributes to the final system:

Install everything at once:
```
pip install -r requirements.txt
```

This takes 5-10 minutes because PyTorch and Transformers are large. While it installs, understand what's happening:

Layer 1: Web Framework and Server
- fastapi: The web framework handling HTTP requests. When your browser hits http://localhost:8000/api/analyze, FastAPI routes it to the right Python function.
- uvicorn: The ASGI server running FastAPI. It's the actual process listening on port 8000, handling concurrent connections, and executing your FastAPI code.

Layer 2: Database and Configuration
- sqlalchemy: Database abstraction layer. You write Python classes (models), SQLAlchemy generates SQL. It handles both SQLite and PostgreSQL with identical code.
- pydantic: Data validation and settings. When you load .env files, Pydantic ensures DATABASE_URL is a string, LOG_LEVEL is valid, etc.
- pydantic-settings: Extension for loading environment variables. Automatically reads .env and populates your Settings class.
- psycopg2-binary: PostgreSQL driver. SQLAlchemy needs this to talk to PostgreSQL databases. Not used if you stick with SQLite.
- python-dotenv: Loads .env files into environment variables. Works with pydantic-settings.

Layer 3: AI and LLM Orchestration
- langgraph: Workflow orchestration for AI agents. This is what creates the 5-node pipeline (intent → sentiment → extraction → enhancement → scoring).
- langchain-ollama: Connector to run local Llama models via Ollama. Lets you use open-source LLMs without API costs.
- langchain-community: Community tools and utilities for LangChain. Includes text splitters, embeddings helpers, etc.
- langchain-groq: Connector to Groq's API. Groq runs Llama 3.3 70B incredibly fast (faster than OpenAI's GPT-4 in many cases).

Layer 4: Text Processing and Embeddings
- transformers: Hugging Face library for transformer models. Powers the sentiment analysis and text embeddings.
- sentence-transformers: Specialized for generating sentence embeddings. Converts "The threshold is unfair" into a 384-dimensional vector.
- torch: PyTorch deep learning framework. Required by Transformers to run neural networks. This is the largest install (2GB+).
- numpy: Numerical computing. Every ML library uses NumPy arrays under the hood.

Layer 5: Causal Inference and Machine Learning
- econml: Microsoft's library for heterogeneous treatment effects. This is the "Nuclear Option" engine predicting amendment success.
- dowhy: Microsoft's causal inference library. Builds DAGs (directed acyclic graphs) modeling cause-effect relationships in policy data.
- lightgbm: Gradient boosting framework. EconML uses LightGBM as the underlying ML model for effect estimation.
- scikit-learn: General machine learning. Used for baseline models, data splitting, and preprocessing.
- shap: Explains ML predictions. Tells you why the model predicted 82% success - which features mattered most.

Layer 6: Clustering and Dimensionality Reduction
- hdbscan: Density-based clustering. Groups similar policy comments together without predefined cluster counts.
- umap-learn: Dimensionality reduction. Reduces 384-dimension embeddings to 2D for visualization while preserving structure.

Layer 7: Data Processing and Analysis
- pandas: Data manipulation. Loads CSV/JSON datasets, computes aggregations, reshapes data.
- networkx: Graph algorithms. Used by DoWhy for causal graph operations.

Layer 8: Utilities and Support
- reportlab: PDF generation. Creates the professional cabinet notes with tables, styled text, and multi-page layouts.
- httpx: Async HTTP client. Used by live_policy_debate.py to call Groq's API concurrently for multiple stakeholders.
- tenacity: Retry logic. If an API call fails, tenacity automatically retries with exponential backoff.
- joblib: Efficient serialization. Saves trained EconML models to disk for reuse.
- snscrape: Twitter/X scraping (currently disabled due to Python 3.13 compatibility issues).

Layer 9: Testing
- pytest: Testing framework. Runs all our API and agent tests to ensure everything works.

Each of these packages has dependencies of its own. When pip finishes, you'll have 200+ packages installed. But these 28 are the ones we directly import and use.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 5: Configuration (Connecting the Environment to the Code)

Create your environment configuration:
```
cp .env.example .env
```

This copies the template to a real configuration file. Open .env in any text editor and you'll see:

```
DATABASE_URL=sqlite:///./data/comments.db
LOG_LEVEL=INFO
OLLAMA_MODEL=llama3.2
OLLAMA_BASE_URL=http://localhost:11434
GROQ_API_KEY=your_groq_api_key_here
```

Here's how each setting impacts the system:

DATABASE_URL tells SQLAlchemy where to store data. The format sqlite:///./data/comments.db means:
- sqlite:// = use SQLite driver
- ./data/comments.db = create/use a file at this path

When you send a comment, backend/database.py reads this setting:
```python
from .config import settings
engine = create_engine(settings.DATABASE_URL)
```

SQLAlchemy sees "sqlite" and loads the SQLite driver. It creates an engine that writes to that file. Every INSERT INTO comments executes on this database.

If you change DATABASE_URL to postgresql://user:pass@localhost/arcana_db, the exact same Python code now writes to PostgreSQL instead. That's the power of SQLAlchemy abstraction.

LOG_LEVEL controls verbosity. Set to DEBUG and you see every SQL query, every API call, every function entry. Set to WARNING and you only see problems. For development, INFO is the sweet spot.

This setting feeds into backend/logger.py:
```python
logging.basicConfig(level=settings.LOG_LEVEL)
```

Every logger.info("Processing comment") only prints if LOG_LEVEL allows it.

OLLAMA_MODEL and OLLAMA_BASE_URL are for local LLM usage. If you install Ollama and run ollama pull llama3.2, you get a local model. The agent can use this instead of Groq's API, saving API costs during development.

GROQ_API_KEY is your Groq API key. Sign up at console.groq.com, generate a key, paste it here. The agent loads this at startup:
```python
os.environ["GROQ_API_KEY"] = settings.GROQ_API_KEY
llm = ChatGroq(model="llama-3.3-70b-versatile")
```

Every time the agent needs to classify intent, analyze sentiment, or enhance text, it calls Groq's API using this key. Without a valid key, those operations fail.

For now, you can leave the placeholder value. The system will work partially (EconML and database will function, but LLM operations will fail). Get a real key before testing the full pipeline.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 6: Database Initialization (Creating the Schema)

The code is ready, but the database needs tables. SQLAlchemy models define the schema, but we need to execute CREATE TABLE commands.

Run the initialization script:
```
python3 -m backend.init_db init
```

Here's what happens internally:

1. Python imports backend/init_db.py
2. That module imports backend/database.py
3. database.py imports backend/config.py
4. config.py uses Pydantic to load .env and create a Settings object
5. database.py reads settings.DATABASE_URL
6. It creates an SQLAlchemy engine: create_engine(settings.DATABASE_URL)
7. The engine sees "sqlite:///" and loads the SQLite driver
8. database.py defines Base = declarative_base()
9. The Comment model inherits from Base, defining columns
10. init_db.py calls Base.metadata.create_all(bind=engine)
11. SQLAlchemy introspects the Comment model
12. It generates: CREATE TABLE comments (comment_id VARCHAR PRIMARY KEY, bill_id VARCHAR, ...)
13. The engine executes this SQL on the database
14. SQLite creates ./data/comments.db with the comments table

You should see output like:
```
INFO:db_init:Creating database tables...
INFO:db_init:✅ Database tables created successfully!
```

Verify the database exists:
```
ls -lh data/comments.db
```

You'll see a file, probably around 20KB (empty database with just schema).

Query it directly:
```
sqlite3 data/comments.db ".schema comments"
```

You'll see the full CREATE TABLE statement with all 15 columns: comment_id, bill_id, clause_id, raw_text, enhanced_text, stance, sentiment, emotion_intensity, tone, suggested_amendment, amendment_score, intent, intent_scores, cluster_label, actionable, ambiguity_score, created_at.

This schema is what stores every piece of analysis the agent generates. When a comment comes in, all the LLM outputs, EconML scores, sentiment data - everything gets serialized into a single row in this table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 7: Understanding the Policy Data (How the Agent Knows 108 Policies)

The agent isn't hardcoded with policy knowledge. It loads everything dynamically from data files.

Look at the policy dataset:
```
head -20 data/policy_dataset/policies.json
```

You see JSON objects like:
```json
{
  "policy_id": "P0001",
  "policy_name": "Aadhaar (Targeted Delivery of Financial and Other Subsidies) Act",
  "region": "India",
  "year": 2016,
  "policy_summary": "Aadhaar... covering sectoral rules, implementation measures..."
}
```

There are 108 of these. When backend/policy_loader.py initializes:

```python
with open('data/policy_dataset/policies.json') as f:
    policies_list = json.load(f)
    for policy in policies_list:
        self.policies[policy['policy_id']] = policy
        self.policies_by_name[policy['policy_name'].lower()] = policy
```

It builds two indexes: one by ID (P0001, P0002...), one by name (lowercase for fuzzy matching).

When a user types "uber policies", the extract_clause_tool calls:
```python
policy = policy_loader.search_policy("uber policies")
```

The search_policy function checks keywords:
```python
keywords_map = {
    'uber': 'P0001',
    'ola': 'P0001',
    'gig': 'P0001',
    'gst': 'P0002',
    'food': 'P0004',
    # ... etc
}
```

It finds "uber" maps to P0001 (Aadhaar Act). Returns that policy object. The agent now knows exactly which policy the user is discussing, with full context from policy_summary.

This design means adding new policies is trivial. Drop a new JSON object into policies.json, add keyword mappings to policy_loader.py, restart. No retraining, no model updates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 8: Starting the Backend Server

The backend runs on FastAPI and serves the API endpoints.

Start the backend server:
```
python3 -m uvicorn backend.main:app --reload --port 8000
```

Let's trace exactly what happens:

1. Python executes: python3 -m uvicorn backend.main:app
2. Uvicorn imports backend/main.py
3. main.py imports FastAPI: from fastapi import FastAPI
4. main.py creates the app: app = FastAPI()
5. main.py imports backend/database.py
6. database.py imports backend/config.py
7. config.py loads .env using Pydantic Settings
8. database.py creates the SQLAlchemy engine with the loaded DATABASE_URL
9. main.py imports backend/agents/policy_agent.py
10. policy_agent.py imports backend/policy_loader.py
11. policy_loader.py loads data/policy_dataset/policies.json (108 policies indexed)
12. policy_agent.py imports backend/econml_engine.py
13. econml_engine.py loads pre-trained Causal Forest models from disk
14. policy_agent.py sets up the LangGraph workflow (5 nodes)
15. policy_agent.py creates the Groq LLM client using settings.GROQ_API_KEY
16. main.py defines route handlers (@app.post("/api/analyze"))
17. main.py sets up CORS middleware (allows frontend to call API from different origin)
18. main.py mounts static file serving for frontend/ directory
19. Uvicorn creates a TCP socket listening on 0.0.0.0:8000
20. Uvicorn loads backend.main:app as the ASGI application
21. The server is now running and accepting connections

You'll see output:
```
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process...
```

The --reload flag means uvicorn watches your Python files for changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 9: Starting the Frontend (Next.js)

The frontend is a modern Next.js application that communicates with the backend API.

1. Open a **new terminal window**.
2. Navigate to the frontend directory:
   ```bash
   cd "arcana-frontend MAIN"
   ```
3. Install dependencies (first time only):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

You will see output indicating the server is ready, typically on port 3000.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 10: Testing the Complete Pipeline

Open your browser to http://localhost:3000 (NOT port 8000).

- **Port 8000**: Backend API (Swagger UI at /docs)
- **Port 3000**: User Interface

When you interact with the UI:
1. Browser sends request to Next.js (port 3000)
2. Next.js/Browser calls API at http://localhost:8000/api/...
3. Backend processes request and returns JSON
4. UI updates with the result

Try typing "The 20-hour threshold is unfair" in the debate input.

Here's the complete journey of that message:

Frontend (Client-side):
```javascript
fetch('/api/analyze', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({text: "The 20-hour threshold is unfair"})
})
```

The browser sends an HTTP POST to http://127.0.0.1:8000/api/analyze with JSON body.

Backend (main.py):
```python
@app.post("/api/analyze")
async def analyze_endpoint(request: AnalyzeRequest, db: Session = Depends(get_db)):
    result = run_agent(request.text)
```

FastAPI receives the request, validates JSON matches AnalyzeRequest model, calls run_agent().

Agent Workflow (policy_agent.py):

Node 1 - Intent Classification:
```python
classify_intent_tool.invoke({"text": "The 20-hour threshold is unfair"})
```
This calls Groq's API:
```python
llm.invoke([HumanMessage(content="Classify: The 20-hour threshold is unfair")])
```
Groq's Llama 3.3 70B model processes the text. It sees policy-related language, returns intent="policy".

Node 2 - Sentiment Analysis:
```python
analyze_sentiment_tool.invoke({"text": "The 20-hour threshold is unfair"})
```
Uses Transformers library:
```python
from transformers import pipeline
sentiment_pipeline = pipeline("sentiment-analysis")
result = sentiment_pipeline("The 20-hour threshold is unfair")
```
The model detects negative sentiment, high intensity. Returns {"polarity": "negative", "intensity": 0.8}.

Node 3 - Clause Extraction:
```python
extract_clause_tool.invoke({"text": "The 20-hour threshold is unfair"})
```
Calls policy_loader:
```python
policy = policy_loader.search_policy("The 20-hour threshold is unfair")
```
Policy loader searches for keywords. Finds "threshold" in its mappings, matches to policy P0001 (Aadhaar Act). Returns full policy context.

Node 4 - Comment Enhancement:
```python
enhance_comment_tool.invoke({
    "raw_text": "The 20-hour threshold is unfair",
    "clause_data": "{policy: Aadhaar Act, context: ...}"
})
```
Calls Groq again with a sophisticated prompt:
```python
llm.invoke([SystemMessage(content=get_tone_instructions()),
           HumanMessage(content="Enhance: The 20-hour threshold is unfair")])
```

The get_tone_instructions() function generates region-specific persona based on config:
```python
def get_tone_instructions(region, rage):
    if region == "India":
        return "You are a direct policy analyst. Reference frozen wages, broken systems..."
```

Groq's LLM transforms the raw text:
```
Original: "The 20-hour threshold is unfair"
Enhanced: "The current 20-hour weekly threshold for gig worker classification creates unjust barriers. Workers logging 19.5 hours receive no benefits, while 20-hour workers get full PF and ESIC coverage. This arbitrary cutoff leaves vulnerable workers without social security. Recommendation: Lower the threshold to 15 hours or implement graduated benefits based on hours worked."
```

Node 5 - Amendment Scoring:
```python
score_amendment_tool.invoke({
    "enhanced_text": "The current 20-hour weekly threshold...",
    "clause": "P0001"
})
```

This triggers the EconML engine (econml_engine.py):

```python
def predict_econml_score(text, clause):
    # Extract features
    features = extract_features(text)  # Returns vector: [sentiment, length, complexity...]
    
    # Load trained Causal Forest model
    model = load_econml_models()
    
    # Predict treatment effect
    base_prob = model.predict_baseline(features)  # 45%
    
    # Evaluate 16 intervention combinations
    interventions = [
        {'phased_impl': True, 'msme_exempt': False, 'sunset_clause': False, 'threshold_reduced': False},
        {'phased_impl': True, 'msme_exempt': True, 'sunset_clause': False, 'threshold_reduced': False},
        # ... 14 more combinations
    ]
    
    scores = []
    for intervention in interventions:
        effect = model.predict_effect(features, intervention)
        scores.append({
            'intervention': intervention,
            'probability': base_prob + effect
        })
    
    # Find optimal
    optimal = max(scores, key=lambda x: x['probability'])
    # Returns: {'intervention': {'phased_impl': True, 'msme_exempt': True, ...}, 'probability': 0.82}
```

The Causal Forest model looks at 29 historical policy precedents. For each precedent, it knows:
- Policy features (sentiment, complexity, stakeholder support)
- Interventions applied (phased rollout, exemptions, sunset clauses)
- Outcome (passed or failed)

It builds a forest of decision trees. Each tree learns: "If sentiment is negative AND complexity is high AND we apply intervention X, what's the probability of success?"

For your specific comment, the model computes conditional average treatment effects (CATE) for each intervention package. It finds that combining phased implementation with MSME exemptions gives the highest predicted success: 82%.

Cabinet Note Generation:
```python
from backend.tools.cabinet_note import generate_cabinet_note
pdf_path = generate_cabinet_note(optimal_result)
```

ReportLab creates a PDF:
```python
doc = SimpleDocTemplate(filepath, pagesize=A4)
story = [
    Paragraph("SECRET / CABINET CONFIDENTIAL"),
    Paragraph(f"Subject: Recommended Amendment to {policy_name}"),
    Paragraph("1. Executive Summary"),
    Paragraph(f"Projected lift: {base_prob}% → {optimal_prob}%"),
    # ... more sections
]
doc.build(story)
```

The PDF gets saved to backend/static/Cabinet_Note_P0001_20241203.pdf

Database Storage (database.py):
```python
def insert_comment(db, raw_text, enhanced_text, sentiment, clause, score, ...):
    comment = Comment(
        comment_id=str(uuid.uuid4()),
        raw_text=raw_text,
        enhanced_text=enhanced_text,
        sentiment=sentiment['polarity'],
        emotion_intensity=sentiment['intensity'],
        clause_id=clause,
        amendment_score=score,
        # ... all other fields
    )
    db.add(comment)
    db.commit()
```

SQLAlchemy generates:
```sql
INSERT INTO comments (comment_id, raw_text, enhanced_text, sentiment, ...)
VALUES ('uuid-here', 'The 20-hour threshold is unfair', 'The current 20-hour...', 'negative', ...)
```

SQLite writes this to data/comments.db. Every piece of analysis is now persistent.

API Response (main.py):
```python
return {
    "final_response": result['messages'][-1].content,  # The enhanced comment
    "clause": result['extracted_clause'],              # "P0001"
    "policy_name": "Aadhaar Act",
    "amendment_score": result['amendment_score'],      # 82
    "sentiment": result['sentiment'],                  # {"polarity": "negative", "intensity": 0.8}
    "cabinet_note_url": "/static/Cabinet_Note_P0001_20241203.pdf",
    "optimal_intervention": result['optimal_package']
}
```

FastAPI serializes this to JSON and sends it back to the browser.

Frontend Rendering (app.js):
```javascript
response.json().then(data => {
    document.getElementById('response').innerHTML = `
        <div class="enhanced-comment">${data.final_response}</div>
        <div class="score">Success Probability: ${data.amendment_score}%</div>
        <a href="${data.cabinet_note_url}">Download Cabinet Note</a>
    `;
});
```

The browser updates the DOM. The user sees their enhanced comment, the success probability, and a link to download the PDF.

That's the complete round trip. From keystroke to database storage to rendered HTML. Every technology played its role:
- FastAPI routed the request
- Pydantic validated the input
- LangGraph orchestrated the workflow
- Groq's LLM enhanced the text
- Transformers analyzed sentiment
- EconML predicted success probability
- Policy loader provided context from 108 policies
- ReportLab generated the PDF
- SQLAlchemy persisted to database
- Uvicorn served the response
- JavaScript rendered the result

- JavaScript rendered the result

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 11: Understanding How Configuration Changes Impact Output

Let's experiment with how different settings affect the agent's behavior.

Experiment 1: Changing Rage Intensity

Edit the code to update agent configuration:
```python
from backend.agents.policy_agent import update_agent_config
update_agent_config(rage_intensity=0.2, region="India")
```

Now send the same comment again. The enhanced output changes:

Rage 0.2 (Mild):
"The 20-hour threshold presents challenges for equitable benefit distribution. Consider adjusting to 15 hours for broader coverage."

Rage 0.8 (Intense):
"The 20-hour threshold is a meat-grinder for gig workers. Corporations exploit the 19.5-hour loophole to dodge PF contributions. This isn't policy, it's systematic wage theft blessed by law."

Why? The get_tone_instructions() function adjusts the system prompt:
```python
def get_tone_instructions(region, rage):
    if rage < 0.3:
        tone = "professional and measured"
    elif rage < 0.7:
        tone = "direct and assertive"
    else:
        tone = "visceral and confrontational"
```

The LLM receives different instructions, generates different text. Same input, same model, different prompt = different output.

Experiment 2: Changing Database

Edit .env:
```
DATABASE_URL=postgresql://arcana_user:password@localhost/arcana_db
```

Restart the server. Now when you submit a comment:

1. config.py loads the new DATABASE_URL
2. database.py creates an engine: create_engine("postgresql://...")
3. SQLAlchemy loads psycopg2 driver instead of sqlite3
4. All INSERT statements go to PostgreSQL instead of SQLite
5. The comment data lives in a PostgreSQL table, not a file

The application code is identical. SQLAlchemy abstracted the database difference.

Experiment 3: Switching LLM Provider

Edit backend/agents/policy_agent.py:
```python
# Instead of:
llm = ChatGroq(model="llama-3.3-70b-versatile")

# Use local Ollama:
from langchain_ollama import ChatOllama
llm = ChatOllama(model=settings.OLLAMA_MODEL, base_url=settings.OLLAMA_BASE_URL)
```

Assuming you've run ollama pull llama3.2, the agent now uses your local model. No API calls, no costs, but slower inference. The workflow is identical, just different execution backend.

Experiment 4: Adding a New Policy

Add to data/policy_dataset/policies.json:
```json
{
  "policy_id": "P0109",
  "policy_name": "Digital Personal Data Protection Act",
  "region": "India",
  "year": 2023,
  "policy_summary": "Comprehensive data protection framework..."
}
```

Add to backend/policy_loader.py keywords:
```python
keywords_map = {
    # ... existing mappings
    'privacy': 'P0109',
    'data protection': 'P0109',
    'gdpr': 'P0109'
}
```

Restart the server. Now when someone types "data protection concerns", the agent automatically finds P0109, loads its context, and provides relevant analysis. No retraining required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

UNDERSTANDING THE PERSONA SYSTEM

The agent doesn't have a single fixed personality. It adapts based on two configuration parameters: rage_intensity and region. This creates dramatically different responses to identical input.

The Rage Intensity Spectrum (0.0 to 1.0)

The rage_intensity parameter controls how confrontational and visceral the agent's language becomes. This isn't just tone adjustment - it fundamentally changes the analytical framework.

At rage_intensity = 0.2 (Professional):
```
Input: "The 20-hour threshold excludes many workers"
Output: "The current 20-hour weekly threshold for gig worker classification presents challenges for equitable benefit distribution. Analysis suggests that workers logging 18-19 hours weekly receive no social security coverage, creating a gap in protection. Recommendation: Consider adjusting the threshold to 15 hours or implementing graduated benefits based on hours worked."
```

The language is measured, bureaucratic, policy-speak. Words like "presents challenges" and "consider adjusting" are diplomatic suggestions.

At rage_intensity = 0.5 (Direct):
```
Input: "The 20-hour threshold excludes many workers"
Output: "The 20-hour threshold is arbitrary and exclusionary. Gig workers putting in 19.5 hours get zero benefits while 20-hour workers get full PF and ESIC. This creates perverse incentives for platforms to cap hours at 19. We need a 15-hour threshold or graduated benefits immediately."
```

The tone shifts to assertive. "Arbitrary and exclusionary" replaces "presents challenges". The word "need" replaces "consider".

At rage_intensity = 0.8 (Confrontational):
```
Input: "The 20-hour threshold excludes many workers"
Output: "The 20-hour threshold is designed to let platforms dodge PF contributions. Call it what it is: a loophole for wage theft. Workers doing 19.5 hours? No benefits. 20 hours? Full coverage. Platforms exploit this gap systematically. Swiggy, Zomato, Uber - they're all gaming the system. This isn't policy, it's corporate welfare disguised as regulation."
```

Now we get "wage theft", "exploit", "gaming the system". The language names companies directly and accuses them of deliberate manipulation.

At rage_intensity = 0.95 (Visceral):
```
Input: "The 20-hour threshold excludes many workers"
Output: "The 20-hour threshold is a meat-grinder for gig workers. Corporations treat labor laws like tax optimization schemes - find the loophole, exploit it till workers bleed. You think it's coincidence every platform caps shifts at 19.5 hours? That's not market dynamics, that's systematic extraction with government blessing. The threshold isn't just unfair, it's violence disguised as administrative procedure."
```

This is where metaphors get visceral: "meat-grinder", "workers bleed", "violence". The analysis becomes a moral indictment, not just policy critique.

How This Works Technically:

The get_tone_instructions() function in policy_agent.py generates different system prompts:

```python
def get_tone_instructions(region: str, rage: float) -> str:
    if rage < 0.3:
        personality = "You are a professional policy analyst speaking to ministry officials."
        language = "Use diplomatic language. Frame issues as 'challenges' and recommendations as 'suggestions'."
    elif rage < 0.7:
        personality = "You are a direct policy advocate speaking to elected representatives."
        language = "Use assertive language. Call problems what they are. Be specific about who benefits and who loses."
    else:
        personality = "You are a workers' rights activist speaking at a public hearing."
        language = "Use visceral metaphors. Name corporations. Frame policy failures as moral failures."
```

The LLM receives this as a system message before processing user input. Same model, same training data, but different instructions produce completely different outputs.

Regional Persona Variations

The region parameter adapts cultural context and reference points.

India Region (Default):
```
"Workers face frozen wages, broken welfare systems, and platforms that treat labor laws as suggestions. The 20-hour threshold creates a two-tier system where platforms exploit the gap between 19 and 20 hours to dodge PF contributions entirely."
```

References: frozen wages, broken welfare systems, PF (Provident Fund), two-tier system

USA Region:
```
"Workers face wage stagnation, eroding healthcare access, and platforms that treat OSHA regulations as optional. The 20-hour threshold creates a benefits cliff where workers lose health coverage entirely by working one hour less per week."
```

References: wage stagnation, healthcare access, OSHA, benefits cliff

EU Region:
```
"Workers face precarious employment, weakening collective bargaining, and platforms that navigate GDPR-level complexity to dodge social contributions. The 20-hour threshold creates bureaucratic barriers where workers fall through regulatory gaps between national and EU-level protections."
```

References: precarious employment, collective bargaining, GDPR, regulatory gaps

UK Region:
```
"Workers face zero-hour contracts, NHS access barriers, and platforms that exploit employment status classifications. The 20-hour threshold creates an IR35-style loophole where platforms reclassify workers to avoid National Insurance contributions."
```

References: zero-hour contracts, NHS access, IR35, National Insurance

These aren't just word substitutions. They're different analytical frameworks:
- India focuses on welfare system failures and PF evasion
- USA centers on healthcare access and wage stagnation
- EU emphasizes regulatory complexity and cross-border issues
- UK highlights employment classification and NI contributions

The Multi-Stakeholder Debate Personas

The live_policy_debate.py module simulates policy consultations with seven distinct characters. Each has their own worldview, incentives, and rhetorical style.

Persona 1: Sharma Ji (Worker Union Leader)
```
Role: Union leader representing gig workers
Ideology: Left-wing, pro-welfare
Speaking style: Passionate, cites worker suicides, demands justice
Typical argument: "Every year we lose workers to stress-related illness. The 20-hour threshold means platforms can exploit them without providing any safety net. This isn't just policy, it's a matter of survival."
```

Persona 2: Platform CEO
```
Role: CEO of gig economy platform (Swiggy/Zomato equivalent)
Ideology: Pro-growth, anti-regulation
Speaking style: Business metrics, efficiency, market dynamics
Typical argument: "We operate on 3-4% margins. Mandating PF for all workers means either raising prices 15% or shutting down tier-2 cities entirely. The threshold gives us operational flexibility while still protecting full-time workers."
```

Persona 3: Labour Ministry Official
```
Role: Joint Secretary, Ministry of Labour & Employment
Ideology: Neutral bureaucrat, implementation-focused
Speaking style: Procedural, references precedents, asks about enforcement
Typical argument: "The threshold mirrors similar provisions in the Industrial Disputes Act. From an implementation standpoint, we need clarity on how platforms will report hours worked. What verification mechanisms exist?"
```

Persona 4: Independent Economist
```
Role: Academic researcher, no political affiliation
Ideology: Data-driven, evidence-based
Speaking style: References studies, international comparisons, empirical data
Typical argument: "OECD data shows that benefit cliffs create perverse incentives for hour manipulation. Germany's graduated benefit model reduced platform gaming by 34%. We should examine similar structures rather than arbitrary thresholds."
```

Persona 5: Tamil Nadu DMK Minister
```
Role: State minister from welfare-focused political party
Ideology: Welfare state politics, regional pride
Speaking style: References state-level initiatives, federalism concerns
Typical argument: "Tamil Nadu already provides food security and housing support to gig workers through state schemes. A central threshold that ignores these existing protections creates duplication and confusion. Let states decide based on local conditions."
```

Persona 6: Urban Female Gig Worker (Delhi)
```
Role: Female delivery worker in urban setting
Ideology: Pragmatic, focused on immediate needs
Speaking style: Personal stories, safety concerns, childcare issues
Typical argument: "I do 18 hours a week because I have kids to pick up from school. If you raise the threshold to 15 hours, I qualify for benefits. If you keep it at 20, I get nothing despite doing this work for three years."
```

Persona 7: Rural Male Gig Worker (Bihar)
```
Role: Male agricultural + delivery worker in rural area
Ideology: Seasonal work perspective, agricultural background
Speaking style: Seasonal cycles, agricultural references, limited digital literacy
Typical argument: "During harvest season, I do farm work. Off-season, I deliver for platforms. Some weeks I work 25 hours, some weeks 10 hours. Monthly average is 18 hours. Do I qualify or not? The threshold should be monthly, not weekly."
```

How the Debate Works:

When you call the /api/simulate_debate endpoint with a policy proposal:

1. The system creates seven LLM instances, each with a different system prompt
2. Each persona receives the proposal and generates an opening statement
3. For 5 rounds, personas respond to each other's arguments
4. The system tracks positions: supportive, critical, neutral
5. After 5 rounds, it synthesizes a consensus recommendation

Example debate flow:

Round 1: All personas give opening positions
- Union Leader: "Strongly oppose, threshold too high"
- Platform CEO: "Strongly support, need flexibility"
- Ministry Official: "Need more details on enforcement"
- Economist: "Data suggests graduated approach better"
- DMK Minister: "States should decide"
- Urban Worker: "Help me qualify at 18 hours"
- Rural Worker: "Make it monthly, not weekly"

Round 2: Personas respond to each other
- CEO to Union Leader: "Your concerns are valid but costs are prohibitive"
- Economist to CEO: "German data shows costs can be managed"
- Ministry Official to All: "How do we verify hours worked?"
- Urban Worker to CEO: "I just need healthcare for my kids"

Round 3-5: Positions evolve, compromises emerge

Final Synthesis:
```
Consensus Recommendation: Graduated benefit system with 15-hour minimum threshold
- Union Leader moved from "abolish threshold" to "accept 15-hour minimum"
- Platform CEO moved from "oppose all mandates" to "accept if phased over 3 years"
- All personas agreed on graduated benefits rather than cliff
- Consensus threshold: 65% (substantial agreement)
- Passage probability: 78%
```

The debate simulation doesn't just generate random arguments. Each persona has:
- Context memory (remembers what others said)
- Position evolution (can change stance based on arguments)
- Strategic voting (may compromise to get partial wins)

This creates realistic policy negotiation dynamics. The CEO doesn't suddenly become pro-worker, but might accept a phased implementation if it means avoiding worse regulation.

Why Personas Matter for the Output

The agent isn't trying to sound "smart" or "objective". Different stakeholders need different communication strategies:

For ministry officials (low rage, India): Professional analysis with precedents and implementation details
For public hearings (high rage, India): Visceral language that mobilizes worker sentiment
For international NGOs (medium rage, EU): Cross-border regulatory comparisons
For platform investors (low rage, USA): Business impact analysis with cost projections

The same underlying data (EconML predictions, policy text, historical precedents) gets packaged differently depending on the audience.

When you set rage_intensity and region, you're not just changing tone. You're choosing:
- What metaphors resonate
- What data points matter
- What precedents are relevant
- What outcomes people care about

A Delhi gig worker cares about PF contributions and immediate healthcare. A Bihar rural worker cares about seasonal flexibility. A ministry official cares about enforcement mechanisms. The personas let the agent speak to all of them effectively.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 12: Testing and Verification

Verify the entire stack is working:

Test 1: Database Connectivity
```
python3 -c "from backend.database import engine; print(engine.connect()); print('Database OK')"
```

Test 2: Policy Loader
```
python3 -c "from backend.policy_loader import policy_loader; print(f'Loaded {len(policy_loader.policies)} policies')"
```

Test 3: EconML Engine
```
python3 -c "from backend.econml_engine import predict_econml_score; result = predict_econml_score('Test comment', 'P0001'); print(f'Score: {result}')"
```

Test 4: API Health
```
curl http://localhost:8000/api/stats
```

Should return JSON with comment counts.

Test 5: Full Analysis
```
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "The threshold is too restrictive"}'
```

Should return complete analysis JSON.

Test 6: Automated Test Suite
```
pytest tests/ -v
```

Runs all integration and unit tests. Should see green checkmarks.

If any test fails, check:
- Is the server running?
- Is DATABASE_URL correct in .env?
- Is GROQ_API_KEY set?
- Did database initialization complete?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 13: Production Considerations

For deployment beyond localhost, several components need hardening.

Database: Switch to PostgreSQL
```bash
./scripts/setup_postgres.sh
```

This creates a proper database server that handles concurrent connections. SQLite's file locking becomes a bottleneck above 20 simultaneous users.

LLM: Use Groq API with proper key management
Never hardcode API keys. Use environment variables set at the platform level:
```bash
export GROQ_API_KEY="your-production-key"
export DATABASE_URL="postgresql://..."
```

Logging: Reduce verbosity
```bash
LOG_LEVEL=WARNING
```

Production logs should only capture errors and warnings, not every INFO message.

Server: Use a production ASGI server
```bash
gunicorn backend.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

Gunicorn spawns multiple worker processes. Each worker runs Uvicorn. Requests distribute across workers for better concurrency.

Reverse Proxy: Put Nginx in front
```nginx
location /api/ {
    proxy_pass http://localhost:8000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

Nginx handles SSL termination, static file caching, and request buffering.

Monitoring: Track performance
Add logging for response times, error rates, API usage. Services like Sentry capture exceptions in production.

Backups: Automate database dumps
```bash
0 2 * * * pg_dump arcana_db > /backups/arcana_$(date +\%Y\%m\%d).sql
```

Daily backups at 2 AM ensure data recovery if something goes wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 14: Troubleshooting Common Issues

If the server won't start:
- Check Python version: python3 --version (need 3.10+)
- Verify virtual environment is activated: which python3 (should show .venv path)
- Check port 8000 isn't in use: lsof -i :8000

If you get import errors:
- Reinstall dependencies: pip install -r requirements.txt
- Check virtual environment: pip list | grep fastapi

If database operations fail:
- Verify database exists: ls data/comments.db
- Re-initialize: python3 -m backend.init_db reset
- Check permissions: chmod 664 data/comments.db

If LLM calls fail:
- Verify GROQ_API_KEY is set: echo $GROQ_API_KEY
- Check API status: curl https://api.groq.com/health
- Try local Ollama instead

If EconML predictions are slow:
- This is normal - Causal Forest inference takes 2-5 seconds
- For production, implement caching of common predictions
- Consider pre-computing scores for standard policy combinations

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Understanding the Complete Data Flow (Visual Summary)

User Input → Browser
Browser → FastAPI (HTTP POST)
FastAPI → LangGraph Workflow
LangGraph → Node 1 (Intent Classification)
Node 1 → Groq API (LLM inference)
Groq → Node 1 (intent="policy")
LangGraph → Node 2 (Sentiment Analysis)
Node 2 → Transformers (local model)
Transformers → Node 2 (sentiment data)
LangGraph → Node 3 (Policy Extraction)
Node 3 → Policy Loader (search 108 policies)
Policy Loader → Node 3 (matched policy)
LangGraph → Node 4 (Comment Enhancement)
Node 4 → Groq API (text generation)
Groq → Node 4 (enhanced text)
LangGraph → Node 5 (Amendment Scoring)
Node 5 → EconML Engine (causal inference)
EconML → Causal Forest (29 precedents)
Causal Forest → EconML (16 predictions)
EconML → Node 5 (optimal package)
Node 5 → ReportLab (PDF generation)
ReportLab → File System (save PDF)
LangGraph → FastAPI (complete result)
FastAPI → SQLAlchemy (persist data)
SQLAlchemy → Database (INSERT query)
Database → SQLAlchemy (success)
FastAPI → Browser (JSON response)
Browser → DOM Update (render result)
DOM → User (visual feedback)

Every arrow represents data transformation. Every component adds value:
- FastAPI: HTTP protocol handling
- LangGraph: Orchestration and state management
- Groq: Natural language understanding and generation
- Transformers: Specialized ML tasks (sentiment)
- EconML: Causal reasoning and prediction
- Policy Loader: Domain knowledge injection.
- ReportLab: Professional document generation
- SQLAlchemy: Data persistence and retrieval
- Browser: User interface rendering

The system is now fully operational. From zero to production-ready policy analysis platform.
