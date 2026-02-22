# Troubleshooting Guide

## Common Issues & Solutions

### Frontend Issues

#### Issue: "Cannot find module" errors
```
Error: Cannot find module 'react'
```
**Solution:**
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Issue: Port 3000 already in use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution (Windows):**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution (macOS/Linux):**
```bash
lsof -i :3000
kill -9 <PID>
```

#### Issue: CORS errors
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Make sure backend is running on port 5000
- Check `.env` file has `REACT_APP_API_URL=http://localhost:5000/api`
- Verify `cors()` middleware is enabled in `server.js`

---

### Backend Issues

#### Issue: Cannot connect to MongoDB
```
MongooseError: Cannot connect to mongodb://localhost:27017/deepguard
```
**Solution:**
```bash
# Check if MongoDB is running
mongosh

# If not running, start MongoDB
mongod  # Windows / macOS / Linux

# Or use MongoDB Compass GUI
```

#### Issue: File upload fails
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```
**Solution:**
```bash
# Create uploads directory
mkdir server/uploads

# Or check folder permissions
chmod 755 server/uploads  # Linux/macOS
```

#### Issue: JWT token errors
```
Error: Invalid token
```
**Solution:**
- Make sure JWT_SECRET is set in `.env`
- Verify token is being sent in Authorization header: `Bearer {token}`
- Token might be expired (30 days validity)
- Register/login again to get new token

#### Issue: Package installation fails
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```
**Solution:**
```bash
npm install --legacy-peer-deps
```

---

### AI Model Issues

#### Issue: Python dependencies won't install
```
ERROR: Could not find a version that satisfies the requirement torch
```
**Solution:**
```bash
# Update pip first
pip install --upgrade pip

# Install dependencies one by one
pip install numpy
pip install torch torchvision
pip install fastapi uvicorn
```

#### Issue: PyTorch/TensorFlow import error
```
ModuleNotFoundError: No module named 'torch'
```
**Solution:**
```bash
# Make sure virtual environment is activated
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate  # Windows

# Reinstall
pip install -r requirements.txt
```

#### Issue: Port 8000 already in use
```
ERROR: Application startup failure
OSError: [Errno 48] Address already in use
```
**Solution:**
```bash
# Change port in main.py
# Or kill the process using port 8000
```

#### Issue: Model loading fails
```
RuntimeError: Cannot find models
```
**Solution:**
- Models will be automatically downloaded on first run
- Requires internet connection and ~2-3GB disk space
- Check available disk space: `df -h` (Linux/macOS) or `dir` (Windows)

---

### Database Issues

#### Issue: MongoDB connection timeout
```
MongooseError: timeout
```
**Solution:**
```bash
# Increase connection timeout
MONGODB_URI=mongodb://localhost:27017/deepguard?connectTimeoutMS=10000
```

#### Issue: Duplicate key error
```
E11000 duplicate key error
```
**Solution:**
```bash
# This means a unique field (like email) already exists
# Ensure you're using different email for registration
# Or drop the collection and recreate:

mongosh
use deepguard
db.users.deleteMany({})  # Clear all users
```

---

### Docker Issues

#### Issue: Docker containers won't start
```
ERROR: Service 'backend' failed to build
```
**Solution:**
```bash
# Clean up and rebuild
docker-compose down
docker system prune -a
docker-compose up --build
```

#### Issue: Port conflicts in Docker
```
ERROR: driver failed programming external connectivity
```
**Solution:**
```bash
# Change ports in docker-compose.yml
# Or stop conflicting containers
docker ps
docker stop <CONTAINER_ID>
```

---

### Network Issues

#### Issue: Components can't talk to each other
```
Error: Cannot reach http://localhost:5000/api
```
**Checklist:**
- [ ] Frontend running on port 3000
- [ ] Backend running on port 5000
- [ ] AI Model running on port 8000
- [ ] MongoDB running on port 27017
- [ ] `REACT_APP_API_URL` is correct in frontend
- [ ] `PYTHON_API_URL` is correct in backend `.env`
- [ ] No firewall blocking ports
- [ ] Check network tab in browser DevTools

#### Issue: Slowperformance
```
Uploads take forever
Detection takes too long
```
**Solutions:**
- Increase system RAM
- Close other applications
- Check file size (max 500MB)
- For GPU acceleration, install CUDA
- Use Docker for better resource allocation

---

### Security Issues

#### Issue: Password hashing not working
```
Stored password looks like plain text
```
**Solution:**
- Clear all users: `db.users.deleteMany({})`
- Restart backend
- Register new user

#### Issue: CORS blocking requests
```
No 'Access-Control-Allow-Origin' header
```
**Solution - Check server.js:**
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}))
```

---

## Debug Commands

### MongoDB
```bash
# Connect to MongoDB
mongosh

# List databases
show dbs

# Use database
use deepguard

# See collections
show collections

# Count users
db.users.countDocuments()

# View a user
db.users.findOne()

# View detections
db.detections.find().limit(5)
```

### Node.js
```bash
# Check version
node --version

# Run with debug output
DEBUG=* npm run dev

# Check npm cache
npm cache verify
```

### Python
```bash
# Check version
python --version
python3 --versionpython3 --version

# List installed packages
pip list

# Check virtual environment
which python  # Are you in venv?
```

---

## Performance Tuning

### Frontend
```javascript
// Use Code Splitting
const Upload = lazy(() => import('./pages/Upload'))

// Optimize images
<img src={url} alt="test" loading="lazy" />
```

### Backend
```javascript
// Add caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600')
  next()
})

// Enable compression
import compression from 'compression'
app.use(compression())
```

### Database
```javascript
// Add indexes
db.detections.createIndex({ userId: 1, createdAt: -1 })
db.users.createIndex({ email: 1 }, { unique: true })
```

---

## Getting Help

1. **Check GitHub Issues** - Search for similar problems
2. **Read Error Logs** - Look at console output carefully
3. **Check `.env` file** - Ensure all variables are set
4. **Restart Services** - Stop and restart all services
5. **Clear Cache** - `npm cache clean --force`
6. **Ask for Help** - Create a detailed GitHub issue with:
   - OS and version
   - Node/Python version
   - Error message and stack trace
   - Steps to reproduce

---

## Still Having Issues?

Create a GitHub Issue with:
```markdown
### Environment
- OS: Windows/macOS/Linux
- Node: 16/18
- Python: 3.8/3.9/3.10
- npm: v8/v9

### Error Message
[Paste full error here]

### Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

### Expected Behavior
[Describe what should happen]

### Actual Behavior
[Describe what actually happened]
```

---

Last Updated: January 2024
