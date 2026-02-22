# Development Guide

## Project Overview

DeepGuard is a full-stack application with three main services:
1. **Frontend** (React + Vite) - User interface
2. **Backend** (Express + Node.js) - API and business logic
3. **AI Model** (FastAPI + Python) - Machine learning inference

## Development Workflow

### Daily Development

```bash
# Terminal 1: Frontend
cd client
npm run dev

# Terminal 2: Backend
cd server
npm run dev

# Terminal 3: AI Model
cd ai-model
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py

# Optional Terminal 4: MongoDB
mongod
```

### Code Structure

#### Frontend (`client/src/`)
```
src/
├── pages/          # Full page components
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Upload.jsx
│   ├── Results.jsx
│   ├── Dashboard.jsx
│   └── AdminDashboard.jsx
├── components/     # Reusable components
│   ├── Navbar.jsx
│   ├── FileUpload.jsx
│   ├── ProgressBar.jsx
│   └── ConfidenceCard.jsx
├── store/          # Zustand state management
│   └── authStore.js
├── utils/          # Helper functions
│   ├── api.js      # Axios instance & API calls
│   └── helpers.js  # Utility functions
└── index.css       # Global styles
```

#### Backend (`server/`)
```
├── models/         # MongoDB schemas
│   ├── User.js
│   └── Detection.js
├── routes/         # API routes
│   ├── auth.js
│   ├── upload.js
│   └── detection.js
├── controllers/    # Route handlers
│   ├── authController.js
│   ├── uploadController.js
│   └── detectionController.js
├── middleware/     # Custom middleware
│   ├── auth.js     # JWT verification
│   ├── errorHandler.js
│   └── multer.js   # File upload config
├── utils/          # Helper functions
│   └── helpers.js
├── uploads/        # Uploaded files
└── server.js       # Main app file
```

#### AI Model (`ai-model/`)
```
├── models/         # ML models
│   └── detector.py # Detection logic
├── routes/         # API endpoints
│   └── detection.py
├── utils/          # Helpers
│   └── logger.py
└── main.py         # FastAPI app
```

## Adding New Features

### Add Image Detection Model

In `ai-model/models/detector.py`:
```python
def get_custom_model():
    """Load your custom model"""
    model = torch.load('path/to/model.pth')
    return model

def predict_image(image_path):
    # Use your custom model
    model = get_custom_model()
    # ... inference logic
```

### Add New API Endpoint

1. **Create Route** - `server/routes/newFeature.js`:
```javascript
import express from 'express'
import { newAction } from '../controllers/newController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()
router.post('/action', verifyToken, newAction)
export default router
```

2. **Create Controller** - `server/controllers/newController.js`:
```javascript
export const newAction = async (req, res, next) => {
  try {
    // Logic here
    res.json({ message: 'Success' })
  } catch (err) {
    next(err)
  }
}
```

3. **Add Route to server.js**:
```javascript
import newFeatureRoutes from './routes/newFeature.js'
app.use('/api/new', newFeatureRoutes)
```

### Add New Frontend Page

1. **Create Page Component** - `client/src/pages/NewPage.jsx`:
```javascript
import { useState, useEffect } from 'react'

export default function NewPage() {
  return (
    <div className="min-h-screen px-4 py-12">
      {/* Your content */}
    </div>
  )
}
```

2. **Add Route** - `client/src/App.jsx`:
```javascript
import NewPage from './pages/NewPage'

// In Routes:
<Route path="/new-page" element={<NewPage />} />
```

## Testing

### Frontend Testing
```javascript
// Example using React Testing Library
import { render, screen } from '@testing-library/react'
import Login from './Login'

test('renders login form', () => {
  render(<Login />)
  expect(screen.getByText(/Login/i)).toBeInTheDocument()
})
```

### Backend Testing
```javascript
// Example using Jest
describe('Auth Controller', () => {
  it('should register a user', async () => {
    // Test logic
  })
})
```

### API Testing with cURL
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test with auth
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/auth/profile
```

## Deployment Checklist

- [ ] Update version in `package.json`
- [ ] Run tests: `npm test`
- [ ] Build frontend: `npm run build` (from client/)
- [ ] Check environment variables for production
- [ ] Update MONGODB_URI to production database
- [ ] Set secure JWT_SECRET
- [ ] Run database migrations
- [ ] Check CORS settings for production domain
- [ ] Enable rate limiting
- [ ] Add logging and monitoring
- [ ] Test file upload with larger files
- [ ] Verify SSL/HTTPS enabled

## Performance Tips

### Frontend
- Lazy load routes with `React.lazy()`
- Use `memo()` for expensive components
- Optimize images with modern formats (WebP)
- Minimize bundle size with tree shaking

### Backend
- Use connection pooling for database
- Implement response caching
- Add pagination for large queries
- Use async operations for I/O

### Database
- Create proper indexes
- Archive old records
- Monitor query performance
- Use aggregation pipelines for complex queries

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git add .
git commit -m "feat: add amazing feature"

# Push to remote
git push origin feature/amazing-feature

# Create Pull Request on GitHub
```

## Commit Message Convention

```
feat: add new feature
fix: fix a bug
docs: update documentation
style: formatting or missing semicolons
refactor: code restructuring
test: adding or updating tests
chore: dependency updates
```

## Environment-Specific Configuration

### Development
```
NODE_ENV=development
DEBUG=true
CORS=*
JWT_EXPIRES=30d
```

### Production
```
NODE_ENV=production
DEBUG=false
CORS=https://yourdomain.com
JWT_EXPIRES=7d
MONGODB_URI=mongodb+srv://prod...
```

## Monitoring & Logging

Add logging to track issues:
```javascript
import logger from './utils/logger'

logger.info('User logged in', { userId })
logger.error('Database error', { error })
logger.warn('High memory usage')
```

## Security Best Practices

1. **Input Validation**
```javascript
const { body, validationResult } = require('express-validator')

router.post('/user', 
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors })
    }
  }
)
```

2. **Rate Limiting**
```javascript
const rateLimit = require('express-rate-limit')
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})
app.use('/api/', limiter)
```

3. **SQL/NoSQL Injection Prevention**
- Use parameterized queries (Mongoose does this by default)
- Validate and sanitize inputs
- Use ORM/ODM instead of raw queries

## Common Development Tasks

### Reset Database
```bash
mongosh
use deepguard
db.dropDatabase()
# Then recreate indexes from mongodb-schema.js
```

### Clear Cache
```bash
npm cache clean --force
rm -rf client/node_modules server/node_modules
```

### Update Dependencies
```bash
npm update  # Each directory

# Or check for outdated packages
npm outdated
```

### Debug Mode
```bash
# Node.js debug
DEBUG=* npm run dev

# Python debug
python -m pdb main.py
```

## Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [FastAPI Tutorial](https://fastapi.tiangolo.com)
- [PyTorch Documentation](https://pytorch.org/docs)

---

Happy coding! 🚀
