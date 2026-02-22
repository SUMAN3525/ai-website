# AI Model initialization
from models.detector import get_image_detection_model, get_video_detection_model
import os

# Initialize models on startup
def init_models():
    """Initialize all detection models"""
    try:
        get_image_detection_model()
        get_video_detection_model()
    except Exception as e:
        print(f"Warning: Could not pre-load models: {e}")

if __name__ == "ai_model.init":
    init_models()
