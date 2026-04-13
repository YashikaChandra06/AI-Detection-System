# Quick Start Guide

## 🚀 Start Application in 5 Minutes

### Prerequisites Check
```bash
node --version  # Should be v16+
python --version  # Should be 3.8+
mongod --version  # Should be installed
```

### Step 1: Install Dependencies

```bash
# Backend
cd server && npm install && cd ..

# Frontend
cd client && npm install && cd ..

# AI Service (Python)
cd ai-service
python -m venv venv
# On Windows: venv\Scripts\activate
# On macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cd ..
```

### Step 2: Start Services (Open 4 terminals)

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - AI Service:**
```bash
cd ai-service
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
# Expected: INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Terminal 3 - Backend:**
```bash
cd server
npm run dev
# Expected: Server running on port 5000
```

**Terminal 4 - Frontend:**
```bash
cd client
npm run dev
# Expected: Local: http://localhost:5173
```

### Step 3: Access Application

1. Open browser: **http://localhost:5173**
2. Register with test account:
   - Username: testuser
   - Email: test@example.com
   - Password: password123

3. Test features:
   - Upload audio/video files
   - Enter text for analysis
   - View scan history

---

## 📁 Project Structure

```
AI-Detection-System/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Login, Register, Dashboard, Results, History
│   │   ├── api/           # API client
│   │   ├── context/       # React context
│   │   ├── App.jsx        # Main App component
│   │   └── index.css      # Tailwind imports
│   ├── index.html         # HTML entry point
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind CSS config
│   └── package.json       # Dependencies
│
├── server/                 # Node.js + Express backend
│   ├── models/            # Mongoose schemas
│   │   ├── User.js
│   │   └── Scan.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── analyze.js
│   │   └── history.js
│   ├── middleware/        # Custom middleware
│   │   ├── auth.js        # JWT authentication
│   │   └── errorHandler.js
│   ├── utils/             # Utility functions
│   │   └── validators.js
│   ├── uploads/           # Uploaded files directory
│   ├── server.js          # Entry point
│   ├── .env               # Environment variables
│   └── package.json       # Dependencies
│
├── ai-service/            # Python FastAPI microservice
│   ├── main.py            # FastAPI app
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile         # Container configuration
│
├── extension/             # Chrome extension
│   ├── manifest.json      # Extension configuration
│   ├── popup.html         # Extension popup UI
│   ├── popup.css          # Popup styling
│   ├── popup.js           # Popup logic
│   ├── background.js      # Background script
│   └── content.js         # Content script
│
├── docker-compose.yml     # Docker Compose configuration
├── DEPLOYMENT.md          # Deployment guide
├── API_DOCUMENTATION.md   # API reference
├── CONTRIBUTING.md        # Contributing guide
├── QUICKSTART.md          # This file
└── README.md              # Project overview
```

---

## 🔑 Key Features Implemented

### ✅ Authentication
- User registration with validation
- JWT-based login
- Password hashing with bcrypt
- Protected routes with auth middleware

### ✅ Media Analysis
- Audio file upload and analysis
- Video file upload and analysis
- Text input analysis
- Mock AI detection models

### ✅ Trust Scoring
- Combined score calculation
- Risk level assessment (Safe, Suspicious, High Risk)
- Detailed breakdown by media type

### ✅ User Dashboard
- Upload interface with tabs
- Recent scan history widget
- Analysis results display
- Color-coded risk indicators

### ✅ Scan History
- View all past scans
- Sortable by date
- Real-time status updates

### ✅ API Endpoints
- POST /api/auth/register - User registration
- POST /api/auth/login - User authentication
- POST /api/analyze/audio - Analyze audio
- POST /api/analyze/video - Analyze video
- POST /api/analyze/text - Analyze text
- GET /api/history - Get user's scan history

### ✅ Chrome Extension
- Right-click context menu for text scanning
- Popup for quick text analysis
- Color-coded warnings on webpage
- Auto-dismiss alerts

---

## 🧪 Test the Application

### Test Account
```
Email: test@example.com
Password: password123
```

### Test Text Analysis
Try analyzing these sample texts:
```
"Congratulations! You won a free iPhone! Click here to claim:"
"This is a safe message from a trusted source"
"Your account has been compromised. Update password now!"
```

### Test File Upload
- Audio: MP3, WAV files
- Video: MP4 files
- System will process and return mock analysis results

---

## 🛠️ Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod
```

### Port Already in Use
```bash
# Check what's using the port (e.g., 5000)
# macOS/Linux:
lsof -i :5000

# Windows:
netstat -ano | findstr :5000

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### API Connection Error
- Verify backend is running on :5000
- Check CORS is enabled in server.js
- Ensure .env file is configured correctly

### Python Module Not Found
```bash
cd ai-service
source venv/bin/activate  # Activate virtual env
pip install -r requirements.txt
```

---

## 📊 API Testing with curl

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Analyze Text (replace TOKEN with actual token)
```bash
curl -X POST http://localhost:5000/api/analyze/text \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"text": "This is a test message"}'
```

---

## 📚 Documentation

- **README.md** - Project overview and setup
- **API_DOCUMENTATION.md** - Complete API reference
- **DEPLOYMENT.md** - Production deployment guide
- **CONTRIBUTING.md** - Contributing guidelines

---

## 🎯 Next Steps

1. **Integrate Real AI Models**
   - Replace mock functions with actual models
   - Fine-tune models for production

2. **Add More Features**
   - Multi-language support
   - Voice alerts for elderly users
   - PDF report generation
   - Real-time websocket updates

3. **Security Enhancements**
   - Rate limiting
   - CAPTCHA verification
   - Two-factor authentication
   - Data encryption

4. **Performance Optimization**
   - Add caching layer (Redis)
   - Implement database indexing
   - Use CDN for static files
   - Optimize image/video processing

---

## 🤝 Support

For issues or questions:
1. Check documentation files
2. Review API_DOCUMENTATION.md
3. Check GitHub issues
4. Contact maintainers

Happy analyzing! 🛡️