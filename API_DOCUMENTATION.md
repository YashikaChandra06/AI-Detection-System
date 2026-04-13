# DeepShield API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
All protected endpoints require the `Authorization` header:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## Authentication Endpoints

### Register User
- **POST** `/auth/register`
- **Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```
- **Response:**
```json
{
  "user": {
    "_id": "string",
    "username": "string",
    "email": "string"
  },
  "token": "string"
}
```

### Login User
- **POST** `/auth/login`
- **Body:**
```json
{
  "email": "string",
  "password": "string"
}
```
- **Response:**
```json
{
  "user": {
    "_id": "string",
    "username": "string",
    "email": "string"
  },
  "token": "string"
}
```

### Get User Profile
- **GET** `/auth/profile`
- **Authentication:** Required
- **Response:**
```json
{
  "_id": "string",
  "username": "string",
  "email": "string",
  "createdAt": "ISO 8601 date",
  "updatedAt": "ISO 8601 date"
}
```

---

## Analysis Endpoints

### Analyze Audio
- **POST** `/analyze/audio`
- **Authentication:** Required
- **Content-Type:** `multipart/form-data`
- **Parameters:**
  - `audio` (file) - Audio file (.mp3, .wav)
- **Response:**
```json
{
  "trustScore": 75.5,
  "riskLevel": "Safe",
  "details": {
    "audioScore": 75.5,
    "metadataScore": 80
  }
}
```

### Analyze Video
- **POST** `/analyze/video`
- **Authentication:** Required
- **Content-Type:** `multipart/form-data`
- **Parameters:**
  - `video` (file) - Video file (.mp4)
- **Response:**
```json
{
  "trustScore": 62.3,
  "riskLevel": "Suspicious",
  "details": {
    "videoScore": 62.3,
    "metadataScore": 80
  }
}
```

### Analyze Text
- **POST** `/analyze/text`
- **Authentication:** Required
- **Content-Type:** `application/json`
- **Body:**
```json
{
  "text": "string"
}
```
- **Response:**
```json
{
  "trustScore": 45.2,
  "riskLevel": "Suspicious",
  "details": {
    "textScore": 45.2,
    "metadataScore": 80
  }
}
```

---

## History Endpoints

### Get Scan History
- **GET** `/history`
- **Authentication:** Required
- **Response:**
```json
[
  {
    "_id": "string",
    "userId": "string",
    "type": "audio|video|text",
    "fileName": "string or null",
    "content": "string or null",
    "trustScore": 75.5,
    "riskLevel": "Safe|Suspicious|High Risk",
    "details": {
      "audioScore": "number or undefined",
      "videoScore": "number or undefined",
      "textScore": "number or undefined",
      "metadataScore": "number"
    },
    "createdAt": "ISO 8601 date",
    "updatedAt": "ISO 8601 date"
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error description"
}
```

### 401 Unauthorized
```json
{
  "message": "Please authenticate"
}
```

### 500 Server Error
```json
{
  "message": "Error message",
  "error": "Error details"
}
```

---

## Trust Score Calculation

The final trust score is calculated as a weighted average:

- **Audio Score**: 30% weight
- **Video Score**: 30% weight
- **Text Score**: 20% weight
- **Metadata Score**: 20% weight

### Risk Levels
- **Safe**: Trust Score >= 70
- **Suspicious**: Trust Score 40-69
- **High Risk**: Trust Score < 40

---

## Example Usage

### Register and Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Analyze Text
```bash
curl -X POST http://localhost:5000/api/analyze/text \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"text":"Your text to analyze"}'
```

### Analyze Audio
```bash
curl -X POST http://localhost:5000/api/analyze/audio \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "audio=@audio.mp3"
```