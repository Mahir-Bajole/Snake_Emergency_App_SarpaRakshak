from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

def configure_app(app: FastAPI):
    # Configure CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # Allows all origins
        allow_credentials=True,
        allow_methods=["*"],  # Allows all methods
        allow_headers=["*"],  # Allows all headers
    )

    # Configure upload limits and other settings
    app.max_upload_size = 10 * 1024 * 1024  # 10MB limit