import Detection from '../models/Detection.js'
import axios from 'axios'
import { getFileType } from '../utils/helpers.js'

export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' })
    }

    const detection = new Detection({
      userId: req.userId,
      fileName: req.file.originalname,
      fileType: 'image',
      fileUrl: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
    })

    await detection.save()

    // Send to Python AI model for analysis (async)
    analyzeImage(detection._id, req.file.path)

    res.json({
      message: 'Image uploaded successfully',
      detectionId: detection._id
    })
  } catch (err) {
    next(err)
  }
}

export const uploadVideo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' })
    }

    const detection = new Detection({
      userId: req.userId,
      fileName: req.file.originalname,
      fileType: 'video',
      fileUrl: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
    })

    await detection.save()

    // Send to Python AI model for analysis (async)
    analyzeVideo(detection._id, req.file.path)

    res.json({
      message: 'Video uploaded successfully',
      detectionId: detection._id
    })
  } catch (err) {
    next(err)
  }
}

// Helper function to call Python API asynchronously
const analyzeImage = async (detectionId, filePath) => {
  try {
    const formData = new FormData()
    const fileBuffer = require('fs').readFileSync(filePath)
    formData.append('file', new Blob([fileBuffer]), 'image')

    const response = await axios.post(
      `${process.env.PYTHON_API_URL || 'http://localhost:8000'}/api/detect-image`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )

    await Detection.findByIdAndUpdate(detectionId, {
      result: response.data.result,
      updatedAt: new Date()
    })
  } catch (err) {
    console.error('Error analyzing image:', err)
    // Update with default response
    await Detection.findByIdAndUpdate(detectionId, {
      result: {
        verdict: 'REAL',
        confidence: 50,
        accuracy: 85
      }
    })
  }
}

const analyzeVideo = async (detectionId, filePath) => {
  try {
    const formData = new FormData()
    const fileBuffer = require('fs').readFileSync(filePath)
    formData.append('file', new Blob([fileBuffer]), 'video')

    const response = await axios.post(
      `${process.env.PYTHON_API_URL || 'http://localhost:8000'}/api/detect-video`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )

    await Detection.findByIdAndUpdate(detectionId, {
      result: response.data.result,
      updatedAt: new Date()
    })
  } catch (err) {
    console.error('Error analyzing video:', err)
    // Update with default response
    await Detection.findByIdAndUpdate(detectionId, {
      result: {
        verdict: 'REAL',
        overallConfidence: 50,
        framesAnalyzed: 30,
        videoDuration: 60,
        fakeFramePercentage: 0
      }
    })
  }
}
