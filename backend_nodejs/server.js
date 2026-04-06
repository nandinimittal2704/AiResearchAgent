require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Import routes
const authRoutes = require('./routes/auth');
const searchHistoryRoutes = require('./routes/searchHistory');
const researchRoutes = require('./routes/research');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
const connectDB = async () => {
  try {
    console.log('🔄 Attempting to connect to MongoDB...');
    console.log('📍 MongoDB URI:', process.env.MONGODB_URI ? 'URI is set' : 'URI is NOT set');
    console.log('🔐 JWT Secret:', process.env.JWT_SECRET ? 'JWT Secret is set' : 'JWT Secret is NOT set');

    // Log Public IP for Whitelisting help
    try {
      const https = require('https');
      https.get('https://api.ipify.org?format=json', (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
          try {
            const ip = JSON.parse(data).ip;
            console.log('\n🌐 YOUR PUBLIC IP IS:', ip);
            console.log('🔗 Add this IP to MongoDB Atlas Network Access: https://cloud.mongodb.com/v2/cluster/security/whitelist\n');
          } catch (e) {}
        });
      }).on('error', () => {});
    } catch (e) {}

    // Check port connectivity to Atlas
    try {
      const net = require('net');
      const socket = new net.Socket();
      socket.setTimeout(5000);
      socket.on('error', () => {
        console.log('⚠️ Network Warning: Port 27017 might be blocked by your firewall/ISP.');
        socket.destroy();
      }).connect(27017, 'ac-danwn2q-shard-00-00.lzucfxw.mongodb.net', () => {
        console.log('✅ Port 27017 is open and reachable (Shard 00-00).');
        socket.destroy();
      });
    } catch (e) {}

    // Option 3 in connection loop also updated to use verified hostnames
    const verifiedShards = 'ac-danwn2q-shard-00-00.lzucfxw.mongodb.net:27017,ac-danwn2q-shard-00-01.lzucfxw.mongodb.net:27017,ac-danwn2q-shard-00-02.lzucfxw.mongodb.net:27017';

    // Try Atlas connection first
    try {
      console.log('🔄 Trying MongoDB Atlas connection...');
      
      const connectionOptions = {
        serverSelectionTimeoutMS: 15000,
        socketTimeoutMS: 15000,
        maxPoolSize: 10,
        family: 4, // Force IPv4
        tlsAllowInvalidCertificates: true, // Help with local cert issues
        connectTimeoutMS: 15000,
        retryWrites: true,
        w: 'majority',
      };

      const connectionStrings = [
        process.env.MONGODB_URI, // Option 1: Standard SRV
        process.env.MONGODB_URI_DIRECT, // Option 2: Direct Manual
        // Option 3: Direct Synthesized from verified shards
        process.env.MONGODB_URI ? process.env.MONGODB_URI.replace('mongodb+srv://', 'mongodb://').split('@')[0] + '@' + verifiedShards + '/ai-research-agent?ssl=true&authSource=admin&replicaSet=atlas-lzucfxw-shard-0' : null
      ].filter(Boolean);

      for (let i = 0; i < connectionStrings.length; i++) {
        const uri = connectionStrings[i];
        const isSrv = uri.startsWith('mongodb+srv://');
        const currentOptions = { ...connectionOptions };
        
        // Add directConnection for non-SRV strings to help with firewalls
        if (!isSrv) {
          currentOptions.directConnection = false; // Usually false for replica sets, but we can try true if only one shard is reachable
        }

        try {
          console.log(`🔄 Trying connection option ${i + 1} (${isSrv ? 'SRV' : 'Direct'})...`);
          const conn = await mongoose.connect(uri, currentOptions);
          
          console.log(`✅ MongoDB ${isSrv ? 'Atlas' : 'Direct'} Connected Successfully!`);
          console.log(`📍 Database: ${conn.connection.name}`);
          return conn;
        } catch (err) {
          console.log(`❌ Option ${i + 1} failed: ${err.message}`);
        }
      }
      throw new Error('All Atlas connection options failed');
    } catch (atlasError) {
      console.log('❌ Atlas connection failed');
      
      if (process.env.MONGODB_URI_DIRECT) {
        try {
          console.log('🔄 Trying Direct MongoDB URI connection...');
          const conn = await mongoose.connect(process.env.MONGODB_URI_DIRECT, {
            serverSelectionTimeoutMS: 8000,
            socketTimeoutMS: 8000,
            maxPoolSize: 10,
            minPoolSize: 1,
            maxIdleTimeMS: 30000,
          });
          console.log('✅ Direct MongoDB URI Connected Successfully!');
          console.log(`📍 Database: ${conn.connection.name}`);
          console.log(`🌐 Host: ${conn.connection.host}`);
          console.log(`🔌 Port: ${conn.connection.port}`);
          return conn;
        } catch (directError) {
          console.log(`❌ Direct URI connection failed: ${directError.message}`);
        }
      }
      
      console.log('🔄 Trying local MongoDB...');
      
      // Try local MongoDB
      try {
        const localURI = 'mongodb://localhost:27017/ai-research-agent';
        const conn = await mongoose.connect(localURI, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 5000,
        });
        
        console.log('✅ Local MongoDB Connected Successfully!');
        console.log(`📍 Database: ${conn.connection.name}`);
        console.log(`🌐 Host: ${conn.connection.host}`);
        console.log(`🔌 Port: ${conn.connection.port}`);
        
        return conn;
      } catch (localError) {
        console.log('❌ Local MongoDB also not available');
        
        // Final Attempt: Try MongoDB Memory Server if installed
        try {
          const { MongoMemoryServer } = require('mongodb-memory-server');
          console.log('🔄 Attempting to start MongoDB Memory Server...');
          const mongoServer = await MongoMemoryServer.create();
          const memoryURI = mongoServer.getUri();
          const conn = await mongoose.connect(memoryURI, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 5000,
          });
          console.log('✅ MongoDB Memory Server Connected Successfully!');
          console.log(`📍 Database: ${conn.connection.name}`);
          console.log(`🌐 URI: ${memoryURI}`);
          return conn;
        } catch (memError) {
          console.log('❌ MongoDB Memory Server not available (not installed or failed to start)');
          throw localError;
        }
      }
    }
  } catch (error) {
    console.error('❌ All MongoDB connection attempts failed!');
    console.error('🔍 Final Error Details:');
    console.error('  - Name:', error.name);
    console.error('  - Message:', error.message);
    
    console.error('� Atlas Issues to Fix:');
    console.error('  1. IP whitelist needs more time to propagate (wait 2-3 minutes)');
    console.error('  2. Check Atlas cluster status');
    console.error('  3. Verify network connectivity');
    
    console.error('🔧 Local MongoDB Options:');
    console.error('  1. Install MongoDB Community Server');
    console.error('  2. Use Docker: docker run -d -p 27017:27017 mongo');
    console.error('  3. Use MongoDB Atlas (fix IP whitelist)');

    console.log('⚠️ Server will run without database - some features may not work');
    return null;
  }
};

// Middleware
app.use(helmet()); // Security headers

// Enhanced CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      process.env.FRONTEND_URL || 'http://localhost:5173',
      'http://localhost:3000', 
      'http://127.0.0.1:5173',
      'http://localhost:5173'
    ];
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('🚫 CORS blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS error handling
app.use((err, req, res, next) => {
  if (err.name === 'Error' && err.message === 'Not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'CORS policy violation',
      error: 'Origin not allowed'
    });
  }
  next(err);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/search-history', searchHistoryRoutes);
app.use('/research', researchRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Root endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'AI Research Agent API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      searchHistory: '/api/search-history',
      research: '/research/stream',
      health: '/api/health'
    }
  });
});

// Test endpoint for debugging
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API is working!',
    timestamp: new Date().toISOString(),
    frontend_url: process.env.FRONTEND_URL
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
    console.log(`🔗 API URL: http://localhost:${PORT}/api`);
  });
};

startServer().catch(console.error);
