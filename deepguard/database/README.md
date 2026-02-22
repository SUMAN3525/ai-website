# MongoDB Setup Instructions

## Connection String

Replace `MONGODB_URI` in `.env` file with your MongoDB connection string.

### Local Development (MongoDB on localhost):
```
mongodb://localhost:27017/deepguard
```

### MongoDB Atlas (Cloud):
```
mongodb+srv://username:password@cluster.mongodb.net/deepguard?retryWrites=true&w=majority
```

## Setup Steps

### 1. Start MongoDB (Local)
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
# or
mongod
```

### 2. Create Database and Collections
Connect to MongoDB shell and run:
```bash
mongosh
# Then paste contents of mongodb-schema.js
```

Or use MongoDB Compass GUI to create collections with validators.

### 3. Verify Setup
```bash
mongosh
use deepguard
show collections
```

You should see `users` and `detections` collections.
