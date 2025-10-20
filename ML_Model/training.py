#%% IMPORTS
import tensorflow as tf
from tensorflow.keras import layers, models
import numpy as np
import os
from sklearn.model_selection import train_test_split

#%% CONFIG
dataset_dir = r"Dataset"
img_size = (224, 224)
batch_size = 32
epochs = 10
model_path = "snake_detector_3.keras"

#%% LOAD DATA
images = []
labels_species = []

# --- Automatically collect all leaf folders ---
for root, dirs, files in os.walk(dataset_dir):
    if not dirs and files:  # leaf folder with images
        class_name = os.path.relpath(root, dataset_dir).replace("\\", "/")
        for f in files:
            if f.lower().endswith((".jpg", ".jpeg", ".png")):
                images.append(os.path.join(root, f))
                labels_species.append(class_name)

# --- Encode labels ---
species_list = sorted(list(set(labels_species)))
species_to_index = {s: i for i, s in enumerate(species_list)}
index_to_species = {i: s for s, i in species_to_index.items()}
y_species = np.array([species_to_index[s] for s in labels_species])
y_species = tf.keras.utils.to_categorical(y_species, num_classes=len(species_list))

print("\n✅ Classes found:", species_list)
print("✅ Total classes:", len(species_list))

#%% SPLIT DATA
train_imgs, val_imgs, y_train, y_val = train_test_split(
    images, y_species, test_size=0.2, random_state=42, stratify=y_species
)

#%% IMAGE PREPROCESSING
def preprocess_img(img_path):
    img = tf.keras.utils.load_img(img_path, target_size=img_size)
    img = tf.keras.utils.img_to_array(img)
    img = tf.keras.applications.mobilenet_v2.preprocess_input(img)
    return img

def data_generator(img_list, y_list, batch_size=batch_size):
    while True:
        for i in range(0, len(img_list), batch_size):
            batch_imgs = img_list[i:i + batch_size]
            batch_labels = y_list[i:i + batch_size]
            X = np.array([preprocess_img(p) for p in batch_imgs])
            y = np.array(batch_labels)
            yield X, y

train_gen = data_generator(train_imgs, y_train, batch_size=batch_size)
val_gen = data_generator(val_imgs, y_val, batch_size=batch_size)
steps_train = len(train_imgs) // batch_size
steps_val = len(val_imgs) // batch_size

#%% BUILD MODEL
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(224, 224, 3), include_top=False, weights="imagenet"
)
base_model.trainable = False

model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(256, activation="relu"),
    layers.Dropout(0.3),
    layers.Dense(len(species_list), activation="softmax")  # ✅ Multi-class
])

model.compile(
    optimizer="adam",
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

#%% TRAIN MODEL
history = model.fit(
    train_gen,
    validation_data=val_gen,
    steps_per_epoch=steps_train,
    validation_steps=steps_val,
    epochs=epochs
)

#%% SAVE MODEL
model.save(model_path)
print(f"\n💾 Model saved as '{model_path}'")
