# 🚀 Quick Start Guide - AI Market Intel Agent

## 5-Minute Setup

### Prerequisites Check
```bash
# Verify Node.js is installed
node --version        # Should be 18+
npm --version         # Should be 9+
```

### Step 1: Install Dependencies (Already Done ✅)
Frontend and backend dependencies are already installed. Skip if you've already run npm install.

```bash
# Frontend
cd frontend && npm install

# Backend  
cd backend && npm install
```

### Step 2: Configure Environment
Create `backend/.env` file:
```bash
cd backend
cp .env.example .env

# Edit .env with your values:
# - MONGODB_URI: Your MongoDB Atlas connection string
# - GEMINI_API_KEY: Your Google Gemini API key
```

### Step 3: Start Development Servers

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
# Open http://localhost:5173
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

### Step 4: Test the App
1. Open http://localhost:5173 in your browser
2. Click the sidebar navigation items
3. Press `Ctrl+/` to open the Command Center
4. Type to search for commands

---

## 📦 What's Included

### Components Ready to Use

#### Sidebar Navigation
```tsx
import Sidebar from './components/Sidebar';

function MyApp() {
  return <Sidebar />;
}
```

#### Command Center (Search)
```tsx
import CommandCenter from './components/CommandCenter';

function MyApp() {
  return <CommandCenter />;
}
```

### TypeScript Interfaces
```tsx
import type { 
  MarketIntelligenceReport,
  SWOTAnalysis,
  SentimentData
} from './types/market-intelligence';

// Use in your components with full type safety
const report: MarketIntelligenceReport = {
  id: '1',
  productName: 'Tesla',
  marketScore: 85,
  // ...
};
```

---

## 🎯 Next Steps

### 1. Create First Page
```bash
cd frontend/src
mkdir pages
# Create your first page component
```

### 2. Add API Call
```typescript
// In your component
const response = await fetch('http://localhost:5000/api/health');
const data = await response.json();
console.log(data);
```

### 3. Create Backend Route
```typescript
// In backend/src/server.ts
app.post('/api/my-endpoint', (req: Request, res: Response) => {
  res.json({ message: 'success' });
});
```

### 4. Add Database Model
```typescript
// Create in backend/src/models/
import mongoose, { Schema, Document } from 'mongoose';

export interface IMyModel extends Document {
  name: string;
}

const MySchema = new Schema<IMyModel>({
  name: { type: String, required: true }
});

export const MyModel = mongoose.model<IMyModel>('MyModel', MySchema);
```

---

## 🔑 Key Files Reference

| File | Purpose |
|------|---------|
| `frontend/src/App.tsx` | Main app component |
| `frontend/src/components/Sidebar.tsx` | Navigation sidebar |
| `frontend/src/components/CommandCenter.tsx` | Search/command palette |
| `frontend/src/types/market-intelligence.ts` | Data interfaces |
| `backend/src/server.ts` | Express API server |
| `backend/src/models/MarketIntelligence.ts` | Database schemas |
| `backend/.env` | Configuration (create from .env.example) |

---

## 📚 Documentation Files

- **[README.md](README.md)** - Full project overview
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup & deployment
- **[TERMINAL_COMMANDS.md](TERMINAL_COMMANDS.md)** - Command reference
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - What's been built

---

## 🛠️ Common Tasks

### Build Frontend
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

### Build Backend
```bash
cd backend
npm run build
# Output in backend/dist/
```

### Check TypeScript Errors
```bash
# Frontend
cd frontend && npx tsc --noEmit

# Backend
cd backend && npx tsc --noEmit
```

### Lint Code
```bash
cd frontend
npm run lint
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process on port 5000 or 5173
# Windows:
netstat -ano | findstr :5000

# macOS/Linux:
lsof -i :5000
```

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript Errors
```bash
# Check TypeScript without building
npx tsc --noEmit
```

### Database Connection Failed
1. Check `.env` has correct `MONGODB_URI`
2. Verify IP whitelist in MongoDB Atlas
3. Test connection string in MongoDB Compass

---

## 🚀 Ready to Deploy?

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render/Railway)
```bash
cd backend
npm run build
# Deploy dist/ folder to Render
```

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions.

---

## 💡 Tips & Tricks

### Enable Hot Reload
- Frontend: Already enabled (Vite)
- Backend: Already enabled (Nodemon)

### Check API Response
```bash
# Test health check
curl http://localhost:5000/api/health

# Or use VS Code REST Client extension
# Create file.rest:
GET http://localhost:5000/api/health
```

### Debug Components
```tsx
// Add console logs
console.log('Component mounted');
console.log('Props:', props);
```

### Check Bundle Size
```bash
cd frontend
npm run build
# Check dist/ folder size
```

---

## 📞 Need Help?

1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. Review [TERMINAL_COMMANDS.md](TERMINAL_COMMANDS.md)
3. Check TypeScript error messages
4. Look at component comments in code
5. Test API endpoints with curl or Postman

---

## ✅ Verification Checklist

- [ ] Both servers running without errors
- [ ] Frontend loads at http://localhost:5173
- [ ] Backend responds at http://localhost:5000/api/health
- [ ] Sidebar navigation clickable
- [ ] Command Center opens with Ctrl+/
- [ ] TypeScript showing no errors
- [ ] Build completes without errors

---

**You're all set! Happy coding! 🎉**

Start building your AI Market Intelligence Agent today!
