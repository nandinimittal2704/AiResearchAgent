# Terminal Commands Reference

## Quick Start Commands

### 1. Initialize Project Structure

```bash
# Create frontend with Vite + React + TypeScript
cd frontend
npm create vite@latest . -- --template react-ts
npm install

# Create backend with Express + TypeScript
cd ../backend
npm init -y
npm install express typescript @types/express @types/node ts-node nodemon
```

### 2. Install Required Dependencies

#### Frontend
```bash
cd frontend

# Core dependencies
npm install react react-dom

# Styling and UI
npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss
npm install lucide-react recharts

# Build tools
npm install -D vite @vitejs/plugin-react
npm install -D typescript
```

#### Backend
```bash
cd backend

# Web framework
npm install express cors dotenv

# Database
npm install mongoose

# TypeScript support
npm install -D typescript @types/express @types/node ts-node nodemon
```

### 3. Development Servers

#### Start Frontend (Terminal 1)
```bash
cd frontend
npm run dev
# Access: http://localhost:5173
```

#### Start Backend (Terminal 2)
```bash
cd backend
npm run dev
# Access: http://localhost:5000
```

#### Start Python AI Brain (Terminal 3 - Optional)
```bash
cd ai-brain
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install fastapi uvicorn langchain google-generativeai pydantic
uvicorn main:app --reload --port 8000
```

### 4. Build for Production

#### Frontend Build
```bash
cd frontend
npm run build
npm run preview  # Preview production build
```

#### Backend Build
```bash
cd backend
npm run build
npm start
```

### 5. Database Management

#### MongoDB Atlas Connection
```bash
# Test connection
mongosh "mongodb+srv://username:password@cluster.mongodb.net/database-name"

# Backup
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/db"

# Restore
mongorestore dump/
```

### 6. Useful npm Commands

```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update packages
npm update

# Check outdated packages
npm outdated

# Clean cache
npm cache clean --force

# Install specific version
npm install package-name@1.2.3

# Install as dev dependency
npm install --save-dev package-name

# Global installation
npm install -g package-name
```

### 7. TypeScript Commands

```bash
# Initialize TypeScript config
tsc --init

# Build TypeScript
tsc

# Watch mode (auto-rebuild on changes)
tsc --watch

# Check syntax without emitting
tsc --noEmit
```

### 8. Linting & Formatting (Optional)

```bash
# Install ESLint
npm install -D eslint @eslint/js typescript-eslint

# Run linter
npm run lint

# Fix linting issues
npm run lint -- --fix
```

### 9. Environment Setup

#### Create .env file in backend
```bash
# Windows
echo NODE_ENV=development > .env
echo PORT=5000 >> .env
echo MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db >> .env

# macOS/Linux
cat > .env << EOF
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
GEMINI_API_KEY=your-api-key
EOF
```

### 10. Docker Commands (Optional)

```bash
# Build image
docker build -t market-intel-frontend .

# Run container
docker run -p 5173:5173 market-intel-frontend

# Build and run with docker-compose
docker-compose up -d
```

### 11. Git Commands

```bash
# Initialize repository
git init

# Add remote
git remote add origin https://github.com/username/repo.git

# Clone repository
git clone https://github.com/username/repo.git

# Commit changes
git add .
git commit -m "feat: add components"

# Push to remote
git push origin main

# Create feature branch
git checkout -b feature/new-feature

# Merge branch
git merge feature/new-feature
```

### 12. Troubleshooting Commands

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Kill process on port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>

# Check Node version
node --version

# Check npm version
npm --version

# List installed packages
npm list

# Check if port is in use
netstat -ano | findstr :5173
```

## Environment Variables Setup

### Backend .env Example
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://admin:password@cluster0.xyz.mongodb.net/market-intel?retryWrites=true&w=majority
GEMINI_API_KEY=AIzaSyDxxxxx
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=your-secret-key-here
LOG_LEVEL=debug
```

### Frontend .env (Optional)
```
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=AIzaSyDxxxxx
```

## Useful npm Scripts (Add to package.json)

### Frontend
```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "lint": "eslint . --ext .ts,.tsx",
  "type-check": "tsc --noEmit"
}
```

### Backend
```json
"scripts": {
  "dev": "nodemon --exec ts-node src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "lint": "eslint src --ext .ts",
  "type-check": "tsc --noEmit"
}
```

## Performance Tips

```bash
# Check bundle size
npm run build
# Look at dist/ folder

# Analyze dependencies
npm install -g npm-check
npm-check

# Check for duplicate dependencies
npm dedupe

# Update to latest versions
npm update
```

---

**Save this file for quick reference during development!**
