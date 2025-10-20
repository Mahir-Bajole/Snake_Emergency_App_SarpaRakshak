import tensorflow as tf
from tensorflow.keras.utils import load_img, img_to_array
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
import numpy as np
import os

# --- CONFIGURATION ---
model_path = "snake_detector_3.keras"   # trained model
img_size = (224, 224)                   # input size expected by your model
test_image_path = "cobra2.jpeg"          # image you want to test
dataset_dir = "Dataset"                 # folder containing class subfolders

# --- LOAD MODEL ---
model = tf.keras.models.load_model(model_path)

# --- GET CLASS NAMES RECURSIVELY ---
class_names = []
for root, dirs, files in os.walk(dataset_dir):
    if not dirs:  # leaf folder (actual class)
        class_name = os.path.relpath(root, dataset_dir).replace("\\", "/")
        class_names.append(class_name)
class_names = sorted(class_names)

print("Class mapping (index -> class):")
for i, cls in enumerate(class_names):
    print(f"{i} -> {cls}")

# --- IMAGE PREPROCESSING ---
def preprocess_image(img_path):
    img = load_img(img_path, target_size=img_size)
    img_array = img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)  # ✅ correct preprocessing
    return img_array

# --- PREDICTION ---
img_array = preprocess_image(test_image_path)
pred = model.predict(img_array)

# --- SAFETY CHECK ---
num_classes = len(class_names)
if pred.shape[1] != num_classes:
    raise ValueError(f"Model output ({pred.shape[1]}) does not match number of classes ({num_classes})!")

# --- INTERPRET RESULT ---
pred_class_idx = np.argmax(pred, axis=1)[0]
confidence = pred[0][pred_class_idx]
pred_class_name = class_names[pred_class_idx]

print(f"\n🔍 Predicted class: {pred_class_name}")
print(f"📊 Confidence: {confidence*100:.2f}%")

# --- HANDLE NOT_SNAKE CLASS ---
if "not_snake" in pred_class_name.lower():
    print("\n🚫 This image is classified as *Not a Snake*.")
else:
    print("\n🐍 This image likely contains a snake species!")

# --- DISPLAY ALL CLASS PROBABILITIES ---
print("\nClass probabilities:")
for i, cls in enumerate(class_names):
    print(f"{cls}: {pred[0][i]*100:.2f}%")
