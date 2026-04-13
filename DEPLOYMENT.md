# Deployment Guide for DeepShield

## Table of Contents
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Production Deployment](#production-deployment)
4. [Environment Variables](#environment-variables)

---

## Local Development

### Prerequisites
- Node.js v16+
- Python 3.8+
- MongoDB
- Git

### Setup Steps

1. **Clone Repository**
```bash
git clone https://github.com/YashikaChandra06/AI-Detection-System.git
cd AI-Detection-System
```

2. **Install Dependencies**
```bash
# Backend
cd server
npm install
cd ..

# Frontend
cd client
npm install
cd ..

# AI Service
cd ai-service
python -m venv venv
```

On Windows:
```bash
venv\Scripts\activate
```

On macOS/Linux:
```bash
source venv/bin/activate
```

```bash
pip install -r requirements.txt
```

3. **Configure Environment Variables**

Create `.env` in `server/`:
```env
MONGODB_URI=mongodb://localhost:27017/deepshield
JWT_SECRET=your_jwt_secret_key_here
AI_SERVICE_URL=http://localhost:8000
PORT=5000
NODE_ENV=development
```

4. **Start Services**

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - AI Service:**
```bash
cd ai-service
source venv/bin/activate  # venv\Scripts\activate on Windows
python main.py
```

**Terminal 3 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 4 - Frontend:**
```bash
cd client
npm run dev
```

5. **Access Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- AI Service: http://localhost:8000

---

## Docker Deployment

### Prerequisites
- Docker
- Docker Compose

### Build and Run

1. **Build Containers**
```bash
docker-compose build
```

2. **Start Services**
```bash
docker-compose up
```

3. **Access Application**
- Frontend: http://localhost
- Backend API: http://localhost:5000/api
- AI Service: http://localhost:8000

### Stop Services
```bash
docker-compose down
```

---

## Production Deployment

### Heroku Deployment

#### 1. Backend Deployment

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
cd server
heroku create your-app-name-api

# Set environment variables
heroku config:set MONGODB_URI=<your_mongodb_uri>
heroku config:set JWT_SECRET=<your_jwt_secret>
heroku config:set AI_SERVICE_URL=<your_ai_service_url>

# Deploy
git push heroku main
```

#### 2. AI Service Deployment

Deploy to a service like:
- Google Cloud Run
- AWS Lambda
- Azure Container Instances
- Railway

#### 3. Frontend Deployment (Vercel/Netlify)

```bash
# Using Netlify
cd client
netlify deploy --prod

# Or using Vercel
vercel --prod
```

### AWS Deployment

1. **Frontend to S3 + CloudFront**
```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name
```

2. **Backend to EC2 + RDS**
- Create EC2 instance
- Install Node.js
- Configure nginx as reverse proxy
- Deploy using pm2

3. **AI Service to Lambda**
- Containerize and upload to ECR
- Create Lambda function from container

---

## Environment Variables

### Server
```env
# Database
MONGODB_URI=mongodb://localhost:27017/deepshield

# Security
JWT_SECRET=your_jwt_secret_key_minimum_32_characters

# Services
AI_SERVICE_URL=http://localhost:8000

# Server
PORT=5000
NODE_ENV=production
```

### Client
```env
VITE_API_URL=http://localhost:5000/api
```

### AI Service (Python)
```env
# No special env vars required for basic setup
# Can add for advanced features
```

---

## Monitoring and Maintenance

### Logs
```bash
# Backend logs
pm2 logs

# Frontend build logs
vercel logs

# AI Service logs
docker logs deepshield-ai
```

### Database Backups
```bash
# MongoDB backup
mongodump --uri "mongodb://localhost:27017/deepshield"

# MongoDB restore
mongorestore dump/
```

### Performance Optimization

1. **Frontend**
   - Enable gzip compression
   - Minify assets
   - Use CDN for static files

2. **Backend**
   - Enable caching headers
   - Use pagination for large queries
   - Monitor response times

3. **AI Service**
   - Cache model predictions
   - Optimize inference time
   - Use GPU if available

---

## Troubleshooting

### MongoDB Connection Error
```bash
# Check MongoDB is running
mongod --version

# Start MongoDB
mongod
```

### Port Already in Use
```bash
# Find process using port (e.g., 5000)
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
Ensure backend CORS is configured:
```javascript
app.use(cors());
```

---

## Support

For issues and support:
- Create an issue on GitHub
- Check API documentation in `API_DOCUMENTATION.md`
- Review logs for debugging