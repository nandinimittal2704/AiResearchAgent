# MongoDB & Authentication Setup Guide

## ✅ Configuration Complete

You've successfully set up MongoDB connection and authentication for your AI Market Intel Agent!

## 📋 Overview

### What Was Implemented:

1. **MongoDB Atlas Connection**
   - Connection String: `mongodb+srv://garima:Garima2911@cluster0.lzucfxw.mongodb.net/ai-market-intel`
   - Database: `ai-market-intel`
   - User: `garima`

2. **Backend Authentication System**
   - User model with password hashing (bcryptjs)
   - JWT token generation and verification
   - Sign Up API endpoint (`/api/auth/signup`)
   - Sign In API endpoint (`/api/auth/signin`)
   - Token verification endpoint (`/api/auth/verify-token`)

3. **Frontend Authentication Components**
   - AuthContext for managing auth state globally
   - Sign Up Modal with validation
   - Sign In Modal with error handling
   - Integrated Header with auth buttons
   - Persistent login using localStorage

## 🔧 Backend Setup

### Dependencies Installed:
```bash
npm install bcryptjs jsonwebtoken @types/bcryptjs @types/jsonwebtoken @types/cors
```

### Backend Files Created:

1. **`src/models/User.ts`**
   - User schema with email, password, username, firstName, lastName
   - Password hashing on save using bcryptjs
   - Password comparison method for login

2. **`src/routes/auth.ts`**
   - `POST /api/auth/signup` - Register new user
   - `POST /api/auth/signin` - Login user
   - `POST /api/auth/verify-token` - Verify JWT token

3. **`src/config/database.ts`** (Already existed)
   - Handles MongoDB connection with Mongoose
   - Connection status logging

4. **`.env`** (Backend environment file)
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://garima:Garima2911@cluster0.lzucfxw.mongodb.net/ai-market-intel?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

### Updated Files:

1. **`src/server.ts`**
   - Added MongoDB connection initialization
   - Imported auth routes
   - Added error handling middleware
   - Enhanced health check endpoint

## 🎨 Frontend Setup

### Frontend Files Created:

1. **`src/contexts/AuthContext.tsx`**
   - React Context for global auth state management
   - Methods: `signup()`, `signin()`, `logout()`
   - Custom hook: `useAuth()`
   - Persistent storage with localStorage

2. **`src/components/SignUpModal.tsx`**
   - User registration form
   - Fields: email, username, password, confirmPassword, firstName, lastName
   - Validation and error handling
   - Toggle to Sign In modal

3. **`src/components/SignInModal.tsx`**
   - User login form
   - Fields: email, password
   - Error handling and loading states
   - Toggle to Sign Up modal

### Updated Files:

1. **`src/components/Header.tsx`**
   - Integrated Sign Up and Sign In modals
   - Display user info when logged in
   - Logout functionality
   - Conditional rendering based on auth state

2. **`src/App.tsx`**
   - Wrapped app with `<AuthProvider>`
   - Makes auth context available to all components

## 🚀 Running the Application

### Backend Server:
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

### Frontend Development Server:
```bash
cd frontend
npm run dev
# Runs on http://localhost:5175
```

## 🔌 API Endpoints

### Authentication Endpoints:

#### 1. Sign Up
```
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "johndoe",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

#### 2. Sign In
```
POST /api/auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "johndoe",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

#### 3. Verify Token
```
POST /api/auth/verify-token
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Response:
{
  "success": true,
  "message": "Token is valid",
  "userId": "507f1f77bcf86cd799439011"
}
```

## 🛡️ Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs (10 salt rounds)
2. **JWT Authentication**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 7 days (configurable)
4. **Password Validation**: Minimum 6 characters required
5. **Email Validation**: RFC 5322 email format validation
6. **Unique Constraints**: Email and username must be unique
7. **CORS**: Enabled for cross-origin requests

## 🗄️ Database Schema

