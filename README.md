# DeepShield – AI Scam Detection System

A comprehensive web application for detecting deepfake audio, video, and phishing text using AI/ML models.

## Features

- **User Authentication**: JWT-based login and registration
- **Media Analysis**: Upload and analyze audio, video, and text files
- **Trust Scoring**: Combined AI detection with risk assessment
- **Dashboard**: Modern UI with analysis history
- **AI Microservice**: Python FastAPI service for ML inference

## Tech Stack

- **Frontend**: React.js + Vite, Tailwind CSS
- **Backend**: Node.js + Express.js, MongoDB
- **AI Service**: Python + FastAPI
- **Authentication**: JWT
- **File Uploads**: Multer

## Project Structure

```
AI-Detection-System/
├── client/          # React frontend
├── server/          # Node.js backend
├── ai-service/      # Python FastAPI microservice
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- MongoDB
- npm or yarn

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/YashikaChandra06/AI-Detection-System.git
cd AI-Detection-System
```

### 2. Setup Backend (Server)

```bash
cd server
npm install
```

Create `.env` file in `server/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/deepshield
JWT_SECRET=your_jwt_secret_key_here
AI_SERVICE_URL=http://localhost:8000
```

### 3. Setup AI Service

```bash
cd ../ai-service
pip install -r requirements.txt
```

### 4. Setup Frontend

```bash
cd ../client
npm install
```

### 5. Start Services

Start MongoDB (if not running):

```bash
mongod
```

Start AI Service:

```bash
cd ai-service
python main.py
```

Start Backend:

```bash
cd ../server
npm run dev
```

Start Frontend:

```bash
cd ../client
npm run dev
```

### 6. Access Application

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Analysis
- `POST /api/analyze/audio` - Analyze audio file
- `POST /api/analyze/video` - Analyze video file
- `POST /api/analyze/text` - Analyze text content

### History
- `GET /api/history` - Get user's scan history

## Development

- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:5173`
- AI Service runs on `http://localhost:8000`

## Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/deepshield
JWT_SECRET=your_jwt_secret_key_here
AI_SERVICE_URL=http://localhost:8000
```

## Mock AI Models

Currently uses mock detection functions. For production:

1. **Audio**: Implement MFCC feature extraction + pretrained deepfake audio model
2. **Video**: Implement frame analysis + face detection model
3. **Text**: Use BERT-based phishing detection model

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License