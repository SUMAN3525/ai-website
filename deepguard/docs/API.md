# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require a JWT token in the Authorization header:

```
Authorization: Bearer {token}
```

---

## Authentication Endpoints

### Register User

**Endpoint:** `POST /auth/register`

**No authentication required**

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "token": "jwt_token_here"
}
```

**Errors:**
- 400: Validation error (missing fields, invalid email, weak password)
- 400: Email already registered

---

### Login User

**Endpoint:** `POST /auth/login`

**No authentication required**

**Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  },
  "token": "jwt_token_here"
}
```

**Errors:**
- 400: Missing email or password
- 401: Invalid credentials

---

### Get User Profile

**Endpoint:** `GET /auth/profile`

**Authentication required**

**Response (200):**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "isAdmin": false,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## Upload Endpoints

### Upload Image

**Endpoint:** `POST /upload/image`

**Authentication required**

**Content-Type:** `multipart/form-data`

**Parameters:**
- `file` (required): Image file (JPG, PNG, GIF, WebP)
  - Max size: 500MB

**Response (200):**
```json
{
  "message": "Image uploaded successfully",
  "detectionId": "detection_id"
}
```

**Errors:**
- 400: No file provided
- 400: Invalid file type
- 413: File too large

---

### Upload Video

**Endpoint:** `POST /upload/video`

**Authentication required**

**Content-Type:** `multipart/form-data`

**Parameters:**
- `file` (required): Video file (MP4, MOV, AVI)
  - Max size: 500MB

**Response (200):**
```json
{
  "message": "Video uploaded successfully",
  "detectionId": "detection_id"
}
```

---

## Detection Endpoints

### Get Detection Result

**Endpoint:** `GET /detection/{id}`

**Authentication required**

**Path Parameters:**
- `id` (required): Detection ID

**Response (200):**
```json
{
  "_id": "detection_id",
  "userId": "user_id",
  "fileName": "image.jpg",
  "fileType": "image",
  "fileUrl": "/uploads/1234567-abc123.jpg",
  "fileSize": 1024000,
  "result": {
    "verdict": "REAL",
    "confidence": 25.5,
    "accuracy": 98.2,
    "modelUsed": "ResNet50-CNN",
    "processingTime": 2.5
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:35:00Z"
}
```

**Errors:**
- 404: Detection not found
- 403: Not authorized to view this detection

---

### Get User's Detections

**Endpoint:** `GET /detection/user/all`

**Authentication required**

**Query Parameters:**
- `limit` (optional): Number of results (max 100, default 100)
- `page` (optional): Page number for pagination

**Response (200):**
```json
[
  {
    "_id": "detection_id_1",
    "fileName": "image1.jpg",
    "fileType": "image",
    "result": {
      "verdict": "REAL",
      "confidence": 25.5
    },
    "createdAt": "2024-01-15T10:30:00Z"
  },
  {
    "_id": "detection_id_2",
    "fileName": "video.mp4",
    "fileType": "video",
    "result": {
      "verdict": "FAKE",
      "overallConfidence": 78.2
    },
    "createdAt": "2024-01-14T15:20:00Z"
  }
]
```

---

### Get All Detections (Admin Only)

**Endpoint:** `GET /detection/all`

**Authentication required (Admin)**

**Response (200):**
```json
[
  {
    "_id": "detection_id",
    "userId": "user_id",
    "fileName": "image.jpg",
    "result": {
      "verdict": "REAL",
      "confidence": 25.5
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

**Errors:**
- 403: Admin access required

---

### Delete Detection

**Endpoint:** `DELETE /detection/{id}`

**Authentication required**

**Path Parameters:**
- `id` (required): Detection ID

**Response (200):**
```json
{
  "message": "Detection deleted successfully"
}
```

**Errors:**
- 404: Detection not found
- 403: Not authorized to delete this detection

---

## Error Responses

### Validation Error (400)
```json
{
  "message": "Validation error",
  "errors": [
    "Email is required",
    "Password must be at least 6 characters"
  ]
}
```

### Unauthorized (401)
```json
{
  "message": "Invalid token"
}
```

### Forbidden (403)
```json
{
  "message": "Unauthorized access"
}
```

### Not Found (404)
```json
{
  "message": "Resource not found"
}
```

### Server Error (500)
```json
{
  "message": "Internal server error",
  "error": {}
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production, add:

```javascript
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

---

## Response Codes Summary

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Upload Image
```bash
curl -X POST http://localhost:5000/api/upload/image \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "file=@image.jpg"
```

### Get Detection
```bash
curl -X GET http://localhost:5000/api/detection/DETECTION_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## AI Model API

### Detect Image

**Endpoint:** `POST /api/detect-image` (FastAPI on :8000)

**Body:** `multipart/form-data`
- `file`: Image file

**Response:**
```json
{
  "status": "success",
  "result": {
    "verdict": "REAL",
    "confidence": 25.5,
    "real_confidence": 74.5,
    "accuracy": 98.2,
    "modelUsed": "ResNet50-CNN",
    "processingTime": 2.5
  }
}
```

### Detect Video

**Endpoint:** `POST /api/detect-video` (FastAPI on :8000)

**Body:** `multipart/form-data`
- `file`: Video file

**Response:**
```json
{
  "status": "success",
  "result": {
    "verdict": "REAL",
    "overallConfidence": 35.2,
    "framesAnalyzed": 30,
    "videoDuration": 60,
    "fakeFramePercentage": 35.2,
    "accuracy": 96.8,
    "modelUsed": "ResNet50-3D",
    "processingTime": 45
  }
}
```

---

For more info, check `/docs` folder or GitHub wiki.
