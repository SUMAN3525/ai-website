# Quick Start Script

#!/bin/bash

echo "🚀 DeepGuard Setup Script"
echo "========================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${BLUE}Checking prerequisites...${NC}"
command -v node >/dev/null 2>&1 || { echo "Node.js is required. Install from https://nodejs.org/"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "Python 3 is required. Install from https://www.python.org/"; exit 1; }
command -v mongosh >/dev/null 2>&1 || { echo "MongoDB is required. Install from https://www.mongodb.com/"; exit 1; }

echo -e "${GREEN}✓ All prerequisites installed${NC}"

# Setup Frontend
echo -e "\n${BLUE}Setting up frontend...${NC}"
cd client
npm install
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# Setup Backend
echo -e "\n${BLUE}Setting up backend...${NC}"
cd ../server
npm install
cp .env.example .env
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Setup AI Model
echo -e "\n${BLUE}Setting up AI model...${NC}"
cd ../ai-model
python3 -m venv venv
source venv/bin/activate || . venv/Scripts/activate
pip install --upgrade pip
pip install -r requirements.txt
echo -e "${GREEN}✓ AI model dependencies installed${NC}"

# Create .env files
echo -e "\n${BLUE}Creating environment files...${NC}"
cd ../server
cat > .env << 'EOF'
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/deepguard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PYTHON_API_URL=http://localhost:8000
EOF
echo -e "${GREEN}✓ Backend .env created${NC}"

echo -e "\n${GREEN}✓ Setup complete!${NC}"
echo -e "\n${BLUE}Next steps:${NC}"
echo "1. Start MongoDB: mongod"
echo "2. Start Backend: cd server && npm run dev"
echo "3. Start Frontend: cd client && npm run dev"
echo "4. Start AI Model: cd ai-model && source venv/bin/activate && python main.py"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:5000"
echo "AI Model: http://localhost:8000"
