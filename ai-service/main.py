from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import librosa
import cv2
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import pickle
import os
from transformers import pipeline
import torch

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock models - in production, load real pretrained models
audio_model = None  # Would load a real audio detection model
video_model = None  # Would load a real video detection model
text_classifier = pipeline("text-classification", model="distilbert-base-uncased-finetuned-sst-2-english")

def mock_audio_detection(file_path):
    # Mock: return random probability
    return np.random.uniform(0.1, 0.9)

def mock_video_detection(file_path):
    # Mock: return random probability
    return np.random.uniform(0.1, 0.9)

def mock_text_detection(text):
    # Use sentiment analysis as mock phishing detection
    result = text_classifier(text)[0]
    # Convert sentiment to scam probability (negative sentiment = higher scam risk)
    if result['label'] == 'NEGATIVE':
        return result['score']  # Higher score means more negative = higher scam risk
    else:
        return 1 - result['score']  # Lower scam risk

def calculate_trust_score(audio_score=None, video_score=None, text_score=None, metadata_score=0.8):
    scores = []
    weights = []

    if audio_score is not None:
        scores.append(audio_score)
        weights.append(0.3)

    if video_score is not None:
        scores.append(video_score)
        weights.append(0.3)

    if text_score is not None:
        scores.append(text_score)
        weights.append(0.2)

    scores.append(metadata_score)
    weights.append(0.2)

    trust_score = sum(s * w for s, w in zip(scores, weights)) * 100

    if trust_score >= 70:
        risk_level = "Safe"
    elif trust_score >= 40:
        risk_level = "Suspicious"
    else:
        risk_level = "High Risk"

    return trust_score, risk_level

@app.post("/analyze/audio")
async def analyze_audio(file: UploadFile = File(...)):
    # Save file temporarily
    file_path = f"temp_{file.filename}"
    with open(file_path, "wb") as f:
        f.write(await file.read())

    # Mock analysis
    audio_score = mock_audio_detection(file_path)

    trust_score, risk_level = calculate_trust_score(audio_score=audio_score)

    # Clean up
    os.remove(file_path)

    return {
        "trustScore": round(trust_score, 2),
        "riskLevel": risk_level,
        "details": {
            "audioScore": round(audio_score * 100, 2),
            "metadataScore": 80
        }
    }

@app.post("/analyze/video")
async def analyze_video(file: UploadFile = File(...)):
    file_path = f"temp_{file.filename}"
    with open(file_path, "wb") as f:
        f.write(await file.read())

    video_score = mock_video_detection(file_path)

    trust_score, risk_level = calculate_trust_score(video_score=video_score)

    os.remove(file_path)

    return {
        "trustScore": round(trust_score, 2),
        "riskLevel": risk_level,
        "details": {
            "videoScore": round(video_score * 100, 2),
            "metadataScore": 80
        }
    }

@app.post("/analyze/text")
async def analyze_text(text: str = Form(...)):
    text_score = mock_text_detection(text)

    trust_score, risk_level = calculate_trust_score(text_score=text_score)

    return {
        "trustScore": round(trust_score, 2),
        "riskLevel": risk_level,
        "details": {
            "textScore": round(text_score * 100, 2),
            "metadataScore": 80
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)