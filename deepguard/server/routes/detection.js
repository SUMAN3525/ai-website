import express from 'express'
import { getDetection, getUserDetections, getAllDetections, deleteDetection } from '../controllers/detectionController.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'

const router = express.Router()

router.get('/:id', verifyToken, getDetection)
router.get('/user/all', verifyToken, getUserDetections)
router.get('/all', verifyToken, isAdmin, getAllDetections)
router.delete('/:id', verifyToken, deleteDetection)

export default router
