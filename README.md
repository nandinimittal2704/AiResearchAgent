# AI Market Intelligence Agent

A professional full-stack application for real-time market analysis, competitive intelligence, and trend forecasting powered by AI.

## 🎯 Project Overview

This project is an **AI-driven market intelligence platform** that analyzes product markets, competitors, and trends using:
- Real-time data analysis
- Sentiment analysis
- SWOT analysis generation
- Market scoring algorithms
- Interactive dashboards

## 🏗️ Tech Stack

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React icons
- **Charts**: Recharts
- **State Management**: React Context API (extensible to Redux)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB Atlas
- **Authentication**: JWT (to be implemented)

### AI Brain
- **Framework**: Python FastAPI
- **LLM**: Google Gemini
- **Libraries**: LangChain, Pydantic

## 📁 Project Structure

```
AgenticAI/
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── Sidebar.tsx   # Navigation sidebar
│   │   │   └── CommandCenter.tsx  # Command palette
│   │   ├── types/
│   │   │   └── market-intelligence.ts  # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                  # Express + TypeScript
│   ├── src/
│   │   ├── server.ts         # Express server setup
│   │   ├── routes/           # API routes
│   │   ├── models/           # MongoDB schemas
│   │   ├── controllers/      # Business logic
│   │   └── middleware/       # Custom middleware
│   ├── tsconfig.json
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+ (for AI brain)
- MongoDB Atlas account
- Google Gemini API key

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:5000`

## 🧩 Components

### Sidebar Navigation
Professional navigation component with:
- Dashboard access
- Search history
- API management
- Account settings
- Mobile-responsive design
- Visual indicators (badges)

**Usage:**
```tsx
import Sidebar from './components/Sidebar';

<Sidebar />
```

### CommandCenter (Search)
Command palette with:
- Real-time search filtering
- Keyboard shortcuts (Ctrl+/)
- Categorized suggestions
- Arrow key navigation
- Enter to execute
- Esc to close

**Usage:**
```tsx
import CommandCenter from './components/CommandCenter';

<CommandCenter />
```

## 📊 Data Structures

### Market Intelligence Report Interface

```typescript
interface MarketIntelligenceReport {
  id: string;
  productName: string;
  marketScore: number;              // 0-100
  swotAnalysis: SWOTAnalysis;       // Strengths, Weaknesses, Opportunities, Threats
  sentimentData: SentimentData;      // Positive, Neutral, Negative
  competitors: string[];
  marketSize: number;               // in millions
  growthRate: number;               // percentage
  targetAudience: string;
  keyMetrics: Record<string, number | string>;
  generatedAt: Date;
  expiresAt: Date;
}

interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface SentimentData {
  overall: number;        // -1 to 1 scale
  positive: number;       // percentage
  neutral: number;        // percentage
  negative: number;       // percentage
  sources: string[];
  lastUpdated: Date;
}
```

## 🔌 API Endpoints (Planned)

### Health Check
```
GET /api/health
Response: { status: 'OK', timestamp: '2026-02-02T...' }
```

### Market Intelligence Analysis
```
POST /api/market-intelligence
Body: {
  productName: string,
  industry?: string,
  region?: string,
  depth?: 'basic' | 'standard' | 'deep'
}
Response: MarketIntelligenceReport
```

### Sentiment Analysis
```
POST /api/sentiment-analysis
Body: { productName: string }
Response: SentimentData
```

### SWOT Generation
```
POST /api/swot-analysis
Body: { productName: string, industry: string }
Response: SWOTAnalysis
```

## 🛠️ Development Guide

### Adding New Components

1. Create in `frontend/src/components/`
2. Use TypeScript for type safety
3. Use Tailwind CSS for styling
4. Use Lucide React for icons

Example:
```tsx
import React from 'react';
import { ArrowRight } from 'lucide-react';

const MyComponent: React.FC = () => {
  return (
    <div className="flex items-center gap-2">
      <span>Next</span>
      <ArrowRight size={20} />
    </div>
  );
};

export default MyComponent;
```

### Environment Variables

Create a `.env` file in the backend directory:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
CORS_ORIGIN=http://localhost:5173
```

## 📦 Dependencies

### Frontend
- `react@^19.2.0` - UI framework
- `typescript@~5.9.3` - Type safety
- `tailwindcss` - Utility-first CSS
- `lucide-react` - Icon library
- `recharts` - Charting library
- `vite@^7.2.4` - Build tool

### Backend
- `express@^5.2.1` - Web framework
- `typescript@^5.9.3` - Type safety
- `mongoose@^9.1.5` - MongoDB ODM
- `cors@^2.8.6` - CORS middleware
- `dotenv@^17.2.3` - Environment variables
- `ts-node@^10.9.2` - TypeScript execution
- `nodemon@^3.1.11` - Development reload

## 🔐 Security Checklist

- [ ] Environment variables configured
- [ ] CORS properly configured
- [ ] API authentication implemented
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] MongoDB Atlas IP whitelist configured

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Google Gemini API](https://ai.google.dev)

## 🎓 Next Steps

1. ✅ Project initialization
2. ✅ Component scaffolding
3. ⏳ API integration
4. ⏳ Database models
5. ⏳ Authentication system
6. ⏳ AI brain integration
7. ⏳ Testing suite
8. ⏳ Deployment

## 📄 License

MIT License - Feel free to use for your projects!

---

**Happy coding! 🚀**
