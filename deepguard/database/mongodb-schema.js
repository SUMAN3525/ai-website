// MongoDB Collection Schemas

// Users Collection
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "password"],
      properties: {
        _id: { bsonType: "objectId" },
        name: { bsonType: "string", minLength: 2 },
        email: { bsonType: "string", pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$" },
        password: { bsonType: "string" },
        isAdmin: { bsonType: "bool" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
})

// Create indexes for users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ createdAt: -1 })

// Detections Collection
db.createCollection("detections", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "fileName", "fileType", "result"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "objectId" },
        fileName: { bsonType: "string" },
        fileType: { enum: ["image", "video"] },
        fileUrl: { bsonType: "string" },
        fileSize: { bsonType: "long" },
        result: {
          bsonType: "object",
          properties: {
            verdict: { enum: ["REAL", "FAKE"] },
            confidence: { bsonType: "double" },
            overallConfidence: { bsonType: "double" },
            accuracy: { bsonType: "double" },
            processingTime: { bsonType: "double" },
            modelUsed: { bsonType: "string" },
            framesAnalyzed: { bsonType: "int" },
            videoDuration: { bsonType: "int" },
            fakeFramePercentage: { bsonType: "double" }
          }
        },
        metadata: {
          bsonType: "object",
          properties: {
            ipAddress: { bsonType: "string" },
            userAgent: { bsonType: "string" }
          }
        },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
})

// Create indexes for detections
db.detections.createIndex({ userId: 1, createdAt: -1 })
db.detections.createIndex({ "result.verdict": 1 })
db.detections.createIndex({ createdAt: -1 })

// Create a TTL index to automatically delete old records after 90 days
db.detections.createIndex({ createdAt: 1 }, { expireAfterSeconds: 7776000 })
