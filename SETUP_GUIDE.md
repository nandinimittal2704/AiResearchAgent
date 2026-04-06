# Deployment & Setup Guide

## System Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Python**: v3.9 or higher (for AI brain)
- **MongoDB**: Atlas account with credentials
- **Git**: For version control

## Step-by-Step Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd AgenticAI

# Frontend setup
cd frontend
npm install

# Backend setup (in new terminal)
cd backend
npm install
```

### 2. Environment Configuration

#### Backend `.env` File

Create `backend/.env`:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/database-name
GEMINI_API_KEY=your-google-gemini-api-key
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=your-jwt-secret-key
```

### 3. Start Development Servers

#### Terminal 1: Frontend
```bash
cd frontend
npm run dev
```
Access at: `http://localhost:5173`

#### Terminal 2: Backend
```bash
cd backend
npm run dev
```
Access at: `http://localhost:5000`

#### Terminal 3: Python AI Brain (Optional)
```bash
cd ai-brain
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Production Build

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

### Backend
```bash
cd backend
npm run build
npm start
```

## Docker Setup (Optional)

### Frontend Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

### Backend Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Issues
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure credentials are correct
- Test with MongoDB Compass

### CORS Errors
- Verify `CORS_ORIGIN` environment variable
- Check that frontend URL matches CORS configuration
- Ensure credentials are passed correctly in fetch requests

## Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

## Deployment Platforms

### Vercel (Frontend)
```bash
npm i -g vercel
cd frontend
vercel deploy
```

### Render (Backend)
```
1. Connect GitHub repository
2. Select backend folder as root
3. Set environment variables
4. Deploy
```

### MongoDB Atlas (Database)
Already cloud-hosted, just configure connection string

## Performance Optimization

### Frontend
- Code splitting with Vite
- Image optimization
- CSS minification (automatic)
- Tree-shaking unused dependencies

### Backend
- Database indexing
- Caching strategies
- Request compression
- Connection pooling

## Security Best Practices

1. **Never commit `.env` files**
2. Use environment variables for all secrets
3. Implement rate limiting
4. Validate all user inputs
5. Use HTTPS in production
6. Implement proper CORS policies
7. Keep dependencies updated: `npm audit`
8. Use security headers (helmet.js)

## Monitoring & Logging

### Backend Logging Setup
```typescript
import logger from './utils/logger';

logger.info('Server started');
logger.error('Database connection failed');
```

### Performance Monitoring
- Use tools like New Relic or DataDog
- Monitor API response times
- Track database query performance

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && npm install && npm run build
      - run: cd backend && npm install && npm run build
```

## Database Backup

```bash
# Backup MongoDB
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/db"

# Restore MongoDB
mongorestore dump/
```

---

**For issues or questions, refer to the main README.md**
