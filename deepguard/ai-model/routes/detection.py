from fastapi import APIRouter, File, UploadFile, HTTPException
import os
import tempfile
from models.detector import predict_image, predict_video
from utils.logger import logger

router = APIRouter()

@router.post("/detect-image")
async def detect_image(file: UploadFile = File(...)):
    """Detect if uploaded image is AI-generated"""
    try:
        # Validate file type
        if not file.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="Invalid file type. Please upload an image.")
        
        # Save uploaded file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix=f"_{file.filename}") as tmp:
            content = await file.read()
            tmp.write(content)
            tmp.flush()
            
            try:
                # Perform detection
                result = predict_image(tmp.name)
                logger.info(f"Image detection completed: {result['verdict']}")
                
                return {
                    "status": "success",
                    "result": result
                }
            finally:
                # Clean up temporary file
                os.unlink(tmp.name)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error detecting image: {e}")
        raise HTTPException(status_code=500, detail=f"Error analyzing image: {str(e)}")

@router.post("/detect-video")
async def detect_video(file: UploadFile = File(...)):
    """Detect if uploaded video is deepfake"""
    try:
        # Validate file type
        if not file.content_type.startswith('video/'):
            raise HTTPException(status_code=400, detail="Invalid file type. Please upload a video.")
        
        # Save uploaded file temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix=f"_{file.filename}") as tmp:
            content = await file.read()
            tmp.write(content)
            tmp.flush()
            
            try:
                # Perform detection
                result = predict_video(tmp.name)
                logger.info(f"Video detection completed: {result['verdict']}")
                
                return {
                    "status": "success",
                    "result": result
                }
            finally:
                # Clean up temporary file
                os.unlink(tmp.name)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error detecting video: {e}")
        raise HTTPException(status_code=500, detail=f"Error analyzing video: {str(e)}")

@router.get("/models-status")
async def models_status():
    """Get status of loaded models"""
    return {
        "status": "ready",
        "models": {
            "image_detection": "loaded",
            "video_detection": "loaded"
        }
    }
