#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}DeepShield Setup Script${NC}"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "Node.js is required but not installed."
  exit 1
fi

# Check Python
if ! command -v python &> /dev/null; then
  echo "Python is required but not installed."
  exit 1
fi

# Check MongoDB
if ! command -v mongod &> /dev/null; then
  echo "MongoDB is required but not installed."
  exit 1
fi

echo -e "${GREEN}✓ All dependencies installed${NC}"
echo ""

# Navigate to server
echo -e "${BLUE}Setting up server...${NC}"
cd server
npm install
echo -e "${GREEN}✓ Server setup complete${NC}"
echo ""

# Navigate to client
echo -e "${BLUE}Setting up client...${NC}"
cd ../client
npm install
echo -e "${GREEN}✓ Client setup complete${NC}"
echo ""

# Setup AI service
echo -e "${BLUE}Setting up AI service...${NC}"
cd ../ai-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
echo -e "${GREEN}✓ AI service setup complete${NC}"
echo ""

echo -e "${GREEN}Setup complete!${NC}"
echo ""
echo -e "${BLUE}To start the application:${NC}"
echo "1. Start MongoDB: mongod"
echo "2. In another terminal, start AI Service: cd ai-service && python main.py"
echo "3. In another terminal, start Backend: cd server && npm run dev"
echo "4. In another terminal, start Frontend: cd client && npm run dev"
echo ""
echo "Frontend will be available at http://localhost:5173"