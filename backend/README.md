# Autonomous AI Research Agent Backend

A sophisticated multi-agent AI research system built with Python, FastAPI, and LangGraph that follows the Observe → Plan → Act → Reflect paradigm.

## Architecture Overview

The backend is designed like a factory with specialized components:
- **Power Source**: Gemini 3 Flash LLM for reasoning
- **Workers**: Autonomous agents with specific roles
- **Communication Line**: FastAPI with Server-Sent Events
- **Supervisor**: LangGraph for workflow orchestration

## Tech Stack

- **Language**: Python 3.10+
- **Orchestrator**: LangGraph (Manages flow and memory)
- **Brain**: Gemini 3 Flash (Fast, cost-effective reasoning)
- **Web Access**: Tavily API (AI-specific search engine)
- **Communication**: FastAPI (Request handling)
- **Environment**: Dotenv (API key management)

## Core Workflow Logic

The agent follows a continuous cycle: **Observe → Plan → Act → Reflect**

### LangGraph Flow

1. **Input**: User query (e.g., "Future of AI in 2026")
2. **Planner Node**: Breaks query into 3-5 targeted search tasks
3. **Researcher Node**: Executes web searches via Tavily API
4. **Extractor Node**: Reads content from top 5 websites
5. **Verifier Node**: Self-correction - checks if info is sufficient
6. **Writer Node**: Compiles structured Markdown report

## Backend Components

### A. State Management (Short-term Memory)

The `ResearchState` dictionary travels through every node:

```python
class ResearchState(BaseModel):
    query: str                    # Original user query
    max_results: int             # Number of sources to find
    sub_queries: List[str]       # Generated search tasks
    search_results: List[SearchResult]  # Found sources
    scraped_data: Dict[str, str] # Extracted content
    report: str                  # Final markdown report
    logs: List[AgentLog]         # Activity logs
    is_verified: bool           # Research completeness flag
    error: Optional[str]        # Error tracking
```

### B. Tools (Agent Hands)

The agent uses specialized tools for web interaction:

```python
class ResearchTools:
    def search_tool(query, max_results) -> List[Dict]
        # Tavily API integration for web search
    
    def extract_content(url) -> str
        # Web scraping and content extraction
    
    def verify_sources(claim, sources) -> bool
        # Source verification and validation
```

### C. Graph (Brain Map)

Nodes connected with conditional edges for intelligent decision-making:

```
Planner → Researcher → Extractor → Verifier
                              ↓
                    Continue Research? (Yes/No)
                              ↓
                        Writer → END
```

## API Endpoints

### 1. Standard Research
```http
POST /research
Content-Type: application/json

{
  "query": "Future of AI in 2026",
  "max_results": 10
}
```

### 2. Streaming Research (Recommended)
```http
POST /research/stream
Content-Type: application/json

{
  "query": "Future of AI in 2026", 
  "max_results": 10
}
```

Returns Server-Sent Events (SSE) with real-time updates:
- `data: {"type": "status", "message": "Planning research strategy...", "node": "planner"}`
- `data: {"type": "source", "url": "https://example.com/article"}`
- `data: {"type": "complete", "report": "# Research Report...", "sources": [...]}`

### 3. System Endpoints
- `GET /` - API information
- `GET /health` - Health check
- `GET /stats` - System statistics

## Professional Features

### Rate Limiting
- **Standard Research**: 5 requests/minute
- **Streaming Research**: 3 requests/minute
- Prevents API abuse and cost overruns

### Error Handling
- Comprehensive try-catch blocks in all nodes
- Graceful degradation when services are unavailable
- Detailed error logging and user-friendly messages

### Logging
- Structured logging with timestamps
- Node-by-node execution tracking
- Performance monitoring and debugging support

### Pydantic Models
Strict data validation for all API inputs/outputs:
```python
class ResearchRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=500)
    max_results: int = Field(default=10, ge=1, le=20)
```

## Directory Structure

```
/backend
├── app/
│   ├── main.py          # FastAPI entry point & SSE logic
│   ├── agent.py         # LangGraph definition (Nodes & Edges)
│   ├── tools.py         # Tavily Search & Web Scraper functions
│   └── schemas.py       # Pydantic models (data shapes)
├── .env                 # API Keys
└── requirements.txt     # Dependencies
```

## Installation & Setup

1. **Install Dependencies**
```bash
pip install -r requirements.txt
```

2. **Configure Environment Variables**
```bash
# .env file
GEMINI_API_KEY=your_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
```

3. **Start the Server**
```bash
cd app
python main.py
```

Server runs on `http://localhost:8000`

## API Documentation

Interactive documentation available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Usage Examples

### Python Client
```python
import requests
import json

# Streaming research
response = requests.post(
    "http://localhost:8000/research/stream",
    json={"query": "AI trends 2026", "max_results": 10},
    stream=True
)

for line in response.iter_lines():
    if line:
        data = json.loads(line.decode('utf-8').replace('data: ', ''))
        print(f"{data['type']}: {data.get('message', '')}")
```

### JavaScript Client
```javascript
const response = await fetch('http://localhost:8000/research/stream', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    query: 'AI trends 2026',
    max_results: 10
  })
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const chunk = decoder.decode(value);
  const lines = chunk.split('\n');
  
  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const data = JSON.parse(line.substring(6));
      console.log(data);
    }
  }
}
```

## Performance Considerations

- **Research Time**: 30-60 seconds per query (depends on complexity)
- **Rate Limits**: Configurable via environment variables
- **Memory Usage**: Optimized for concurrent requests
- **Error Recovery**: Automatic retries with exponential backoff

## Security Features

- API key validation
- Request sanitization
- CORS protection
- Rate limiting
- Error message sanitization

## Monitoring & Debugging

All operations are logged with:
- Timestamps
- Node execution status
- Error details
- Performance metrics

Log format: `%(asctime)s - %(name)s - %(levelname)s - %(message)s`

## Production Deployment

For production deployment:
1. Use environment variables for all configuration
2. Implement proper secret management
3. Add monitoring and alerting
4. Consider load balancing for high traffic
5. Implement caching for repeated queries

## Contributing

When extending the system:
1. Follow the existing node pattern
2. Add proper error handling
3. Update Pydantic schemas
4. Add comprehensive logging
5. Test rate limiting behavior

## License

This project is part of the Autonomous AI Research Agent system.
