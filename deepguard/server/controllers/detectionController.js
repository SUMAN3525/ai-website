import Detection from '../models/Detection.js'

export const getDetection = async (req, res, next) => {
  try {
    const { id } = req.params

    const detection = await Detection.findById(id)
    if (!detection) {
      return res.status(404).json({ message: 'Detection not found' })
    }

    // Check authorization - user can only see their own detections
    if (detection.userId.toString() !== req.userId && !req.user?.isAdmin) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    res.json(detection)
  } catch (err) {
    next(err)
  }
}

export const getUserDetections = async (req, res, next) => {
  try {
    const detections = await Detection.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(100)

    res.json(detections)
  } catch (err) {
    next(err)
  }
}

export const getAllDetections = async (req, res, next) => {
  try {
    // Only admins can get all detections
    if (!req.user?.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' })
    }

    const detections = await Detection.find()
      .sort({ createdAt: -1 })
      .limit(500)

    res.json(detections)
  } catch (err) {
    next(err)
  }
}

export const deleteDetection = async (req, res, next) => {
  try {
    const { id } = req.params

    const detection = await Detection.findById(id)
    if (!detection) {
      return res.status(404).json({ message: 'Detection not found' })
    }

    // Check authorization
    if (detection.userId.toString() !== req.userId && !req.user?.isAdmin) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await Detection.findByIdAndDelete(id)

    res.json({ message: 'Detection deleted successfully' })
  } catch (err) {
    next(err)
  }
}
