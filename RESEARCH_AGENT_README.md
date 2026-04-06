# Autonomous AI Research Agent

A sophisticated multi-agent AI research system that performs autonomous web research, fact verification, and generates comprehensive reports with real-time progress tracking.

## 🚀 Features

### Backend (FastAPI + LangGraph)
- **Multi-Agent Orchestration**: LangGraph-based workflow with specialized agents
- **Planner Agent**: Breaks complex queries into targeted search sub-queries
- **Researcher Agent**: Fetches web data using Tavily Search API
- **Summarizer Agent**: Synthesizes information using Gemini 1.5 Flash
- **Verifier Agent**: Fact-checks reports against sources
- **Streaming Responses**: Real-time progress updates via Server-Sent Events
- **Pydantic Validation**: Type-safe request/response handling

### Frontend (React + Vite)
- **Bento Grid Layout**: Modern, responsive UI design
- **Live Agent Logs**: Real-time visualization of agent thoughts and actions
- **Dynamic Sources Display**: Shows URLs as they're discovered
- **Markdown Rendering**: Beautiful report display with syntax highlighting
- **Dark Mode**: Glassmorphism aesthetic with smooth animations
- **Streaming UI**: Updates content chunk-by-chunk for live feedback

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React UI      │    │   FastAPI       │    │   External APIs │
│                 │◄──►│   Backend       │◄──►│                 │
│ • Search Bar    │    │                 │    │ • Tavily Search │
│ • Agent Logs    │    │ • LangGraph     │    │ • Gemini AI     │
│ • Sources List  │    │ • SSE Streaming │    │ • Pinecone      │
│ • Report View   │    │ • Pydantic      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework
- **LangGraph**: Stateful agent orchestration
- **Pydantic**: Data validation
- **Tavily Python**: Web search API
- **Google Gemini**: LLM for synthesis
- **Python 3.11+**: Runtime environment

### Frontend
- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **React Markdown**: Markdown rendering
- **TypeScript**: Type safety

## 📦 Installation & Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose (optional)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ai-research-agent
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Configuration

#### Backend (.env)
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys:
GEMINI_API_KEY=your_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
PINECONE_API_KEY=your_pinecone_api_key
```

#### Frontend (.env)
```bash
cp frontend/.env.example frontend/.env
# Edit frontend/.env if needed:
VITE_API_URL=http://localhost:8000
```

## 🚀 Running the Application

### Option 1: Docker Compose (Recommended)
```bash
# From project root
docker-compose up --build
```
Access the application at http://localhost:5173

### Option 2: Manual Development

#### Start Backend
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Start Frontend
```bash
cd frontend
npm run dev
```

## 📖 Usage

1. **Enter Research Query**: Type your research topic in the search bar
2. **Select Source Count**: Choose how many sources to analyze (5-20)
3. **Start Research**: Click the Research button to begin
4. **Monitor Progress**: Watch real-time agent logs and source discovery
5. **View Report**: Read the generated markdown report with citations
6. **Verify Results**: Check the verification status for accuracy
7. **Export**: Copy or download the report as needed

## 🔧 API Endpoints

### Health Check
```http
GET /health
```

### Research (Non-Streaming)
```http
POST /research
Content-Type: application/json

{
  "query": "your research topic",
  "max_results": 10
}
```

### Research (Streaming)
```http
POST /research/stream
Content-Type: application/json

{
  "query": "your research topic", 
  "max_results": 10
}
```

## 🧠 Agent Workflow

1. **Planner**: Analyzes query and generates 3-5 targeted sub-queries
2. **Researcher**: Executes web searches and extracts content from sources
3. **Summarizer**: Synthesizes findings into comprehensive markdown report
4. **Verifier**: Cross-references claims against original sources for accuracy

## 🎨 UI Components

### Search Bar
- Sleek input with glassmorphism design
- Source count selector
- Real-time loading states

### Agent Logs Panel
- Live feed of agent activities
- Color-coded status indicators
- Timestamped entries

### Sources List
- Dynamic source discovery display
- Clickable URLs with external links
- Domain extraction for quick identification

### Report Display
- Markdown rendering with syntax highlighting
- Verification status badges
- Copy and download functionality

## 🔒 Security Considerations

- API keys stored in environment variables
- CORS configuration for frontend access
- Input validation and sanitization
- Rate limiting considerations

## 🐳 Docker Deployment

### Production Build
```bash
docker-compose -f docker-compose.yml up --build -d
```

### Environment Variables in Docker
Set your API keys in your host environment or `.env` file:
```bash
export GEMINI_API_KEY=your_key
export TAVILY_API_KEY=your_key
export PINECONE_API_KEY=your_key
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For issues and questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review API documentation for integration details

## 🔮 Future Enhancements

- [ ] Multi-language support
- [ ] Advanced filtering options
- [ ] Report templates
- [ ] Collaboration features
- [ ] Export to multiple formats (PDF, DOCX)
- [ ] Integration with academic databases
- [ ] Custom agent configurations
- [ ] Research history and saved queries
