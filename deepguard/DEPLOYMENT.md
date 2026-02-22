# Deployment Guide

## Table of Contents
1. [Production Deployment](#production-deployment)
2. [Heroku Deployment](#heroku-deployment)
3. [AWS Deployment](#aws-deployment)
4. [Google Cloud Deployment](#google-cloud-deployment)
5. [Docker Deployment](#docker-deployment)
6. [Environment Setup](#environment-setup)
7. [SSL/HTTPS](#ssltls-setup)
8. [Monitoring & Logging](#monitoring--logging)

## Production Deployment

### Pre-deployment Checklist

- [ ] All tests passing
- [ ] Security audit completed
- [ ] Environment variables configured
- [ ] Database backups set up
- [ ] SSL certificates obtained
- [ ] CDN configured
- [ ] Rate limiting enabled
- [ ] Error tracking configured
- [ ] Monitoring active
- [ ] Load balancer configured

### Code Compilation

```bash
# Build frontend
cd client
npm run build

# Optimize backend
cd ../server
npm ci --only=production

# Prepare AI model
cd ../ai-model
pip install -r requirements.txt --no-cache-dir
```

## Heroku Deployment

### Create Heroku App

```bash
heroku login
heroku create deepguard-app
heroku addons:create mongolab  # MongoDB
```

### Configure Environment

```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret
heroku config:set PYTHON_API_URL=https://deepguard-ai.herokuapp.com
```

### Deploy

```bash
# Backend
heroku create deepguard-backend
git push heroku main

# Frontend
npm run build
# Deploy to Netlify or Heroku

# AI Model
# See AI_MODEL_DEPLOYMENT.md
```

## AWS Deployment

### Using EC2

```bash
# Launch Ubuntu EC2 instance
# SSH into instance
ssh -i key.pem ubuntu@instance.amazonaws.com

# Install dependencies
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs python3-pip mongodb-org

# Clone and setup
git clone https://github.com/yourusername/deepguard.git
cd deepguard

# Setup frontend
cd client && npm install && npm run build

# Setup backend
cd ../server && npm install

# Setup AI model
cd ../ai-model && pip install -r requirements.txt

# Start services with PM2
npm install -g pm2
pm2 start server.js --name "deepguard-backend"
pm2 start "python main.py" --name "deepguard-ai" --interpreter python3
```

### Using AWS Elastic Beanstalk

```bash
pip install awsebcli
eb init
eb create deepguard-env
eb deploy
```

### Using RDS for Database

```bash
# Create RDS instance from AWS Console
# Update MONGODB_URI to RDS endpoint
heroku config:set MONGODB_URI=mongodb://user:pass@rds-endpoint:27017/deepguard
```

## Google Cloud Deployment

### Using Cloud Run

```bash
# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash

# Authenticate
gcloud auth login
gcloud config set project PROJECT_ID

# Deploy backend
gcloud run deploy deepguard-backend --source . --region us-central1

# Deploy AI model
gcloud run deploy deepguard-ai --source ./ai-model --region us-central1
```

### Using Google Cloud VM

```bash
# Create compute instance
gcloud compute instances create deepguard-vm --zone us-central1-a

# SSH and setup
gcloud compute ssh deepguard-vm --zone us-central1-a

# Follow EC2 setup instructions
```

## Docker Deployment

### Using Docker Hub

```bash
# Login to Docker Hub
docker login

# Build images
docker build -t yourusername/deepguard-backend ./server
docker build -t yourusername/deepguard-ai ./ai-model
docker build -t yourusername/deepguard-frontend ./client

# Push to Docker Hub
docker push yourusername/deepguard-backend
docker push yourusername/deepguard-ai
docker push yourusername/deepguard-frontend
```

### Using Docker Compose (Production)

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend

  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASS}
    volumes:
      - mongo_data:/data/db

  backend:
    image: yourusername/deepguard-backend
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://${MONGO_USER}:${MONGO_PASS}@mongodb:27017/deepguard

  ai-model:
    image: yourusername/deepguard-ai
    environment:
      PYTHONUNBUFFERED: 1

  frontend:
    image: yourusername/deepguard-frontend

volumes:
  mongo_data:
```

## Environment Setup

### Production Environment Variables

#### Backend (.env)
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/deepguard
JWT_SECRET=use_a_strong_random_string_here_min_32_chars
PYTHON_API_URL=https://ai.yourdomain.com
CORS_ORIGIN=https://yourdomain.com
```

#### Frontend (.env)
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENV=production
```

#### AI Model (.env)
```
PORT=8000
ENVIRONMENT=production
PYTHONUNBUFFERED=1
```

## SSL/TLS Setup

### Using Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com -d api.yourdomain.com

# Update nginx config
sudo certbot --nginx
```

### Using Cloudflare

1. Add domain to Cloudflare
2. Change nameservers
3. Enable SSL (Flexible or Full)
4. Add page rules and cache settings

## Monitoring & Logging

### Application Monitoring

#### Using PM2 Plus
```bash
pm2 plus  # Activate service
pm2 start server.js --watch --max-memory-restart 500M
pm2 save
pm2 startup
```

#### Using New Relic
```javascript
// At the top of server.js
require('newrelic')
```

### Logging

#### Using ELK Stack
```bash
# Install Elasticsearch, Logstash, Kibana
docker-compose -f docker-compose.elk.yml up

# Configure logging in Node
const elasticsearch = require('elasticsearch')
const log = new elasticsearch.Client()
```

#### Using Datadog
```bash
npm install dd-trace
```

### Database Monitoring

```bash
# MongoDB Atlas Monitoring
# 1. Go to MongoDB Atlas Dashboard
# 2. Enable Performance Advisor
# 3. Set up alerts for:
#    - High memory usage
#    - High CPU usage
#    - Connection count
#    - Query performance
```

## Performance Optimization

### Frontend CDN

```javascript
// Update API URL based on region
const API_URL = process.env.REACT_APP_API_URL
const CDN_URL = 'https://cdn.yourdomain.com'

// Use CDN for assets
<img src={`${CDN_URL}/images/logo.png`} />
```

### Backend Caching

```javascript
// Redis caching
import redis from 'redis'
const client = redis.createClient()

app.use((req, res, next) => {
  const key = `${req.path}:${req.method}`
  client.get(key, (err, data) => {
    if (data) return res.json(JSON.parse(data))
    next()
  })
})
```

### Database Optimization

```javascript
// Connection pooling
mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 5,
})

// Query optimization
db.detections.createIndex({ userId: 1, createdAt: -1 })
```

## Health Checks

### Setup Health Check Endpoint

```javascript
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  })
})
```

### Configure Load Balancer

Most cloud providers auto-check `/health` endpoint every 10 seconds.

## Backup & Recovery

### MongoDB Backup

```bash
# Backup
mongodump --uri "mongodb://user:pass@host:port/deepguard" --out ./backup

# Restore
mongorestore --uri "mongodb://user:pass@host:port/deepguard" ./backup/deepguard
```

### Database Replication

Use MongoDB Atlas automatic backups:
1. Go to Atlas Dashboard
2. Enable continuous backups
3. Set retention policy (7-90 days)
4. Test restore procedures monthly

## Scaling Strategy

### Horizontal Scaling

```bash
# Load balance multiple backend instances
# Use Nginx upstream
upstream backend {
  server backend1:5000;
  server backend2:5000;
  server backend3:5000;
}

# Auto-scaling with Kubernetes
kubectl scale deployment deepguard-backend --replicas 5
```

### Vertical Scaling

```bash
# Increase server resources
# Monitor: RAM, CPU, Disk usage
# Scale when usage > 70%
```

## Security in Production

- ✅ Enable HTTPS/SSL
- ✅ Use environment variables
- ✅ Enable rate limiting
- ✅ Implement CORS properly
- ✅ Use secure headers
- ✅ Regular security audits
- ✅ Keep dependencies updated
- ✅ Enable database authentication
- ✅ Setup firewalls
- ✅ Monitor for suspicious activity

## Troubleshooting Deployment

### Check Logs
```bash
# Backend logs
pm2 logs deepguard-backend

# System logs
sudo journalctl -u deepguard -f
```

### Common Issues

1. **Database Connection Failed**
   - Check MONGODB_URI format
   - Verify IP whitelist in MongoDB Atlas
   - Check credentials

2. **Port Already in Use**
   - Kill existing process
   - Change port in .env

3. **High Memory Usage**
   - Check for memory leaks
   - Implement caching
   - Use garbage collection

---

For more help, check the [Troubleshooting Guide](./TROUBLESHOOTING.md)

Last Updated: January 2024