### Users Collection:
```javascript
{
  _id: ObjectId,
  email: String (unique, required, lowercase),
  password: String (hashed, required),
  username: String (unique, required),
  firstName: String (optional),
  lastName: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing the Auth Flow

### Step 1: Sign Up
1. Click "Sign Up" button in header
2. Fill in form with:
   - Email: `test@example.com`
   - Username: `testuser`
   - Password: `password123`
   - Confirm: `password123`
3. Click "Create Account"

### Step 2: Verify
- You should see the username displayed in header
- Token is saved in localStorage
- User data is saved in localStorage

### Step 3: Sign Out
- Click "Log Out" button
- Auth data is cleared from localStorage

### Step 4: Sign In
- Click "Log In" button
- Enter email and password
- Click "Sign In"

## ⚙️ Configuration Notes

### Environment Variables (.env)

**Critical Settings:**
- `MONGODB_URI`: Your MongoDB connection string (includes password)
- `JWT_SECRET`: Change this in production to a strong secret

**Optional:**
- `JWT_EXPIRE`: Token expiration time (default: 7d)
- `NODE_ENV`: Set to 'production' for production build

## 🚨 Important: MongoDB Connection Issue

Currently, MongoDB is returning a connection error due to network/DNS issues:
```
Error: querySrv ECONNREFUSED _mongodb._tcp.cluster0.lzucfxw.mongodb.net
```

### Solutions:

1. **Check Network Connection**: Ensure you're connected to the internet
2. **Whitelist IP Address**: In MongoDB Atlas:
   - Go to Network Access
   - Add your IP address to whitelist (or 0.0.0.0/0 for testing)
3. **Verify Connection String**: Double-check in Atlas console
4. **Check Firewall**: Ensure port 27017 is not blocked

### Testing MongoDB Connection:
```bash
# Install MongoDB CLI tools if needed
mongosh "mongodb+srv://garima:Garima2911@cluster0.lzucfxw.mongodb.net/ai-market-intel"
```

## 📱 Frontend Features

### Sign Up Modal
- ✅ Email input with validation
- ✅ Username input
- ✅ Password with confirmation
- ✅ Optional first & last name
- ✅ Error messages
- ✅ Loading state
- ✅ Toggle to Sign In

### Sign In Modal
- ✅ Email input
- ✅ Password input
- ✅ Error messages
- ✅ Loading state
- ✅ Toggle to Sign Up

### Header Integration
- ✅ Show "Log In" & "Sign Up" when not logged in
- ✅ Show username and "Log Out" when logged in
- ✅ Smooth modal transitions
- ✅ Auto-redirect after successful auth

## 🔄 Data Flow

```
User → Frontend (React) → Backend (Express) → MongoDB
         ↓
     AuthContext
         ↓
    localStorage
```

1. User fills form in Modal
2. Frontend calls `/api/auth/signup` or `/api/auth/signin`
3. Backend validates input and checks MongoDB
4. Backend returns JWT token and user data
5. Frontend stores token in localStorage
6. AuthContext makes auth available to whole app

## 📚 Next Steps

1. **Test the authentication flow** once MongoDB is connected
2. **Create protected routes** for authenticated users
3. **Add user profile page** to display user info
4. **Implement logout on token expiration**
5. **Add email verification** for security
6. **Add password reset functionality**

## 🐛 Troubleshooting

### MongoDB Connection Failing
- Check MongoDB Atlas status
- Verify IP whitelist includes your address
- Test connection with MongoDB CLI

### Auth Token Issues
- Clear localStorage and try again
- Check browser console for errors
- Verify JWT_SECRET is set in .env

### CORS Errors
- Ensure backend CORS is enabled (it is)
- Check API URL in frontend matches backend port

## 📝 Summary

Your authentication system is fully implemented and ready! Once MongoDB connection is established, users will be able to:
- ✅ Register new accounts
- ✅ Log in securely
- ✅ Maintain sessions with JWT
- ✅ Access protected features

The system includes proper validation, error handling, and security features. All components are styled consistently with your dashboard design!
