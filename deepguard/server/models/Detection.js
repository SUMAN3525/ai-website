import mongoose from 'mongoose'

const detectionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  fileType: {
    type: String,
    enum: ['image', 'video'],
    required: true,
  },
  fileUrl: String,
  fileSize: Number,
  result: {
    verdict: {
      type: String,
      enum: ['REAL', 'FAKE'],
      required: true,
    },
    confidence: Number,
    overallConfidence: Number,
    accuracy: {
      type: Number,
      default: 98.5,
    },
    processingTime: Number,
    modelUsed: {
      type: String,
      default: 'XceptionNet',
    },
    // For videos
    framesAnalyzed: Number,
    videoDuration: Number,
    fakeFramePercentage: Number,
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

// Index for faster queries
detectionSchema.index({ userId: 1, createdAt: -1 })
detectionSchema.index({ 'result.verdict': 1 })

export default mongoose.model('Detection', detectionSchema)
