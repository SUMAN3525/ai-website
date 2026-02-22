# Setup & Installation Guide

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Windows Setup](#windows-setup)
3. [macOS Setup](#macos-setup)
4. [Linux Setup](#linux-setup)
5. [Docker Setup](#docker-setup)
6. [Environment Variables](#environment-variables)
7. [Troubleshooting](#troubleshooting)

## System Requirements

### Minimum Requirements
- **CPU**: Quad-core processor
- **RAM**: 8GB
- **Storage**: 50GB free space
- **OS**: Windows 10+, macOS 10.14+, or Linux

### Recommended Requirements
- **CPU**: 8+ cores
- **RAM**: 16GB+
- **Storage**: 100GB+ SSD
- **GPU**: NVIDIA CUDA-capable (optional, for faster AI inference)

## Windows Setup

### Step 1: Install Prerequisites

#### Node.js
```bash
# Download and install from https://nodejs.org/ (LTS version)
# Or use Chocolatey:
choco install nodejs
```

#### Python
```bash
# Download from https://www.python.org/downloads/
# Or use Chocolatey:
choco install python
```

#### MongoDB
```bash
# Download from https://www.mongodb.com/try/download/community
# Or use Chocolatey:
choco install mongodb
```

#### Git
```bash
choco install git
```

### Step 2: Clone Repository
```bash
git clone https://github.com/yourusername/deepguard.git
cd deepguard
```

### Step 3: Frontend Setup
```bash
cd client
npm install
npm run dev
```

### Step 4: Backend Setup
```bash
cd ../server
npm install
copy .env.example .env
# Edit .env file with your settings
npm run dev
```

### Step 5: AI Model Setup
```bash
cd ../ai-model

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
python main.py
```

## macOS Setup

### Step 1: Install Prerequisites

#### Using Homebrew
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install dependencies
brew install node python mongodb-community git
brew services start mongodb-community
```

### Step 2: Clone & Setup
```bash
git clone https://github.com/yourusername/deepguard.git
cd deepguard

# Frontend
cd client && npm install && npm run dev &

# Backend (new terminal)
cd server && npm install && npm run dev &

# AI Model (new terminal)
cd ai-model
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

## Linux Setup

### Step 1: Install Prerequisites (Ubuntu/Debian)
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python
sudo apt install -y python3 python3-venv python3-pip

# Install MongoDB
sudo apt install -y mongodb-org
sudo systemctl start mongod

# Install Git
sudo apt install -y git
```

### Step 2: Clone & Setup
```bash
git clone https://github.com/yourusername/deepguard.git
cd deepguard

# Frontend
cd client && npm install && npm run dev &

# Backend (new terminal)
cd server && npm install && npm run dev &

# AI Model (new terminal)
cd ai-model
python3 -m venv venv
source venv/bin/activate
pip3 install -r requirements.txt
python3 main.py
```

## Docker Setup

### Quick Start with Docker Compose
```bash
# Make sure Docker is installed
# https://docs.docker.com/get-docker/

# Run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Build Individual Services
```bash
# Frontend
docker build -t deepguard-frontend ./client

# Backend
docker build -t deepguard-backend ./server

# AI Model
docker build -t deepguard-ai ./ai-model

# Run containers
docker run -p 3000:3000 deepguard-frontend
docker run -p 5000:5000 deepguard-backend
docker run -p 8000:8000 deepguard-ai
```

## Environment Variables

### Server (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/deepguard
JWT_SECRET=your_super_secret_key_here
PYTHON_API_URL=http://localhost:8000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Python AI Model (.env)
```
PORT=8000
ENVIRONMENT=development
```

## Verification Checklist

After setup, verify everything is working:

- [ ] Frontend loads at `http://localhost:3000`
- [ ] Backend API responds at `http://localhost:5000/api/health`
- [ ] AI Model API responds at `http://localhost:8000/health`
- [ ] MongoDB is running and can be connected
- [ ] Can register a new user
- [ ] Can login with credentials
- [ ] Can upload an image
- [ ] Can see detection results

## Performance Optimization

### Frontend
```bash
# Build for production
cd client
npm run build

# Test production build locally
npx serve -s dist -l 3000
```

### Backend
```bash
# Enable clustering for multiple cores
# Add to server.js

import cluster from 'cluster'
import os from 'os'

if (cluster.isMaster) {
  for (let i = 0; i < os.cpus().length; i++) {
    cluster.fork()
  }
}
```

### Database
```bash
# Create indexes for better performance
# The indexes are already created in mongodb-schema.js
```

## Next Steps

1. Read [USAGE.md](./docs/USAGE.md) for feature documentation
2. Check [API.md](./docs/API.md) for API endpoints
3. Review [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for production setup
4. Look at [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute

---

For issues or questions, please check [Troubleshooting](#troubleshooting) or create a GitHub issue.
