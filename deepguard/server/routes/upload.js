import express from 'express'
import { uploadImage, uploadVideo } from '../controllers/uploadController.js'
import { verifyToken } from '../middleware/auth.js'
import { upload } from '../middleware/multer.js'

const router = express.Router()

router.post('/image', verifyToken, upload.single('file'), uploadImage)
router.post('/video', verifyToken, upload.single('file'), uploadVideo)

export default router
