from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np
import io
import os

# -------------------- CONFIG --------------------
MODEL_PATH = "snake_detector.keras"  # Use correct saved model path
IMAGE_SIZE = (224, 224)

# Load model
if os.path.exists(MODEL_PATH):
    model = load_model(MODEL_PATH)
    print("Model loaded successfully!")
else:
    model = None
    print("Warning: Model file not found!")

# Class labels (exact from training)
class_labels = [
    'Banded Racer', 'Checkered Keelback', 'Common Krait', 'Common Rat Snake',
    'Common Sand Boa', 'Common Trinket', 'Green Tree Vine', 'Indian Rock Python',
    'King Cobra', 'Monocled Cobra', "Russell's Viper", 'Saw-scaled Viper', 'Spectacled Cobra'
]

# Venomous species
venomous_list = [
    'Common Krait', 'King Cobra', 'Monocled Cobra', "Russell's Viper", 'Saw-scaled Viper', 'Spectacled Cobra'
]

# -------------------- INIT --------------------
app = FastAPI(title="Snake Classifier API")

# Import and apply configuration
from config import configure_app
configure_app(app)

# -------------------- HELPER --------------------
def preprocess_image(file) -> np.ndarray:
    img = Image.open(io.BytesIO(file)).convert('RGB')
    img = img.resize(IMAGE_SIZE)
    x = np.array(img)/255.0
    x = np.expand_dims(x, axis=0)
    return x

# -------------------- ENDPOINT --------------------
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        # Validate file type
        if not file.filename.lower().endswith(('.png', '.jpg', '.jpeg')):
            return JSONResponse({
                "error": "Invalid file type. Please upload a PNG or JPEG image."
            }, status_code=400)

        contents = await file.read()
        x = preprocess_image(contents)

        if not model:
            return JSONResponse({
                "error": "ML model not loaded. Please try again later."
            }, status_code=503)

        # Get model predictions
        preds = model.predict(x)
        class_idx = int(np.argmax(preds, axis=1)[0])
        confidence = float(preds[0][class_idx])

        # Confidence thresholds
        MIN_CONFIDENCE = 0.40  # 40% minimum confidence
        HIGH_CONFIDENCE = 0.75  # 75% for high confidence

        if confidence < MIN_CONFIDENCE:
            return JSONResponse({
                "filename": file.filename,
                "class": "unknown",
                "confidence": confidence,
                "venom_status": "unknown",
                "message": "Unable to identify the snake in this image. The image might not contain a snake, or the snake species might not be in our database. Please ensure the image is clear and shows the snake clearly."
            })

        class_name = class_labels[class_idx]
        venom_status = "venomous" if class_name in venomous_list else "non-venomous"
        
        message = ""
        if confidence < HIGH_CONFIDENCE:
            message = "The identification is not highly confident. Please ensure the image is clear and shows the snake from a good angle."

        return JSONResponse({
            "filename": file.filename,
            "class": class_name,
            "confidence": confidence,
            "venom_status": venom_status,
            "message": message
        })

    except Exception as e:
        print(f"Error processing image: {str(e)}")  # Log the error
        return JSONResponse({
            "error": "Failed to process the image. Please ensure the image is valid and try again."
        }, status_code=500)
